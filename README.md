# AI‑Powered Travel Itinerary Generator

This repository contains a full‑stack web application for creating personalized travel itineraries. Users provide a destination, number of days, optional budget and interests, and the app generates a day‑by‑day plan. The backend implements a simple stub for demonstration — you can extend it with actual AI models and external travel APIs for richer recommendations.

## Features

* **User Input Form** – Enter trip details (destination, duration, budget, interests).
* **AI Recommendations** – Backend endpoint that assembles a basic itinerary. Replace this logic with calls to OpenAI or other language models to generate detailed suggestions.
* **Responsive Interface** – The frontend displays the itinerary in an easy‑to‑read format.
* **Extendable Design** – The codebase is organized for quick integration with third‑party travel APIs and additional features.

## Project Structure

```
travel‑itinerary‑generator/
├── backend/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js
│       ├── index.js
│       └── components/
│           ├── ItineraryForm.js
│           └── ItineraryDisplay.js
├── .gitignore
└── README.md
```

### Backend

The backend lives in the `backend` directory. It is a minimal Node.js/Express server that exposes a single API endpoint:

* `POST /api/itinerary` – Accepts JSON with `destination`, `days`, `budget` and `interests`, then returns a stubbed itinerary. The server returns the same number of days requested and fills each day with example morning, afternoon and evening activities. To build a real application, replace this stub with calls to travel APIs (e.g. Google Places, Amadeus) and AI services.

To install dependencies and start the backend server:

```bash
cd backend
npm install
npm start
```

The server listens on **http://localhost:5000** by default.

### Frontend

The frontend is a React application stored in the `frontend` directory. It provides a form to collect itinerary inputs and displays the generated itinerary.

To install dependencies and run the frontend in development mode:

```bash
cd frontend
npm install
npm start
```

The React development server runs on **http://localhost:3000** and proxies API requests to the backend.

### Extending the Project

Here are some suggestions for expanding this project:

* **Add Real Travel Data** – Integrate with APIs like Google Places, Amadeus or TripAdvisor to fetch live details about attractions, restaurants and activities.
* **AI‑Generated Content** – Use OpenAI or similar LLM services to generate detailed descriptions and recommendations for each day.
* **User Accounts** – Allow users to sign up, save their itineraries, and edit them later.
* **Calendar & Exports** – Provide options to export itineraries to PDF or import them into a Google Calendar.

### License

This project is licensed under the MIT License.