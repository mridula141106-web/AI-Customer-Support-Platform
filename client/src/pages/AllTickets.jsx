import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function AllTickets() {

  const [tickets, setTickets] = useState([]);

  useEffect(() => {

    fetchTickets();

  }, []);

  const fetchTickets = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/all-tickets"
      );

      setTickets(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="flex bg-slate-950 min-h-screen text-white">

      <Sidebar />

      <div className="ml-64 w-full p-10">

        <h1 className="text-5xl font-bold mb-10">
          All Tickets
        </h1>

        <div className="bg-slate-800 p-8 rounded-2xl">

          <table className="w-full">

            <thead>

              <tr className="border-b border-slate-600 text-left">

                <th className="p-4">Title</th>
                <th className="p-4">Description</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Sentiment</th>
                <th className="p-4">Status</th>

              </tr>

            </thead>

            <tbody>

              {tickets.map((ticket) => (

                <tr
                  key={ticket._id}
                  className="border-b border-slate-700"
                >

                  <td className="p-4">
                    {ticket.title}
                  </td>

                  <td className="p-4">
                    {ticket.description}
                  </td>

                  <td className="p-4 text-red-400">
                    {ticket.priority}
                  </td>

                  <td className="p-4 text-yellow-400">
                    {ticket.sentiment}
                  </td>

                  <td className="p-4 text-green-400">
                    {ticket.status}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default AllTickets;