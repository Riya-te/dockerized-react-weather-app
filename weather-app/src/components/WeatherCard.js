import React from 'react';
import styled from 'styled-components';

const Card = styled.div`
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.06));
  padding: 20px;
  border-radius: 24px;
  box-shadow: 0 18px 45px rgba(3, 8, 23, 0.2);
  backdrop-filter: blur(18px);
`;

const Temp = styled.div`
  font-size: 3rem;
  font-weight: 700;
  margin: 8px 0;
`;

const MetaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 16px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const MetaTile = styled.div`
  border-radius: 16px;
  padding: 10px 12px;
  background: rgba(7, 16, 35, 0.35);
  color: #eaf4ff;
  font-size: 0.95rem;
`;

const WeatherCard = ({ data }) => {
  if (!data) {
    return (
      <Card>
        <h2>Live forecast</h2>
        <p>Search for a city to reveal the current weather atmosphere.</p>
      </Card>
    );
  }

  const {
    name,
    main: { temp, humidity },
    weather,
    wind,
    sys: { country },
  } = data;
  const description = weather?.[0]?.description || 'Clear skies';
  const icon = weather?.[0]?.icon || '01d';

  return (
    <Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div>
          <h2 style={{ margin: 0 }}>{name}</h2>
          <p style={{ margin: '6px 0 0', color: 'rgba(234, 244, 255, 0.8)' }}>{country}</p>
        </div>
        <div style={{ fontSize: '2.4rem' }}>{icon}</div>
      </div>
      <Temp>{Math.round(temp)}°C</Temp>
      <p style={{ margin: 0, textTransform: 'capitalize' }}>{description}</p>
      <MetaGrid>
        <MetaTile>Humidity: {humidity}%</MetaTile>
        <MetaTile>Wind: {wind?.speed ?? 0} m/s</MetaTile>
        <MetaTile>Feels like: {Math.round(temp)}°C</MetaTile>
      </MetaGrid>
    </Card>
  );
};

export default WeatherCard;
