import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import WeatherCard from './components/WeatherCard';
import Calendar from './components/Calendar';
import MeteorologicalPredictions from './components/MeteorologicalPredictions';
import { getWeatherData } from './services/WeatherService';

const drift = keyframes`
  0% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(14px, -12px, 0); }
  100% { transform: translate3d(0, 0, 0); }
`;

const pulse = keyframes`
  0%, 100% { transform: translateY(0px); opacity: 0.85; }
  50% { transform: translateY(-10px); opacity: 1; }
`;

const AppShell = styled.div`
  min-height: 100vh;
  padding: 28px;
  background: linear-gradient(135deg, #07111f 0%, #213a68 45%, #4a7bd6 100%);
  color: #f5f8ff;
  position: relative;
  overflow: hidden;
  font-family: 'Segoe UI', sans-serif;
`;

const AuroraGlow = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(circle at top left, rgba(130, 205, 255, 0.28), transparent 32%),
    radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.18), transparent 24%),
    radial-gradient(circle at bottom right, rgba(102, 214, 255, 0.2), transparent 25%);
`;

const HeroCard = styled.div`
  position: relative;
  max-width: 1180px;
  margin: 0 auto;
  padding: 28px 28px 34px;
  border-radius: 28px;
  background: rgba(8, 18, 39, 0.64);
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 24px 70px rgba(2, 8, 23, 0.35);
  backdrop-filter: blur(22px);
  overflow: hidden;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`;

const Heading = styled.div`
  h1 {
    font-size: clamp(1.8rem, 4vw, 2.8rem);
    margin: 0;
    letter-spacing: 0.04em;
    font-weight: 700;
  }

  p {
    margin: 8px 0 0;
    color: rgba(232, 240, 255, 0.8);
    font-size: 1rem;
  }
`;

const SearchRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 20px;
  padding: 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18);
`;

const SearchInput = styled.input`
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  color: white;
  font-size: 1rem;
  padding: 8px 12px;

  &::placeholder {
    color: rgba(240, 246, 255, 0.72);
  }
`;

const SearchButton = styled.button`
  border: none;
  border-radius: 999px;
  padding: 10px 18px;
  background: linear-gradient(135deg, #67c5ff 0%, #4f7dff 100%);
  color: white;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(79, 125, 255, 0.3);
  transition: transform 180ms ease, box-shadow 180ms ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 10px 24px rgba(79, 125, 255, 0.36);
  }
`;

const StatusText = styled.p`
  margin: 14px 0 0;
  color: ${(props) => (props.variant === 'error' ? '#ffb3b3' : '#dce7ff')};
  min-height: 22px;
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 0.9fr;
  gap: 20px;
  margin-top: 22px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const SidePanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Cloud = styled.div`
  position: absolute;
  width: 120px;
  height: 48px;
  background: rgba(255, 255, 255, 0.78);
  border-radius: 999px;
  box-shadow: 0 12px 38px rgba(255, 255, 255, 0.22);
  animation: ${drift} 8s ease-in-out infinite;
  opacity: 0.9;
  top: 84px;
  right: 42px;

  &::before,
  &::after {
    content: '';
    position: absolute;
    background: inherit;
    border-radius: 50%;
  }

  &::before {
    width: 48px;
    height: 48px;
    left: 16px;
    top: -20px;
  }

  &::after {
    width: 56px;
    height: 56px;
    right: 14px;
    top: -24px;
  }
`;

const Rain = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
`;

const Drop = styled.span`
  position: absolute;
  width: 2px;
  height: 18px;
  background: rgba(191, 225, 255, 0.8);
  top: -20px;
  left: ${(props) => props.left}%;
  animation: ${pulse} 2.2s linear infinite;
  animation-delay: ${(props) => props.delay}s;
`;

const App = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [date, setDate] = useState('');
  const [meteorologicalPredictions, setMeteorologicalPredictions] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    const currentDate = new Date().toDateString();
    const predictions = 'A calm front is rolling in with brighter skies by the weekend.';

    setDate(currentDate);
    setMeteorologicalPredictions(predictions);
  }, []);

  const handleSearch = async () => {
    const trimmedCity = city.trim();
    if (!trimmedCity) {
      setStatus('Please enter a city name to continue.');
      setWeatherData(null);
      return;
    }

    setIsLoading(true);
    setStatus('');

    try {
      const data = await getWeatherData(trimmedCity);
      setWeatherData(data);
      setStatus(`Showing live conditions for ${data.name}.`);
    } catch (error) {
      console.error('Error fetching weather data:', error);
      setWeatherData(null);
      setStatus('We could not find that city. Please try another one.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppShell>
      <AuroraGlow />
      <Cloud />
      <Rain>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
          <Drop key={item} left={10 + item * 8} delay={item * 0.25} />
        ))}
      </Rain>

      <HeroCard>
        <HeaderRow>
          <Heading>
            <h1>Weather prediction</h1>
            <p>Premium forecasts with cinematic skies and a smooth, luxurious experience.</p>
          </Heading>
          <div>
            <strong>{date}</strong>
          </div>
        </HeaderRow>

        <SearchRow>
          <SearchInput
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <SearchButton onClick={handleSearch}>
            {isLoading ? 'Searching...' : 'Search'}
          </SearchButton>
        </SearchRow>

        <StatusText variant={status.includes('could not') || status.includes('Please') ? 'error' : 'info'}>
          {status || 'Find the weather in your city and reveal the sky’s mood instantly.'}
        </StatusText>

        <DashboardGrid>
          <div>
            {weatherData ? <WeatherCard data={weatherData} /> : <WeatherCard data={null} />}
          </div>
          <SidePanel>
            <Calendar date={date} />
            <MeteorologicalPredictions predictions={meteorologicalPredictions} />
          </SidePanel>
        </DashboardGrid>
      </HeroCard>
    </AppShell>
  );
};

export default App;
