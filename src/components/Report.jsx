import React, { useState } from "react";
import useDownloadReport from "../hooks/useDownloadReport"; 
import {toast} from "react-hot-toast";
const Report = ({ patientId }) => {
  const [dates, setDates] = useState({
    from: "",
    to: "",
  });
const { downloadReport,loading,error } = useDownloadReport(); // Hook to handle report download logic
  // ✅ Handlers outside JSX
  const handleFromDateChange = (e) => {
    setDates((prev) => ({ ...prev, from: e.target.value }));
  };

  const handleToDateChange = (e) => {
    setDates((prev) => ({ ...prev, to: e.target.value }));
  };

  const reportHandler = (e) => {
    e.preventDefault();
    console.log(dates)
    console.log("Patient ID:", patientId);
    console.log("From Date:", dates.from, "To Date:", dates.to);
    downloadReport(patientId, dates.from, dates.to )
    if(!patientId || !dates.from || !dates.to) {
      console.log("Please provide all required fields.");
      toast.error("Please provide all required fields.");
    }
    else{
      console.log("ddddd")
      
    }
    
    // 🔗 Call your backend API here to generate/download the report
    // Example:
    // generateReport(patientId, dates.from, dates.to);
  };

  return (
    <form
      className="flex flex-col md:flex-row items-end gap-4"
      onSubmit={reportHandler}
    >
      {/* From Date */}
      <div className="form-control">
        <label className="label">
          <span className="label-text">From Date</span>
        </label>
        <input
          type="date"
          className="input input-bordered"
          value={dates.from}
          onChange={handleFromDateChange}
          required
        />
      </div>

      {/* To Date */}
      <div className="form-control">
        <label className="label">
          <span className="label-text">To Date</span>
        </label>
        <input
          type="date"
          className="input input-bordered"
          value={dates.to}
          onChange={handleToDateChange}
          required
        />
      </div>

      {/* Submit Button */}
      
      <button type="submit" disabled={loading} className="btn btn-primary">
        {loading ? "Downloading..." : " Download Patient Report"}
      </button>
      {error && <p className="text-red-500">{error}</p>}
    </form>
  );
};

export default Report;
