// App.js
import React from 'react';
import SensorData from './SensorData'; // Make sure the import is correct
import './index.css';

function App() {
  return (
    <div className="App">
      <h1>Mill Monitoring Dashboard</h1>
      <SensorData />
    </div>
  );
}

export default App;
