import Layout from "../components/Layout";

function PatientDashboard() {
  const reports = [
    { test: "Blood Test", status: "Completed" },
    { test: "X-Ray", status: "Pending" },
    { test: "MRI", status: "Completed" },
  ];

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">Patient Dashboard</h1>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-gray-500">Total Reports</h3>
          <p className="text-2xl font-bold">3</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-gray-500">Completed</h3>
          <p className="text-2xl font-bold">2</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-gray-500">Pending</h3>
          <p className="text-2xl font-bold">1</p>
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">My Reports</h2>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">Test</th>
              <th className="p-2 border">Status</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r, i) => (
              <tr key={i}>
                <td className="p-2 border">{r.test}</td>
                <td
                  className={`p-2 border ${
                    r.status === "Completed"
                      ? "text-green-600"
                      : "text-orange-600"
                  }`}
                >
                  {r.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default PatientDashboard;
