import React, { useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function CreateTicket() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/create-ticket",
        {
          title,
          description,
          category: "Technical Issue",
          priority: "High",
          sentiment: "Negative",
        }
      );

      alert("Ticket Created Successfully 🚀");

      setTitle("");
      setDescription("");

    } catch (error) {

      alert("Failed To Create Ticket");

    }

  };

  return (

    <div className="flex bg-slate-950 min-h-screen text-white">

      <Sidebar />

      <div className="ml-64 w-full p-10">

        <h1 className="text-5xl font-bold mb-10">
          Create Support Ticket
        </h1>

        <div className="bg-slate-800 p-10 rounded-2xl shadow-lg">

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-6"
          >

            <input
              type="text"
              placeholder="Enter Ticket Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="p-4 rounded-lg bg-slate-700 text-white outline-none"
            />

            <textarea
              placeholder="Describe the issue..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="p-4 rounded-lg bg-slate-700 text-white outline-none h-40"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              <div className="bg-slate-700 p-5 rounded-xl">

                <h2 className="text-xl font-semibold mb-2">
                  AI Category
                </h2>

                <p className="text-blue-400">
                  Technical Issue
                </p>

              </div>

              <div className="bg-slate-700 p-5 rounded-xl">

                <h2 className="text-xl font-semibold mb-2">
                  Priority
                </h2>

                <p className="text-red-400">
                  High
                </p>

              </div>

              <div className="bg-slate-700 p-5 rounded-xl">

                <h2 className="text-xl font-semibold mb-2">
                  Sentiment
                </h2>

                <p className="text-yellow-400">
                  Negative
                </p>

              </div>

            </div>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 transition p-4 rounded-xl text-xl font-semibold"
            >
              Submit Ticket
            </button>

          </form>

        </div>

      </div>

    </div>

  );

}

export default CreateTicket;