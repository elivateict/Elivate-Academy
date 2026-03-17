const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const registerRouter = require("./Router/registerRouter");
const classRouter = require("./Router/classRouter");
const contactRouter = require("./Router/contactRouter");
const attendanceRouter = require("./Router/attendanceRouter");
const hackathonRouter = require("./Router/hackathonRouter");
const registrationRouter = require("./Router/registrationRouter");

const app = express();

app.use(express.json());
app.use(cors());

// Routes
app.use("/api", registerRouter);
app.use("/api", classRouter);
app.use("/api", contactRouter);
app.use("/api", attendanceRouter);
app.use("/api", hackathonRouter);
app.use("/api", registrationRouter);

// MongoDB connection
mongoose
  .connect("mongodb://localhost:27017/Rise-Academy")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
