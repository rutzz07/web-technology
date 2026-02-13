import { useState } from "react";
import Layout from "../components/Layout";

function LabDashboard() {
  const [reports, setReports] = useState([]);

  const uploadReport = (e) => {
    e.preventDefault();
    const patient = e.target.patient.value;
    const test = e.target.test.value;

    setReports([...reports, { patient, test }]);
    e.target.reset();
  };

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">Lab Dashboard</h1>

      {/* Upload Form */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Upload Report</h2>

        <form onSubmit={uploadReport} className="flex gap-4">
          <input
            name="patient"
            placeholder="Patient Name"
            className="border p-2 rounded w-1/3"
            required
          />
          <input
            name="test"
            placeholder="Test Name"
            className="border p-2 rounded w-1/3"
            required
          />
          <button className="bg-green-600 text-white px-4 rounded">
            Upload
          </button>
        </form>
      </div>

      {/* Reports Table */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Uploaded Reports</h2>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">Patient</th>
              <th className="p-2 border">Test</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r, i) => (
              <tr key={i}>
                <td className="p-2 border">{r.patient}</td>
                <td className="p-2 border">{r.test}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default LabDashboard;
