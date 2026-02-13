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
      <h1>Receptionist Dashboard</h1>

      <h3>Book Appointment</h3>
      <form onSubmit={addAppointment}>
        <input name="patient" placeholder="Patient Name" required />
        <input name="doctor" placeholder="Doctor Name" required />
        <button type="submit">Book</button>
      </form>

      <h3>Appointments</h3>
       <table border="1" cellPadding="10">
  <thead>
    <tr>
      <th>Patient</th>
      <th>Doctor</th>
    </tr>
  </thead>
  <tbody>
    {appointments.map((a, i) => (
      <tr key={i}>
        <td>{a.patient}</td>
        <td>{a.doctor}</td>
      </tr>
    ))}
  </tbody>
</table>

    </Layout>
  );
}

export default ReceptionistDashboard;
