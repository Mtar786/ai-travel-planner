import React from 'react';

/**
 * Component to render the generated itinerary in a user-friendly format.
 *
 * @param {Object} props
 * @param {Array} props.itinerary - An array of day plans returned by the backend
 * @param {string} props.destination - The destination for the trip
 */
function ItineraryDisplay({ itinerary, destination }) {
  return (
    <div style={{ marginTop: '20px' }}>
      <h2>Itinerary for {destination}</h2>
      {itinerary.map((day) => (
        <div
          key={day.day}
          style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}
        >
          <h3>Day {day.day}</h3>
          <ul>
            {day.activities.map((activity, idx) => (
              <li key={idx} style={{ marginBottom: '5px' }}>
                <strong>{activity.time}:</strong> {activity.description}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default ItineraryDisplay;