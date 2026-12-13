// Filter cards when a student changes a dropdown.
function setupFilter(id, selector, statusId) {
  const filter = document.getElementById(id);
  if (!filter) return;
  filter.addEventListener('change', () => {
    let count = 0;
    document.querySelectorAll(selector).forEach(card => {
      card.hidden = filter.value !== 'all' && card.dataset.category !== filter.value;
      if (!card.hidden) count++;
    });
    document.getElementById(statusId).textContent = `${count} activities shown.`;
  });
}
setupFilter('event-filter', '.event-card', 'event-message');
setupFilter('workout-filter', '.workout-card', 'workout-message');

// Store event interests locally; the app still works if storage is blocked.
let saved = [];
try { const value = JSON.parse(localStorage.getItem('campus-interests') || '[]'); if (Array.isArray(value)) saved = value; } catch (error) { console.warn('Storage unavailable', error); }
document.querySelectorAll('.event-btn').forEach(button => {
  const name = button.dataset.event;
  function render() {
    const active = saved.includes(name);
    button.setAttribute('aria-pressed', String(active));
    button.textContent = active ? 'Remove interest' : 'Save interest';
  }
  render();
  button.addEventListener('click', () => {
    const active = saved.includes(name);
    saved = active ? saved.filter(item => item !== name) : [...saved, name];
    let message = active ? `Removed ${name}.` : `Saved interest in ${name}.`;
    try { localStorage.setItem('campus-interests', JSON.stringify(saved)); } catch (error) { message += ' Storage unavailable; this change lasts until reload.'; }
    render();
    document.getElementById('event-message').textContent = message;
  });
});

// Fetch JSON from an external API and provide loading and error feedback.
function setupAPI(buttonId, resultId, url, format) {
  const button = document.getElementById(buttonId);
  if (!button) return;
  button.addEventListener('click', async () => {
    const result = document.getElementById(resultId);
    button.disabled = true;
    result.textContent = 'Loading...';
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Request failed');
      result.textContent = format(await response.json());
    } catch (error) {
      result.textContent = 'Unable to load data. Check your connection and try again.';
      console.warn(error);
    } finally { button.disabled = false; }
  });
}
// Both endpoints use LaGrange coordinates and require no API key.
setupAPI('weather-btn', 'weather-result', 'https://api.open-meteo.com/v1/forecast?latitude=33.04&longitude=-85.03&current=temperature_2m,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph', data => {
  const {temperature_2m:t, wind_speed_10m:w} = data.current;
  if (!Number.isFinite(t) || !Number.isFinite(w)) throw new Error('Missing weather data');
  return `Temperature: ${t} °F. Wind: ${w} mph.`;
});
setupAPI('air-btn', 'air-result', 'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=33.04&longitude=-85.03&current=us_aqi', data => {
  const aqi = data.current.us_aqi;
  if (!Number.isFinite(aqi)) throw new Error('Missing air quality data');
  const category = aqi <= 50 ? 'Good' : aqi <= 100 ? 'Moderate' : aqi <= 150 ? 'Unhealthy for sensitive groups' : aqi <= 200 ? 'Unhealthy' : aqi <= 300 ? 'Very unhealthy' : 'Hazardous';
  return `US AQI: ${aqi} — ${category} (modeled estimate).`;
});
