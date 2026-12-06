document.addEventListener('DOMContentLoaded', () => {
  const searchBtn = document.getElementById('searchBtn');
  const cityInput = document.getElementById('cityInput');
  const weatherResult = document.getElementById('weatherResult');

  // Coordenadas de referencia para permitir buscar varias ciudades (como en tu ETL)
 const cityCoordinates = {
    'a coruña': { lat: 43.3623, lon: -8.4115, country: 'ES' },
    'vitoria-gasteiz': { lat: 42.8467, lon: -2.6716, country: 'ES' },
    'albacete': { lat: 38.9943, lon: -1.8585, country: 'ES' },
    'alicante': { lat: 38.3452, lon: -0.481, country: 'ES' },
    'almería': { lat: 36.834, lon: -2.4637, country: 'ES' },
    'oviedo': { lat: 43.3614, lon: -5.8593, country: 'ES' },
    'ávila': { lat: 40.6564, lon: -4.6818, country: 'ES' },
    'badajoz': { lat: 38.8794, lon: -6.9707, country: 'ES' },
    'palma': { lat: 39.5696, lon: 2.6502, country: 'ES' },
    'barcelona': { lat: 41.3851, lon: 2.1734, country: 'ES' },
    'burgos': { lat: 42.3439, lon: -3.6969, country: 'ES' },
    'cáceres': { lat: 39.4753, lon: -6.3724, country: 'ES' },
    'cádiz': { lat: 36.5271, lon: -6.2886, country: 'ES' },
    'santander': { lat: 43.4623, lon: -3.81, country: 'ES' },
    'castellón de la plana': { lat: 39.9864, lon: -0.0513, country: 'ES' },
    'ciudad real': { lat: 38.9863, lon: -3.9291, country: 'ES' },
    'córdoba': { lat: 37.8882, lon: -4.7794, country: 'ES' },
    'cuenca': { lat: 40.0704, lon: -2.1374, country: 'ES' },
    'girona': { lat: 41.9794, lon: 2.8214, country: 'ES' },
    'granada': { lat: 37.1773, lon: -3.5986, country: 'ES' },
    'guadalajara': { lat: 40.6333, lon: -3.1667, country: 'ES' },
    'san sebastián': { lat: 43.3183, lon: -1.9812, country: 'ES' },
    'huelva': { lat: 37.2614, lon: -6.9447, country: 'ES' },
    'huesca': { lat: 42.1401, lon: -0.4089, country: 'ES' },
    'jaén': { lat: 37.7796, lon: -3.7849, country: 'ES' },
    'logroño': { lat: 42.4627, lon: -2.4449, country: 'ES' },
    'las palmas de gran canaria': { lat: 28.1235, lon: -15.4363, country: 'ES' },
    'león': { lat: 42.5987, lon: -5.5671, country: 'ES' },
    'lleida': { lat: 41.6176, lon: 0.62, country: 'ES' },
    'lugo': { lat: 43.0097, lon: -7.5568, country: 'ES' },
    'madrid': { lat: 40.4168, lon: -3.7038, country: 'ES' },
    'málaga': { lat: 36.7213, lon: -4.4214, country: 'ES' },
    'murcia': { lat: 37.9922, lon: -1.1307, country: 'ES' },
    'pamplona': { lat: 42.8125, lon: -1.6458, country: 'ES' },
    'ourense': { lat: 42.3358, lon: -7.8639, country: 'ES' },
    'palencia': { lat: 42.0096, lon: -4.5288, country: 'ES' },
    'pontevedra': { lat: 42.431, lon: -8.6444, country: 'ES' },
    'salamanca': { lat: 40.9701, lon: -5.6635, country: 'ES' },
    'santa cruz de tenerife': { lat: 28.4636, lon: -16.2518, country: 'ES' },
    'segovia': { lat: 40.9429, lon: -4.1088, country: 'ES' },
    'sevilla': { lat: 37.3891, lon: -5.9845, country: 'ES' },
    'soria': { lat: 41.7664, lon: -2.479, country: 'ES' },
    'tarragona': { lat: 41.1189, lon: 1.2445, country: 'ES' },
    'teruel': { lat: 40.3456, lon: -1.1065, country: 'ES' },
    'toledo': { lat: 39.8628, lon: -4.0273, country: 'ES' },
    'valencia': { lat: 39.4699, lon: -0.3763, country: 'ES' },
    'valladolid': { lat: 41.6523, lon: -4.7245, country: 'ES' },
    'bilbao': { lat: 43.263, lon: -2.935, country: 'ES' },
    'zamora': { lat: 41.5035, lon: -5.744, country: 'ES' },
    'zaragoza': { lat: 41.6488, lon: -0.8891, country: 'ES' },
    'ceuta': { lat: 35.8894, lon: -5.3213, country: 'ES' },
    'melilla': { lat: 35.2923, lon: -2.9381, country: 'ES' }
  };

  async function fetchWeather(cityNameInput) {
    const cityNameLower = cityNameInput.toLowerCase().trim();
    // Si la ciudad escrita no está en la lista, por defecto usa Málaga
    const location = cityCoordinates[cityNameLower] || cityCoordinates['málaga']; 
    const displayCityName = cityNameInput.charAt(0).toUpperCase() + cityNameInput.slice(1);

    // Estado visual de carga
    weatherResult.innerHTML = `
      <span class="weather-temp">...</span>
      <span class="weather-city">Consultando API (Open-Meteo) para ${displayCityName}...</span>
    `;

    try {
      // Petición directa a la misma API que usa tu ETL de Python
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&current_weather=true`;
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error('Error al conectar con la API meteorológica');
      }

      const data = await response.json();
      const current = data.current_weather;
      
      const temp = Math.round(current.temperature);
      const windspeed = current.windspeed;

      // Mostramos los datos en tu widget manteniendo las clases de tu CSS
      weatherResult.innerHTML = `
        <span class="weather-temp">${temp}°C</span>
        <span class="weather-city">${displayCityName}, ${location.country} - Viento: ${windspeed} km/h (ETL Data)</span>
      `;
    } catch (error) {
      weatherResult.innerHTML = `
        <span class="weather-temp" style="color: #ef4444; font-size: 1rem;">⚠️</span>
        <span class="weather-city" style="color: #ef4444;">${error.message}</span>
      `;
    }
  }

  // Carga automática inicial al abrir la página (Málaga por defecto)
  fetchWeather('Málaga');

  // Evento al hacer clic en el botón "Consultar Tiempo"
  if (searchBtn && cityInput && weatherResult) {
    searchBtn.addEventListener('click', () => {
      const city = cityInput.value.trim();
      fetchWeather(city || 'Málaga');
    });

    // Permitir la búsqueda pulsando la tecla "Enter" en el input
    cityInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        fetchWeather(city || 'Málaga');
      }
    });
  }
});