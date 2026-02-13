import { useState } from "react";
import Layout from "../components/Layout";

function ReceptionistDashboard() {
  const [appointments, setAppointments] = useState([]);

  const addAppointment = (e) => {
    e.preventDefault();
    const patient = e.target.patient.value;
    const doctor = e.target.doctor.value;

    setAppointments([...appointments, { patient, doctor }]);
    e.target.reset();
  };

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">Receptionist Dashboard</h1>

      {/* Form */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Book Appointment</h2>
        <form onSubmit={addAppointment} className="flex gap-4">
          <input
            name="patient"
            placeholder="Patient Name"
            className="border p-2 rounded w-1/3"
            required
          />
          <input
            name="doctor"
            placeholder="Doctor Name"
            className="border p-2 rounded w-1/3"
            required
          />
          <button className="bg-blue-600 text-white px-4 rounded">
            Book
          </button>
        </form>
      </div>

      {/* Table */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Appointments</h2>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">Patient</th>
              <th className="p-2 border">Doctor</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a, i) => (
              <tr key={i}>
                <td className="p-2 border">{a.patient}</td>
                <td className="p-2 border">{a.doctor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default ReceptionistDashboard;
