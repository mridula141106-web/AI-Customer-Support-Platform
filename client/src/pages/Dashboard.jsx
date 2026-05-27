import React from "react";
import Sidebar from "../components/Sidebar";

function Dashboard() {

  return (

    <div className="flex bg-slate-950 min-h-screen text-white">

      <Sidebar />

      <div className="ml-64 w-full p-10">

        <h1 className="text-5xl font-bold mb-10">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl text-gray-400">
              Total Tickets
            </h2>

            <p className="text-4xl font-bold mt-4">
              120
            </p>
          </div>

          <div className="bg-red-500 p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl">
              Critical Issues
            </h2>

            <p className="text-4xl font-bold mt-4">
              18
            </p>
          </div>

          <div className="bg-yellow-500 p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl">
              Pending Tickets
            </h2>

            <p className="text-4xl font-bold mt-4">
              32
            </p>
          </div>

          <div className="bg-green-500 p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl">
              Resolved Tickets
            </h2>

            <p className="text-4xl font-bold mt-4">
              70
            </p>
          </div>

        </div>

        <div className="bg-slate-800 mt-10 p-8 rounded-2xl">

          <h2 className="text-3xl font-bold mb-6">
            Recent Tickets
          </h2>

          <table className="w-full">

            <thead>

              <tr className="text-left border-b border-slate-600">

                <th className="p-4">Title</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Status</th>
                <th className="p-4">Sentiment</th>

              </tr>

            </thead>

            <tbody>

              <tr className="border-b border-slate-700">

                <td className="p-4">
                  Login issue
                </td>

                <td className="p-4 text-red-400">
                  High
                </td>

                <td className="p-4 text-yellow-400">
                  Pending
                </td>

                <td className="p-4 text-red-400">
                  Negative
                </td>

              </tr>

              <tr className="border-b border-slate-700">

                <td className="p-4">
                  Payment Failed
                </td>

                <td className="p-4 text-orange-400">
                  Medium
                </td>

                <td className="p-4 text-green-400">
                  Resolved
                </td>

                <td className="p-4 text-yellow-400">
                  Neutral
                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;