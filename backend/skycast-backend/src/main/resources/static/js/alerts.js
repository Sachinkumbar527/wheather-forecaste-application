/**
 * SkyCast Weather App - Alert Generation Module
 * 
 * Analyses raw Open-Meteo API forecast data and returns an array of
 * weather alert objects when dangerous or noteworthy conditions are detected.
 * 
 * Each alert: { type, title, message, severity, icon }
 *   - type:     short identifier (e.g. 'rain', 'storm', 'heat')
 *   - title:    human-readable heading
 *   - message:  descriptive sentence about the condition
 *   - severity: 'warning' | 'danger'
 *   - icon:     small inline SVG string
 */

/**
 * Analyse weather data and produce relevant alerts.
 * @param {Object} weatherData - Raw JSON response from Open-Meteo forecast API.
 * @returns {Array<{ type: string, title: string, message: string, severity: string, icon: string }>}
 */
function generateAlerts(weatherData) {
  var alerts = [];

  if (!weatherData) return alerts;

  var current = weatherData.current || {};
  var daily = weatherData.daily || {};
  var hourly = weatherData.hourly || {};

  // Determine current hour index in the hourly arrays
  var nowISO = current.time || '';
  var currentHourIndex = 0;
  if (hourly.time && hourly.time.length) {
    for (var h = 0; h < hourly.time.length; h++) {
      if (hourly.time[h] === nowISO || hourly.time[h] >= nowISO) {
        currentHourIndex = h;
        break;
      }
    }
  }

  // ---------------------------------------------------------------
  // Small inline SVG icon helpers
  // ---------------------------------------------------------------

  var icons = {
    rain: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#74b9ff" stroke-width="2" stroke-linecap="round"><path d="M12 2a5 5 0 0 0-5 5c0 0-3 0-3 4s3 4 3 4h10s3 0 3-4-3-4-3-4a5 5 0 0 0-5-5Z" fill="#636e72" stroke="none" opacity="0.7"/><line x1="8" y1="18" x2="7" y2="22"/><line x1="12" y1="18" x2="11" y2="22"/><line x1="16" y1="18" x2="15" y2="22"/></svg>',

    storm: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2a5 5 0 0 0-5 5c0 0-3 0-3 4s3 4 3 4h10s3 0 3-4-3-4-3-4a5 5 0 0 0-5-5Z" fill="#636e72" opacity="0.7"/><polygon points="13,14 10,19 13,19 11,23" fill="#fdcb6e"/></svg>',

    heat: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d63031" stroke-width="2" stroke-linecap="round"><rect x="10" y="2" width="4" height="16" rx="2" fill="#d63031" opacity="0.3"/><circle cx="12" cy="19" r="3" fill="#d63031"/><line x1="12" y1="10" x2="12" y2="16" stroke="#d63031" stroke-width="2"/></svg>',

    wind: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0984e3" stroke-width="2" stroke-linecap="round"><path d="M4 8h12a2 2 0 1 0-2-2"/><path d="M4 14h14a2 2 0 1 1-2 2"/><path d="M4 11h8a2 2 0 1 1-2 2"/></svg>',

    snow: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#74b9ff" stroke-width="2" stroke-linecap="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>',

    uv: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e17055" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="5" fill="#fdcb6e" stroke="none" opacity="0.6"/><line x1="12" y1="1" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="23"/><line x1="1" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="23" y2="12"/><line x1="4" y1="4" x2="6" y2="6"/><line x1="18" y1="18" x2="20" y2="20"/><line x1="4" y1="20" x2="6" y2="18"/><line x1="18" y1="6" x2="20" y2="4"/></svg>',

    thunder: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"><polygon points="13,2 6,14 12,14 8,22 18,10 12,10 16,2" fill="#fdcb6e" stroke="#e17055" stroke-width="0.5"/></svg>'
  };

  // ---------------------------------------------------------------
  // 1. Rain Alert — precipitation probability > 70 % in next 6 hours
  // ---------------------------------------------------------------
  if (hourly.precipitation_probability && hourly.precipitation_probability.length) {
    var highRainHours = 0;
    var maxPrecipProb = 0;
    var endIndex = Math.min(currentHourIndex + 6, hourly.precipitation_probability.length);
    for (var i = currentHourIndex; i < endIndex; i++) {
      var prob = hourly.precipitation_probability[i];
      if (prob > 70) highRainHours++;
      if (prob > maxPrecipProb) maxPrecipProb = prob;
    }
    if (highRainHours >= 2) {
      alerts.push({
        type: 'rain',
        title: 'Rain Expected',
        message: 'Precipitation probability reaches ' + maxPrecipProb + '% in the next 6 hours. Carry an umbrella!',
        severity: 'warning',
        icon: icons.rain
      });
    }
  }

  // ---------------------------------------------------------------
  // 2. Storm / Thunderstorm Alert — weather code 95-99 current or next 12 h
  // ---------------------------------------------------------------
  var stormDetected = false;
  if (current.weather_code >= 95) {
    stormDetected = true;
  }
  if (!stormDetected && hourly.weather_code && hourly.weather_code.length) {
    var stormEnd = Math.min(currentHourIndex + 12, hourly.weather_code.length);
    for (var j = currentHourIndex; j < stormEnd; j++) {
      if (hourly.weather_code[j] >= 95) {
        stormDetected = true;
        break;
      }
    }
  }
  if (stormDetected) {
    alerts.push({
      type: 'storm',
      title: 'Thunderstorm Alert',
      message: 'Thunderstorms are expected in your area. Stay indoors and avoid open areas.',
      severity: 'danger',
      icon: icons.storm
    });
  }

  // ---------------------------------------------------------------
  // 3. Heatwave Alert — temperature > 40 °C (current or today's max)
  // ---------------------------------------------------------------
  var isHeat = false;
  if (current.temperature_2m > 40) {
    isHeat = true;
  }
  if (!isHeat && daily.temperature_2m_max && daily.temperature_2m_max.length && daily.temperature_2m_max[0] > 40) {
    isHeat = true;
  }
  if (isHeat) {
    var heatTemp = current.temperature_2m > 40
      ? Math.round(current.temperature_2m)
      : Math.round(daily.temperature_2m_max[0]);
    alerts.push({
      type: 'heat',
      title: 'Extreme Heat Warning',
      message: 'Temperature reaching ' + heatTemp + '°C. Stay hydrated and avoid prolonged sun exposure.',
      severity: 'danger',
      icon: icons.heat
    });
  }

  // ---------------------------------------------------------------
  // 4. High Wind Alert — wind speed > 50 km/h
  // ---------------------------------------------------------------
  var windSpeed = current.wind_speed_10m || 0;
  var windGust = current.wind_gusts_10m || 0;
  var highWind = Math.max(windSpeed, windGust);
  if (highWind > 50) {
    alerts.push({
      type: 'wind',
      title: 'High Wind Advisory',
      message: 'Wind speeds of ' + Math.round(highWind) + ' km/h detected. Secure loose objects outdoors.',
      severity: highWind > 80 ? 'danger' : 'warning',
      icon: icons.wind
    });
  }

  // ---------------------------------------------------------------
  // 5. Heavy Snow Alert — weather codes 73, 75, 86
  // ---------------------------------------------------------------
  var snowCodes = [73, 75, 86];
  var snowDetected = false;
  if (snowCodes.indexOf(current.weather_code) !== -1) {
    snowDetected = true;
  }
  if (!snowDetected && hourly.weather_code && hourly.weather_code.length) {
    var snowEnd = Math.min(currentHourIndex + 6, hourly.weather_code.length);
    for (var s = currentHourIndex; s < snowEnd; s++) {
      if (snowCodes.indexOf(hourly.weather_code[s]) !== -1) {
        snowDetected = true;
        break;
      }
    }
  }
  if (snowDetected) {
    alerts.push({
      type: 'snow',
      title: 'Heavy Snowfall Warning',
      message: 'Significant snowfall expected. Roads may become hazardous. Plan travel accordingly.',
      severity: 'warning',
      icon: icons.snow
    });
  }

  // ---------------------------------------------------------------
  // 6. UV Alert — UV index > 8
  // ---------------------------------------------------------------
  var uvMax = 0;
  // Check daily UV max for today
  if (daily.uv_index_max && daily.uv_index_max.length) {
    uvMax = daily.uv_index_max[0];
  }
  // Also check hourly UV if available
  if (hourly.uv_index && hourly.uv_index.length) {
    var uvEnd = Math.min(currentHourIndex + 6, hourly.uv_index.length);
    for (var u = currentHourIndex; u < uvEnd; u++) {
      if (hourly.uv_index[u] > uvMax) {
        uvMax = hourly.uv_index[u];
      }
    }
  }
  if (uvMax > 8) {
    alerts.push({
      type: 'uv',
      title: 'High UV Index',
      message: 'UV index reaching ' + Math.round(uvMax) + '. Apply sunscreen and wear protective clothing.',
      severity: 'warning',
      icon: icons.uv
    });
  }

  return alerts;
}
