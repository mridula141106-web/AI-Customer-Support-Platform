const express = require("express");
const router = express.Router();

const Ticket = require("../models/Ticket");

router.post("/create-ticket", async (req, res) => {

  try {

    const {
      title,
      description,
      category,
      priority,
      sentiment,
    } = req.body;

    const newTicket = new Ticket({
      title,
      description,
      category,
      priority,
      sentiment,
    });

    await newTicket.save();

    res.status(201).json({
      message: "Ticket Created Successfully",
      ticket: newTicket,
    });

  } catch (error) {

    res.status(500).json({
      message: "Server Error",
    });

  }

});

router.get("/all-tickets", async (req, res) => {

  try {

    const tickets = await Ticket.find().sort({
      createdAt: -1,
    });

    res.status(200).json(tickets);

  } catch (error) {

    res.status(500).json({
      message: "Failed To Fetch Tickets",
    });

  }

});

module.exports = router;