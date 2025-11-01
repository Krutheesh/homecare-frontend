// src/components/AddNewPatientVisit.jsx
import { useEffect, useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";
import toast from "react-hot-toast";
import { CLOUDINARY_URL, CLOUDINARY_UPLOAD_PRESET, FOLDER } from "../firebase/cloudinary";
import useAddNewPatient from "../hooks/useAddNewPatientVisit";
import { Link } from "react-router-dom";

const AddNewPatientVisit = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    location: "",
    date: "",
    time: "",
    visitType: "",
    visitCode: ""
  });

  const sigCanvasRef = useRef(null);
  const [error, setError] = useState(null);
  const { handleAddNewPatient, loading } = useAddNewPatient();

  useEffect(() => {
    const now = new Date();
    const currentDate = now.toISOString().split("T")[0];
    const currentTime = now.toTimeString().split(" ")[0].slice(0, 5);

    setFormData((prev) => ({
      ...prev,
      date: currentDate,
      time: currentTime,
    }));

    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const coords = `Lat: ${latitude.toFixed(5)}, Lng: ${longitude.toFixed(5)}`;
        setFormData((prev) => ({
          ...prev,
          location: coords,
        }));
      },
      (error) => {
        console.error("Geolocation Error:", error);
        if (error.code === error.PERMISSION_DENIED) {
          setError("Please allow location access in your browser settings.");
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          setError("Location information is unavailable.");
        } else if (error.code === error.TIMEOUT) {
          setError("Location request timed out.");
        } else {
          setError("Failed to fetch location.");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleClear = () => {
    sigCanvasRef.current?.clear();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { firstName, lastName, email, phone, address, date, time, visitType, visitCode } = formData;
    const signature = sigCanvasRef.current?.toDataURL();

    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !address ||
      
      !date ||
      !time ||
      !visitType ||
      !visitCode ||
      sigCanvasRef.current?.isEmpty()
    ) {
      toast.error("All fields are required!");
      return;
    }

    try {
      const formDataCloud = new FormData();
      formDataCloud.append("file", signature);
      formDataCloud.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
      formDataCloud.append("folder", FOLDER);

      const res = await fetch(CLOUDINARY_URL, {
        method: "POST",
        body: formDataCloud,
      });

      const cloudinaryData = await res.json();
      if (!cloudinaryData.secure_url) {
        throw new Error("Cloudinary upload failed");
      }

      const payload = {
        firstName,
        lastName,
        email,
        phone,
        address,
        date,
        time,
       
        visitType,
        visitCode,
        patientSignature: cloudinaryData.secure_url,
      };

      handleAddNewPatient(payload, () => {
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          address: "",
         
          date: "",
          time: "",
          visitType: "",
          visitCode: ""
        });
        sigCanvasRef.current.clear();
      });
    } catch (err) {
      console.error("Error submitting patient:", err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="border border-gray-700 w-full max-w-md mx-auto bg-base-100 rounded-xl shadow-lg p-4 sm:p-8 mt-8">
      <div className="mb-4 text-center">
        <h1 className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
          Add New Patient Visit
        </h1>
      </div>
      <div className="text-center mb-6 text-sm text-gray-600">
        Patient already exists?{" "}
        <Link to="/dashboard/add-existing-patient" className="text-blue-600 underline hover:text-blue-800">
          Add visit for existing patient
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {["firstName", "lastName", "email", "phone", "address"].map((field) => (
          <input
            key={field}
            type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
            name={field}
            placeholder={field[0].toUpperCase() + field.slice(1).replace(/([A-Z])/g, " $1")}
            className="input input-bordered w-full"
            value={formData[field]}
            onChange={handleChange}
            required
          />
        ))}

        <input
          type="date"
          name="date"
          className="input input-bordered w-full"
          value={formData.date}
          onChange={handleChange}
          required
        />
        <input
          type="time"
          name="time"
          className="input input-bordered w-full"
          value={formData.time}
          onChange={handleChange}
          required
        />
        {/* <input
          type="text"
          name="location"
          placeholder="Location (Auto Fetched)"
          className="input input-bordered w-full"
          value={formData.location}
          required
          disabled
        />
        {error && <p className="text-red-500 text-sm">{error}</p>} */}

        <select
          name="visitType"
          className="input input-bordered w-full"
          value={formData.visitType}
          onChange={handleChange}
          required
        >
          <option value="">Select Visit Type</option>
          <option value="SOC">ROC</option>
          <option value="Eval">Eval</option>
          <option value="FU">FU</option>
          <option value="DC">D/C</option>
          <option value="DC">R/C</option>
          <option value="DC">IV</option>
        </select>

        <select
          name="visitCode"
          className="input input-bordered w-full"
          value={formData.visitCode}
          onChange={handleChange}
          required
        >
          <option value="">Select Visit Code</option>
          {["G8978", "G8979", "G8980", "G8981", "G8982", "G8983", "G8984", "G8985", "G8986", "G8987", "G8988", "G8989", "G8990", "G8991", "G8992", "G8993", "G8994", "G8995", "G0151", "G0152", "G0153", "G0154", "G0156", "G0157", "G0158", "G0159"].map(code => (
            <option key={code} value={code}>{code}</option>
          ))}
        </select>

        <div>
          <SignatureCanvas
            penColor="black"
            canvasProps={{
              className: "border border-base-300 rounded-lg w-full h-32 bg-white",
            }}
            ref={sigCanvasRef}
            required
          />
          <button
            type="button"
            className="btn btn-sm btn-outline mt-2"
            onClick={handleClear}
          >
            Clear Signature
          </button>
        </div>

        <button
          type="submit"
          className={`btn btn-primary w-full mt-4 ${loading ? "opacity-60 pointer-events-none" : ""}`}
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default AddNewPatientVisit;