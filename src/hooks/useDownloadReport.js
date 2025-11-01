import axios from "axios";
import { useState } from "react";

const useDownloadReport = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const downloadReport = async (patientId, fromDate, toDate) => {
    setLoading(true);
    setError(null);

    try {
      console.log(
        "Downloading report for patient:",
        patientId,
        "from:",
        fromDate,
        "to:",
        toDate
      );

      const response = await axios.post(
        `http://localhost:5000/api/visit/download/${patientId}`,
        { fromDate, toDate },
        {
          responseType: "blob", // required for PDF/CSV files
          headers: { "Content-Type": "application/json" },
          withCredentials: true, // only if backend uses cookies
        }
      );

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `report_${patientId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();

      return true;
    } catch (err) {
      let errorMsg = "Something went wrong";

      if (err.response) {
        // When responseType = "blob", even errors are blobs
        if (err.response.data instanceof Blob) {
          try {
            const text = await err.response.data.text();
            const json = JSON.parse(text);
            errorMsg = json.message || errorMsg;
          } catch {
            errorMsg = "Failed to parse error response";
          }
        } else {
          errorMsg = err.response.data?.message || errorMsg;
        }
      } else if (err.request) {
        errorMsg = "No response received from server";
      } else {
        errorMsg = err.message;
      }

      console.error("❌ Download report error:", errorMsg);
      setError(errorMsg);
      
    } finally {
      setLoading(false);
    }
  };

  return { downloadReport, loading, error };
};

export default useDownloadReport;
