import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { getWeatherData } from './services/WeatherService';

jest.mock('./services/WeatherService', () => ({
  getWeatherData: jest.fn(),
}));

test('renders the premium weather hero and shows results for a searched city', async () => {
  getWeatherData.mockResolvedValue({
    name: 'London',
    main: { temp: 21, humidity: 65 },
    weather: [{ description: 'clear sky', icon: '01d' }],
    wind: { speed: 4.2 },
    sys: { country: 'GB' },
  });

  render(<App />);

  expect(screen.getByText(/aether weather/i)).toBeInTheDocument();

  const input = screen.getByPlaceholderText(/enter city/i);
  await userEvent.type(input, 'London');
  await userEvent.click(screen.getByRole('button', { name: /search/i }));

  expect(await screen.findByRole('heading', { name: /London/i })).toBeInTheDocument();
  expect(screen.getByText(/clear sky/i)).toBeInTheDocument();
});
