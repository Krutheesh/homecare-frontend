
// src/components/AddExistingPatientVisit.jsx
import { useState, useRef } from "react";
import SignatureCanvas from "react-signature-canvas";
import toast from "react-hot-toast";
import { addVisitForExistingPatient } from "../services/patientService";
import { Link } from "react-router-dom";

const AddExistingPatientVisit = () => {
  const [formData, setFormData] = useState({
    email: "",
    date: "",
    time: "",
    visitType: "",
    visitCode: "",
  });

  const sigRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const clearSignature = () => {
    sigRef.current?.clear();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const patientSignature = sigRef.current
      ?.getCanvas()
      ?.toDataURL("image/png");

    if (!patientSignature) {
      toast.error("Please provide a signature.");
      return;
    }

    try {
      setIsSubmitting(true);
      await addVisitForExistingPatient({ ...formData, patientSignature });
      toast.success("Visit recorded for existing patient.");
      setFormData({
        email: "",
        date: "",
        time: "",
        visitType: "",
        visitCode: "",
      });
      clearSignature();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to record visit.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="border border-gray-700 w-full max-w-md mx-auto bg-base-100 rounded-xl shadow-lg p-4 sm:p-8 mt-8">
      <div className="mb-4 text-center">
        <h1 className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
          Add Existing Patient Visit
        </h1>
      </div>

      <div className="text-center mb-6 text-sm text-gray-600">
        New patient?{" "}
        <Link
          to="/dashboard/add-new-patient"
          className="text-blue-600 underline hover:text-blue-800"
        >
          Add new patient visit
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="input input-bordered w-full"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="date"
          placeholder="Date"
          className="input input-bordered w-full"
          value={formData.date}
          onChange={handleChange}
          required
        />
        <input
          type="time"
          name="time"
          placeholder="Time"
          className="input input-bordered w-full"
          value={formData.time}
          onChange={handleChange}
          required
        />

        {/* Visit Type Dropdown */}
        <select
          name="visitType"
          className="input input-bordered w-full"
          value={formData.visitType}
          onChange={handleChange}
          required
        >
          <option value="">Select Visit Type</option>
          <option value="SOC">SOC</option>
          <option value="Eval">Eval</option>
          <option value="FU">FU</option>
          <option value="DC">DC</option>
        </select>

        {/* Visit Code Dropdown */}
        <select
          name="visitCode"
          className="input input-bordered w-full"
          value={formData.visitCode}
          onChange={handleChange}
          required
        >
          <option value="">Select Visit Code</option>
          {[
            "G8978", "G8979", "G8980", "G8981", "G8982", "G8983",
            "G8984", "G8985", "G8986", "G8987", "G8988", "G8989",
            "G8990", "G8991", "G8992", "G8993", "G8994", "G8995",
            "G0151", "G0152", "G0153", "G0154", "G0156", "G0157",
            "G0158", "G0159"
          ].map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </select>

        <div>
          <p className="text-sm font-semibold mb-1 text-gray-700">
            Patient Signature:
          </p>
          <SignatureCanvas
            penColor="black"
            canvasProps={{
              className: "border border-base-300 rounded-lg w-full h-32 bg-white",
            }}
            ref={sigRef}
          />
          <button
            type="button"
            className="btn btn-sm btn-outline mt-2"
            onClick={clearSignature}
          >
            Clear Signature
          </button>
        </div>

        <button
          type="submit"
          className={`btn btn-primary w-full mt-4 ${
            isSubmitting ? "opacity-60 pointer-events-none" : ""
          }`}
        >
          {isSubmitting ? "Submitting..." : "Add Visit"}
        </button>
      </form>
    </div>
  );
};

export default AddExistingPatientVisit;
