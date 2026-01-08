require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());

// routes
app.use("/api/customers", require("./routes/customerRoutes"));

app.get("/", (req, res) => {
  res.send("Customer Management System Running");
});

module.exports = app;