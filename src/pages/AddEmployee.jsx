import { useState } from "react";
import toast from "react-hot-toast";
import useAddEmployee from "../hooks/useAddEmployee"; // ✅ Import hook

const allServices = [
  "Physiotherapy",
  "Nursing Care",
  "Wound Dressing",
  "IV Therapy",
  "Post-Surgical Care",
  "Palliative Care",
  "Medication Management",
  "Elderly Care",
];

const AddEmployee = () => {
  const { submitEmployee, loading } = useAddEmployee(); // ✅ Hook usage

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "", 
    role:"",// ✅ Updated for backend
    agencyName: "",
    services: [],
  });

  const toggleService = (service) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { firstName, lastName, email, phoneNumber, agencyName, services } = formData;

    if (!firstName || !lastName || !email || !phoneNumber || !agencyName || services.length === 0) {
      toast.error("Please fill in all fields and select at least one service.");
      return;
    }

   submitEmployee(formData); 
   setFormData({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    agencyName: "",
    services: [],
    role: "",
  });// ✅ Send to backend
   
  };

  return (
    <div className="border border-gray-700 w-full max-w-md mx-auto bg-base-100 rounded-xl shadow-lg p-4 sm:p-8 mt-8">
      <div className="mb-4 text-center">
        <h1 className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
          Add Employee
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          className="input input-bordered w-full"
          value={formData.firstName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          className="input input-bordered w-full"
          value={formData.lastName}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="input input-bordered w-full"
          value={formData.email}
          onChange={handleChange}
          required
        />
  <select
  name="role"
  value={formData.role}
  onChange={handleChange}
  className="input input-bordered border-1  w-full "
  required
>
  <option value="" disabled>
    Select Role
  </option>
  <option value="employee">Employee</option>
  <option value="subadmin">Subadmin</option>
</select>

        <input
          type="tel"
          name="phoneNumber" // ✅ Updated field name
          placeholder="Phone Number"
          className="input input-bordered w-full"
          value={formData.phoneNumber}
          onChange={handleChange}
          required
        />
     
        <input
          type="text"
          name="agencyName"
          placeholder="Agency Name"
          className="input input-bordered w-full "
          value={formData.agencyName}
          onChange={handleChange}
          required
        />

        {/* Custom Multi-select */}
        <div className="dropdown w-full">
          <label tabIndex={0} className="btn btn-outline w-full justify-between">
            {formData.services.length > 0
              ? `${formData.services.length} service(s) selected`
              : "Select Services"}
            <svg
              className="ml-2 h-4 w-4 fill-current"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
            >
              <path d="M7.293 14.707a1 1 0 0 1-1.414-1.414L10 9.172l4.121 4.121a1 1 0 0 1-1.414 1.414L10 11.414l-2.707 2.707z" />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="dropdown-content z-[1] menu p-2 shadow bg-base-200 rounded-box w-[100%] max-h-60 overflow-y-auto"
          >
            {allServices.map((service) => (
              <li key={service}>
                <label className="label cursor-pointer justify-start gap-2">
                  <input
                    type="checkbox"
                    className="checkbox checkbox-sm"
                    checked={formData.services.includes(service)}
                    onChange={() => toggleService(service)}
                  />
                  <span>{service}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Display selected services as tags */}
        <div className="flex flex-wrap gap-2">
          {formData.services.map((service) => (
            <div key={service} className="badge badge-primary gap-1">
              {service}
              <button
                type="button"
                className="ml-1 text-white"
                onClick={() => toggleService(service)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <button type="submit" className="btn btn-primary w-full mt-4" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default AddEmployee;
