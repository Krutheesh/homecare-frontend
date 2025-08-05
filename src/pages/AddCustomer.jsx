import { useEffect, useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";
import toast from "react-hot-toast";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { CLOUDINARY_URL, CLOUDINARY_UPLOAD_PRESET, FOLDER } from "../firebase/cloudinary"; // Cloudinary config

const AddCustomer = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    location: "",
    date: "",
    time: "",
  });

  const sigCanvasRef = useRef(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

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
    const { firstName, lastName, email, phone, address, location, date, time } = formData;
    const signature = sigCanvasRef.current?.toDataURL();

    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !address ||
      !location ||
      !date ||
      !time ||
      sigCanvasRef.current?.isEmpty()
    ) {
      toast.error("All fields are required!");
      return;
    }

    try {
      setLoading(true);

      // Upload signature to Cloudinary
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

      const signatureUrl = cloudinaryData.secure_url;

      // Store in Firestore
      console.log(firstName, lastName, email, phone, address, location, date, time, signatureUrl);
      await addDoc(collection(db, "customers"), {
        firstName,
        lastName,
        email,
        phone,
        address,
        location,
        date,
        time,
        signatureUrl,
        submittedAt: new Date().toISOString(),
      });

      toast.success("Customer added successfully!");

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        location: "",
        date: "",
        time: "",
      });
      sigCanvasRef.current.clear();
    } catch (err) {
      console.error("Submission Error:", err);
      toast.error("Submission failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border border-gray-700 w-full max-w-md mx-auto bg-base-100 rounded-xl shadow-lg p-4 sm:p-8 mt-8">
      <div className="mb-4 text-center">
        <h1 className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
          Add Customer Details
        </h1>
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
        <input
          type="text"
          name="location"
          placeholder="Location (Auto Fetched)"
          className="input input-bordered w-full"
          value={formData.location}
          required
          disabled
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}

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
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default AddCustomer;
