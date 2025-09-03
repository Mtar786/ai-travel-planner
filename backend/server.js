const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for all origins during development
app.use(cors());
app.use(express.json());

/**
 * POST /api/itinerary
 *
 * Accepts a JSON payload containing `destination`, `days`, `budget` and `interests`.
 * Returns a simple, stubbed itinerary. Extend this function by integrating
 * external travel APIs and AI models to build more dynamic plans.
 */
app.post('/api/itinerary', (req, res) => {
  const { destination, days, budget, interests } = req.body;

  // Normalize inputs
  const totalDays = parseInt(days, 10) || 1;
  const interestsArray = Array.isArray(interests) ? interests : [];

  // Generate a dummy itinerary for demonstration
  const itinerary = [];
  for (let i = 1; i <= totalDays; i++) {
    itinerary.push({
      day: i,
      activities: [
        {
          time: 'Morning',
          description: `Explore ${destination}'s top attraction`,
        },
        {
          time: 'Afternoon',
          description:
            interestsArray.length > 0
              ? `Enjoy activities related to: ${interestsArray.join(', ')}`
              : `Visit a local market and sample regional cuisine`,
        },
        {
          time: 'Evening',
          description: `Relax and dine at a recommended restaurant`,
        },
      ],
    });
  }

  res.json({ destination, days: totalDays, budget, interests: interestsArray, itinerary });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});