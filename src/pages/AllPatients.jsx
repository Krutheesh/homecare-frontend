
import React, { useState } from "react";
import { useSelector } from "react-redux";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  CalendarIcon,
  ClockIcon,
  FileTextIcon,
  SignatureIcon,
  HashIcon,
  UserIcon,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import useFetchAllPatients from "../hooks/useFetchAllPatients";
import Report from "../components/Report";

const AllPatients = () => {
  useFetchAllPatients();
  const { allPatients, loading, error } = useSelector((state) => state.patients);
  const [openPatientId, setOpenPatientId] = useState(null);

  const toggleDetails = (id) => {
    setOpenPatientId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="px-4 md:px-8 w-full max-w-6xl mx-auto overflow-x-hidden">
      <h2 className="text-3xl font-bold mb-6 text-center">All Patients</h2>

      {loading && <p className="text-center text-blue-600">Loading patients...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {!loading && Array.isArray(allPatients) && allPatients.length === 0 && (
        <p className="text-center text-gray-500">No patients found.</p>
      )}

      <div className="space-y-4">
        {Array.isArray(allPatients) &&
          allPatients.map((patient) => {
            const isOpen = openPatientId === patient._id;
            return (
              <div
                key={patient._id}
                className="bg-gray-900 border border-gray-700 rounded-xl shadow-md transition hover:shadow-lg overflow-hidden"
              >
                {/* Header */}
                <div
                  className="flex justify-between items-center p-4 cursor-pointer"
                  onClick={() => toggleDetails(patient._id)}
                >
                  <div className="flex items-center gap-2 text-white font-medium text-lg">
                    <UserIcon size={20} />
                    {patient.firstName} {patient.lastName}
                  </div>
                  {isOpen ? (
                    <ChevronUp className="text-white" />
                  ) : (
                    <ChevronDown className="text-white" />
                  )}
                </div>

                {/* Body with smooth expand/collapse */}
                <div
                  className={`transition-all duration-500 ease-in-out ${
                    isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                  } overflow-hidden bg-gray-800 text-gray-200 rounded-b-xl px-6 text-sm`}
                >
                  <div className="py-4 space-y-6">
                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <p className="flex items-center gap-2">
                        <PhoneIcon size={16} /> {patient.phone || "N/A"}
                      </p>
                      <p className="flex items-center gap-2">
                        <MailIcon size={16} /> {patient.email || "N/A"}
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPinIcon size={16} /> {patient.address || "N/A"}
                      </p>
                      <p className="flex items-center gap-2">
                        <CalendarIcon size={16} />{" "}
                        {new Date(patient.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div> 
                      
                     
                     <Report patientId={patient._id} />


                    </div>

                    {/* Visit Info */}
                    {Array.isArray(patient.visits) && patient.visits.length > 0 && (
                      <div className="mt-2">
                        <h3 className="text-lg font-semibold mb-2">Visits:</h3>
                        <div className="flex flex-wrap gap-4">
                          {patient.visits.map((visit) => (
                            <div
                              key={visit._id}
                              className="w-full sm:w-[250px] bg-gray-700 p-4 rounded-lg shadow space-y-2"
                            >
                              <p className="flex items-center gap-2">
                                <CalendarIcon size={16} />{" "}
                                {new Date(visit.date).toLocaleDateString()}
                              </p>
                              <p className="flex items-center gap-2">
                                <ClockIcon size={16} /> {visit.time || "N/A"}
                              </p>
                              <p className="flex items-center gap-2">
                                <FileTextIcon size={16} /> {visit.visitType || "N/A"}
                              </p>
                              <p className="flex items-center gap-2">
                                <HashIcon size={16} /> {visit.visitCode || "N/A"}
                              </p>

                              {visit.patientSignature && (
                                <div>
                                  <p className="flex items-center gap-2">
                                    <SignatureIcon size={16} />
                                    <span>Signature:</span>
                                  </p>
                                  <div className="bg-white p-2 mt-1 w-fit rounded shadow">
                                    <img
                                      src={visit.patientSignature}
                                      alt="Signature"
                                      className="h-12 object-contain"
                                    />
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default AllPatients;



   