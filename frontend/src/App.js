import React, { useState } from 'react';
import ItineraryForm from './components/ItineraryForm';
import ItineraryDisplay from './components/ItineraryDisplay';

/**
 * Root component for the travel itinerary generator.
 *
 * Renders a form for collecting trip details and displays the itinerary
 * returned by the backend once it's generated.
 */
function App() {
  const [itineraryData, setItineraryData] = useState(null);

  /**
   * Submits trip details to the backend and stores the itinerary in state.
   *
   * @param {Object} formData - The user-provided trip details
   */
  const handleGenerate = async (formData) => {
    try {
      const response = await fetch('http://localhost:5000/api/itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      setItineraryData(data);
    } catch (error) {
      console.error('Error generating itinerary:', error);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center' }}>AI Travel Itinerary Generator</h1>
      <ItineraryForm onGenerate={handleGenerate} />
      {itineraryData && (
        <ItineraryDisplay
          itinerary={itineraryData.itinerary}
          destination={itineraryData.destination}
        />
      )}
    </div>
  );
}

export default App;