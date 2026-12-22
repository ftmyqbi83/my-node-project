import React, { useEffect, useState } from 'react';

interface WeatherProps {
  weather: string;
}

const WeatherComponent: React.FC<WeatherProps> = ({ weather }) => {
  return (
    <div style={{ border: '1px solid black', padding: '10px', marginTop: '10px' }}>
      <h3>Weather Component</h3>
      <p>Current weather: {weather}</p>
    </div>
  );
};

export default WeatherComponent;
