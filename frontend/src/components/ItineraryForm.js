import React, { useState } from 'react';

/**
 * Form component for collecting itinerary parameters.
 *
 * @param {Object} props
 * @param {Function} props.onGenerate - Callback to trigger itinerary generation
 */
function ItineraryForm({ onGenerate }) {
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState('');
  const [interests, setInterests] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Split interests by comma and trim whitespace
    const interestList = interests
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    onGenerate({ destination, days: Number(days), budget, interests: interestList });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <div style={{ marginBottom: '10px' }}>
        <label>
          Destination:
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            required
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </label>
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>
          Days:
          <input
            type="number"
            value={days}
            min="1"
            onChange={(e) => setDays(e.target.value)}
            required
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </label>
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>
          Budget (optional):
          <input
            type="text"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </label>
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>
          Interests (comma separated):
          <input
            type="text"
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </label>
      </div>
      <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
        Generate Itinerary
      </button>
    </form>
  );
}

export default ItineraryForm;