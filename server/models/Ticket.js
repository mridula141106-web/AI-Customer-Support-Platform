const mongoose = require("mongoose");

const TicketSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  category: {
    type: String,
    default: "Technical Issue",
  },

  priority: {
    type: String,
    default: "Medium",
  },

  sentiment: {
    type: String,
    default: "Neutral",
  },

  status: {
    type: String,
    default: "Pending",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },

});

module.exports = mongoose.model("Ticket", TicketSchema);