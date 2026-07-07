// SensorData.js
import React, { useEffect, useState } from 'react';
import { db } from './firebase';
import './SensorData.css';

function SensorData() {
  const [millData, setMillData] = useState({});
  const [sensors, setSensors] = useState({});

  useEffect(() => {
    const millRef = db.ref('millData');
    const sensorsRef = db.ref('sensors');

    millRef.on('value', snapshot => setMillData(snapshot.val() || {}));
    sensorsRef.on('value', snapshot => setSensors(snapshot.val() || {}));

    return () => {
      millRef.off();
      sensorsRef.off();
    };
  }, []);

  return (
    <div className="dashboard">
      <section className="card main-card">
        <h2> Mill Overview</h2>
        <div className="metrics">
          <div className="metric"><span>🌡️ Temp:</span> {millData.averageTemperature} °C</div>
          <div className="metric"><span>💧 Humidity:</span> {millData.averageHumidity} %</div>
          <div className="metric"><span>🧪 Moisture:</span> {millData.averageMoisture} g/m³
          </div>
          <div className={`metric status ${millData.status}`}>
            <span>⚠️ Status:</span> {millData.status}
          </div>
        </div>
      </section>

      <section className="sensor-section">
        <h2>🖥️ Sensor Data</h2>
        <div className="sensor-grid">
          {Object.entries(sensors).map(([id, sensor]) => (
            <div key={id} className="card sensor-card">
              <h3>{id}</h3>
              <p>🌡️ Temp: {sensor.temperature} °C</p>
              <p>💧 Humidity: {sensor.humidity} %</p>
              <p>🧪 Moisture: {sensor.moisture} g/m³ 
              </p>
              <p className={`status ${sensor.status}`}>⚠️ Status: {sensor.status}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default SensorData;
