import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Sidebar() {
  const { userRole, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();          // clear user session
    navigate("/");     // go back to login page
  };

  return (
    <div className="w-64 min-h-screen bg-gray-900 text-white p-5 flex flex-col">
      {/* Title */}
      <h2 className="text-2xl font-bold mb-8 text-center">
        Clinic ERP
      </h2>

      {/* Doctor Menu */}
      {userRole === "doctor" && (
        <>
          <Link
            to="/doctor"
            className="block py-2 px-4 rounded hover:bg-gray-700 mb-2"
          >
            Dashboard
          </Link>
          <Link
            to="#"
            className="block py-2 px-4 rounded hover:bg-gray-700 mb-2"
          >
            Patients
          </Link>
          <Link
            to="#"
            className="block py-2 px-4 rounded hover:bg-gray-700 mb-2"
          >
            Prescriptions
          </Link>
          <Link
            to="#"
            className="block py-2 px-4 rounded hover:bg-gray-700 mb-2"
          >
            Reports
          </Link>
        </>
      )}

      {/* Receptionist Menu */}
      {userRole === "receptionist" && (
        <>
          <Link
            to="/receptionist"
            className="block py-2 px-4 rounded hover:bg-gray-700 mb-2"
          >
            Dashboard
          </Link>
          <Link
            to="#"
            className="block py-2 px-4 rounded hover:bg-gray-700 mb-2"
          >
            Appointments
          </Link>
          <Link
            to="#"
            className="block py-2 px-4 rounded hover:bg-gray-700 mb-2"
          >
            Register Patient
          </Link>
          <Link
            to="#"
            className="block py-2 px-4 rounded hover:bg-gray-700 mb-2"
          >
            Billing
          </Link>
        </>
      )}

      {/* Lab Menu */}
      {userRole === "lab" && (
        <>
          <Link
            to="/lab"
            className="block py-2 px-4 rounded hover:bg-gray-700 mb-2"
          >
            Dashboard
          </Link>
          <Link
            to="#"
            className="block py-2 px-4 rounded hover:bg-gray-700 mb-2"
          >
            Test Requests
          </Link>
          <Link
            to="#"
            className="block py-2 px-4 rounded hover:bg-gray-700 mb-2"
          >
            Upload Reports
          </Link>
        </>
      )}

      {/* Patient Menu */}
      {userRole === "patient" && (
        <>
          <Link
            to="/patient"
            className="block py-2 px-4 rounded hover:bg-gray-700 mb-2"
          >
            Dashboard
          </Link>
          <Link
            to="#"
            className="block py-2 px-4 rounded hover:bg-gray-700 mb-2"
          >
            My Reports
          </Link>
          <Link
            to="#"
            className="block py-2 px-4 rounded hover:bg-gray-700 mb-2"
          >
            Appointments
          </Link>
          <Link
            to="#"
            className="block py-2 px-4 rounded hover:bg-gray-700 mb-2"
          >
            Payments
          </Link>
        </>
      )}

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="mt-auto bg-red-600 hover:bg-red-700 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}

export default Sidebar;
