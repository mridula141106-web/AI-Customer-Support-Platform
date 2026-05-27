const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const ticketRoutes = require("./routes/ticketRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", ticketRoutes);

// MONGODB CONNECTION

mongoose.connect(

  "mongodb+srv://mridula141106_db_user:ticket123@cluster0.0ztykgq.mongodb.net/ticketDB?retryWrites=true&w=majority",

  {

    serverSelectionTimeoutMS: 30000,

    socketTimeoutMS: 45000,

  }

)

.then(() => {

  console.log("✅ MongoDB Connected Successfully 🚀");

})

.catch((err) => {

  console.log("❌ MongoDB Connection Error");

  console.log(err);

});

// ROOT API

app.get("/", (req, res) => {

  res.send("AI Customer Support Platform Running 🚀");

});

// SERVER START

const PORT = 5000;

app.listen(PORT, () => {

  console.log(`✅ Server running on port ${PORT}`);

});