
const express = require('express');
const axios = require('axios');
const cors = require('cors');
require("dotenv").config()
const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());

app.get('/api/events/:date', async (req, res) => {
  const inputDate = req.params.date; // YYYY-MM-DD
  const [year, month, day] = inputDate.split('-');

// ================
  try {
    const response = await axios.get(`https://byabbe.se/on-this-day/${parseInt(month)}/${parseInt(day)}/events.json`);
    res.json(response.data.events);
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
