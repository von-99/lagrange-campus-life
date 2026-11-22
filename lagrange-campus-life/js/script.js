// Event-driven programming: interest buttons on the Events page.
document.querySelectorAll('.event-btn').forEach(button => {
  button.addEventListener('click', () => {
    const message = document.getElementById('event-message');
    message.textContent = `You are interested in ${button.dataset.event}!`;
  });
});

// API integration: fetch current temperature from Open-Meteo.
const weatherButton = document.getElementById('weather-btn');
if (weatherButton) {
  weatherButton.addEventListener('click', async () => {
    const result = document.getElementById('weather-result');
    result.textContent = 'Loading weather...';
    try {
      const url = 'https://api.open-meteo.com/v1/forecast?latitude=33.04&longitude=-85.03&current=temperature_2m&temperature_unit=fahrenheit';
      const response = await fetch(url);
      if (!response.ok) throw new Error('Weather request failed');
      const data = await response.json();
      result.textContent = `Current temperature: ${data.current.temperature_2m}°F`;
    } catch (error) {
      result.textContent = 'Unable to load weather. Please try again.';
      console.error(error);
    }
  });
}
