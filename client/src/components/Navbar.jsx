import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav className="bg-blue-600 text-white p-5 flex justify-between items-center shadow-lg">

      <h1 className="text-3xl font-bold">
        AI Ticket Platform
      </h1>

      <div className="flex gap-6 text-lg font-semibold">

        <Link
          to="/dashboard"
          className="hover:text-gray-200"
        >
          Dashboard
        </Link>

        <Link
          to="/create-ticket"
          className="hover:text-gray-200"
        >
          Create Ticket
        </Link>

        <Link
          to="/"
          className="hover:text-gray-200"
        >
          Logout
        </Link>

      </div>

    </nav>

  );
}

export default Navbar;