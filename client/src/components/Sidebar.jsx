import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {

  return (

    <div className="w-64 h-screen bg-slate-900 text-white fixed">

      <div className="p-6 text-3xl font-bold border-b border-slate-700">
        AI Support
      </div>

      <div className="flex flex-col p-5 gap-5 text-lg">

        <Link
          to="/dashboard"
          className="hover:bg-slate-700 p-3 rounded-lg transition"
        >
          Dashboard
        </Link>

        <Link
          to="/create-ticket"
          className="hover:bg-slate-700 p-3 rounded-lg transition"
        >
          Create Ticket
        </Link>

        <Link
          to="/tickets"
          className="hover:bg-slate-700 p-3 rounded-lg transition"
        >
          All Tickets
        </Link>

        <Link
          to="/analytics"
          className="hover:bg-slate-700 p-3 rounded-lg transition"
        >
          Analytics
        </Link>

        <Link
          to="/"
          className="hover:bg-red-600 p-3 rounded-lg transition"
        >
          Logout
        </Link>

      </div>

    </div>

  );

}

export default Sidebar;