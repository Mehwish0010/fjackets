"use client";

import { useState } from "react";
import { Download } from "lucide-react";

export default function AdminReportsPage() {
  const [reportType, setReportType] = useState("sales");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateReport = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `/api/admin/reports?type=${reportType}&startDate=${startDate}&endDate=${endDate}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate report");
      }

      const data = await response.json();
      console.log("Report Data:", data);
      // Here you would typically display the report data in a table or chart
      alert("Report generated successfully. Check console for data.");

    } catch (err: any) {
      console.error("Error generating report:", err);
      setError(err.message || "Failed to generate report");
    } finally {
      setLoading(false);
    }
  };

  const handleExportToExcel = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `/api/admin/reports?type=${reportType}&startDate=${startDate}&endDate=${endDate}&format=excel`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // Expected Excel content type
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to export report to Excel");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${reportType}-report.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);

      alert("Report exported to Excel successfully!");

    } catch (err: any) {
      console.error("Error exporting report:", err);
      setError(err.message || "Failed to export report to Excel");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Reports</h1>

      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Report Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label htmlFor="reportType" className="block text-sm font-medium text-gray-700">Report Type</label>
            <select
              id="reportType"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
            >
              <option value="sales">Sales Report</option>
              <option value="inventory">Inventory Report</option>
            </select>
          </div>
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">Start Date</label>
            <input
              type="date"
              id="startDate"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
            />
          </div>
          <div>
            <label htmlFor="endDate" className="block text-sm font-medium text-gray-700">End Date</label>
            <input
              type="date"
              id="endDate"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#001B52] focus:border-[#001B52]"
            />
          </div>
        </div>
        <div className="flex space-x-4">
          <button
            onClick={handleGenerateReport}
            disabled={loading}
            className="flex items-center px-4 py-2 bg-[#001B52] text-white font-medium rounded-md shadow-sm hover:bg-[#D31E37] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#001B52] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Generating..." : "Generate Report"}
          </button>
          <button
            onClick={handleExportToExcel}
            disabled={loading}
            className="flex items-center px-4 py-2 bg-green-600 text-white font-medium rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4 mr-2" />
            {loading ? "Exporting..." : "Export to Excel"}
          </button>
        </div>
        {error && <p className="text-red-500 mt-4">Error: {error}</p>}
      </div>

      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Report Results</h2>
        <p className="text-gray-600">Report data will be displayed here.</p>
        {/* Placeholder for displaying report data */}
      </div>
    </div>
  );
}
