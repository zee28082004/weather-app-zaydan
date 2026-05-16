const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const axios = require('axios');
const NodeCache = require('node-cache');

dotenv.config();

const app = express();

const cache = new NodeCache({
  stdTTL: 600
});

app.use(cors());

const PORT = process.env.PORT || 5000;

app.get('/api/weather/:city', async (req, res) => {

  const city = req.params.city;

  try {

    const cachedData = cache.get(city);

    if (cachedData) {
      return res.json(cachedData);
    }

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`
    );

    cache.set(city, response.data);

    res.json(response.data);

  } catch (error) {

    res.status(500).json({
      message: 'Error fetching weather data'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});