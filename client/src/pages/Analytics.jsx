import React from "react";

import Sidebar from "../components/Sidebar";

function Analytics() {

  return (

    <div className="flex bg-slate-950 min-h-screen text-white">

      <Sidebar />

      <div className="ml-64 w-full p-10">

        <h1 className="text-5xl font-bold mb-10">
          Analytics Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          <div className="bg-blue-600 p-6 rounded-2xl">

            <h2 className="text-xl">
              Total Tickets
            </h2>

            <p className="text-4xl font-bold mt-4">
              120
            </p>

          </div>

          <div className="bg-red-500 p-6 rounded-2xl">

            <h2 className="text-xl">
              Negative Sentiment
            </h2>

            <p className="text-4xl font-bold mt-4">
              45
            </p>

          </div>

          <div className="bg-yellow-500 p-6 rounded-2xl">

            <h2 className="text-xl">
              Pending Tickets
            </h2>

            <p className="text-4xl font-bold mt-4">
              32
            </p>

          </div>

          <div className="bg-green-500 p-6 rounded-2xl">

            <h2 className="text-xl">
              Resolved Tickets
            </h2>

            <p className="text-4xl font-bold mt-4">
              88
            </p>

          </div>

        </div>

        <div className="bg-slate-800 p-10 rounded-2xl mt-10">

          <h2 className="text-3xl font-bold mb-6">
            AI Insights
          </h2>

          <ul className="space-y-4 text-lg">

            <li>
              • Billing issues increased by 20%
            </li>

            <li>
              • Most negative sentiment detected in payment tickets
            </li>

            <li>
              • High priority tickets resolved faster this week
            </li>

            <li>
              • Authentication issues reduced significantly
            </li>

          </ul>

        </div>

      </div>

    </div>

  );

}

export default Analytics;