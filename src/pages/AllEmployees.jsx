
import React from "react";
import useFetchAllEmployees from "../hooks/useFetchAllEmployees";
import { Users, Mail, Phone, BadgeCheck, Building2 } from "lucide-react";

const AllEmployees = () => {
  const { allEmployees, loading, error } = useFetchAllEmployees();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 text-center py-4">
        Failed to load employees: {error}
      </div>
    );
  }

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {allEmployees.map((emp) => (
        <div
          key={emp._id}
          className="border border-gray-700 bg-gray-900 text-white rounded-2xl shadow-md p-5 space-y-2"
        >
          <div className="flex items-center gap-2 text-xl font-semibold">
            <Users className="text-primary" size={20} />
            {emp.firstName} {emp.lastName}
          </div>

          <div className="flex items-center gap-2">
            <Mail size={18} className="text-gray-400" />
            <span className="truncate">{emp.email}</span>
          </div>

          <div className="flex items-center gap-2">
            <Phone size={18} className="text-gray-400" />
            <span>{emp.phoneNumber}</span>
          </div>

          <div className="flex items-center gap-2">
            <BadgeCheck size={18} className="text-gray-400" />
            <span className="capitalize">{emp.role}</span>
          </div>

          <div className="flex items-center gap-2">
            <Building2 size={18} className="text-gray-400" />
            <span>{emp.agencyName}</span>
          </div>

          <div>
            <p className="font-semibold text-sm text-gray-400">Services:</p>
            <ul className="list-disc list-inside text-sm text-gray-300">
              {emp.services?.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AllEmployees;
