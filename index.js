require("./otel-setup"); // init OpenTelemetry

const express = require("express");
const axios = require("axios"); // ✅ WAJIB ADA
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from OpenTelemetry sample!");
});

app.get("/users", async (req, res) => {
  try {
    const result = await axios.get(
      "https://jsonplaceholder.typicode.com/users",
    );

    res.json({
      source: "external-api",
      count: result.data.length,
      data: result.data,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
