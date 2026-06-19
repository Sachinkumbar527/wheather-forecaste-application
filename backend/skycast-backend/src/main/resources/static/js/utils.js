/**
 * SkyCast Weather App - Utility Functions
 * 
 * Global utility functions for temperature conversion, date/time formatting,
 * weather code descriptions, AQI status, UV levels, and more.
 */

// ============================================================
// Temperature Conversion
// ============================================================

/**
 * Convert Celsius to Fahrenheit.
 * @param {number} c - Temperature in Celsius.
 * @returns {number} Temperature in Fahrenheit.
 */
function celsiusToFahrenheit(c) {
  return (c * 9 / 5) + 32;
}

/**
 * Convert Fahrenheit to Celsius.
 * @param {number} f - Temperature in Fahrenheit.
 * @returns {number} Temperature in Celsius.
 */
function fahrenheitToCelsius(f) {
  return (f - 32) * 5 / 9;
}

/**
 * Format a temperature value with the appropriate unit symbol.
 * Input is always in Celsius; converts to Fahrenheit if unit is 'fahrenheit'.
 * @param {number} tempCelsius - Temperature in Celsius.
 * @param {string} unit - 'celsius' or 'fahrenheit'.
 * @returns {string} Formatted temperature string, e.g. '28°C' or '82°F'.
 */
function formatTemp(tempCelsius, unit) {
  if (unit === 'fahrenheit') {
    return Math.round(celsiusToFahrenheit(tempCelsius)) + '°F';
  }
  return Math.round(tempCelsius) + '°C';
}

// ============================================================
// Date / Time Formatting
// ============================================================

/**
 * Format an ISO datetime string to a 12-hour time like '2:30 PM'.
 * @param {string} isoString - ISO 8601 datetime string.
 * @returns {string} Formatted time string.
 */
function formatTime(isoString) {
  var date = new Date(isoString);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
}

/**
 * Format an ISO datetime string to a date like 'Mon, Jun 16'.
 * @param {string} isoString - ISO 8601 datetime string.
 * @returns {string} Formatted date string.
 */
function formatDate(isoString) {
  var date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Format an ISO datetime string to a short day name like 'Mon'.
 * @param {string} isoString - ISO 8601 datetime string.
 * @returns {string} Short weekday name.
 */
function formatDayShort(isoString) {
  var date = new Date(isoString);
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

/**
 * Format an ISO datetime string to just the hour like '2 PM'.
 * @param {string} isoString - ISO 8601 datetime string.
 * @returns {string} Formatted hour string.
 */
function formatHour(isoString) {
  var date = new Date(isoString);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    hour12: true
  });
}

// ============================================================
// Weather Descriptions (WMO Codes)
// ============================================================

/**
 * Get a human-readable weather description from a WMO weather code.
 * @param {number} code - WMO weather interpretation code.
 * @returns {string} Weather description string.
 */
function getWeatherDescription(code) {
  var descriptions = {
    0: 'Clear Sky',
    1: 'Mainly Clear',
    2: 'Partly Cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Rime Fog',
    51: 'Light Drizzle',
    53: 'Moderate Drizzle',
    55: 'Dense Drizzle',
    56: 'Light Freezing Drizzle',
    57: 'Dense Freezing Drizzle',
    61: 'Light Rain',
    63: 'Moderate Rain',
    65: 'Heavy Rain',
    66: 'Light Freezing Rain',
    67: 'Heavy Freezing Rain',
    71: 'Light Snowfall',
    73: 'Moderate Snowfall',
    75: 'Heavy Snowfall',
    77: 'Snow Grains',
    80: 'Light Showers',
    81: 'Moderate Showers',
    82: 'Violent Showers',
    85: 'Light Snow Showers',
    86: 'Heavy Snow Showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with Hail',
    99: 'Severe Thunderstorm'
  };
  return descriptions[code] || 'Unknown';
}

// ============================================================
// AQI & UV Helpers
// ============================================================

/**
 * Get Air Quality Index status information from a US AQI score.
 * @param {number} aqi - US AQI value.
 * @returns {{ label: string, class: string, color: string, description: string }}
 */
function getAQIStatus(aqi) {
  if (aqi <= 50) {
    return {
      label: 'Good',
      class: 'aqi-good',
      color: '#00b894',
      description: 'Air quality is satisfactory'
    };
  }
  if (aqi <= 100) {
    return {
      label: 'Moderate',
      class: 'aqi-moderate',
      color: '#fdcb6e',
      description: 'Acceptable air quality'
    };
  }
  if (aqi <= 150) {
    return {
      label: 'Unhealthy for Sensitive',
      class: 'aqi-unhealthy',
      color: '#e17055',
      description: 'Sensitive groups may be affected'
    };
  }
  if (aqi <= 200) {
    return {
      label: 'Unhealthy',
      class: 'aqi-unhealthy',
      color: '#d63031',
      description: 'Health effects possible for everyone'
    };
  }
  if (aqi <= 300) {
    return {
      label: 'Very Unhealthy',
      class: 'aqi-hazardous',
      color: '#6c5ce7',
      description: 'Health alert: significant risk'
    };
  }
  return {
    label: 'Hazardous',
    class: 'aqi-hazardous',
    color: '#2d3436',
    description: 'Emergency health warning'
  };
}

/**
 * Get UV index level information.
 * @param {number} uv - UV index value.
 * @returns {{ label: string, color: string }}
 */
function getUVLevel(uv) {
  if (uv <= 2) return { label: 'Low', color: '#00b894' };
  if (uv <= 5) return { label: 'Moderate', color: '#fdcb6e' };
  if (uv <= 7) return { label: 'High', color: '#e17055' };
  if (uv <= 10) return { label: 'Very High', color: '#d63031' };
  return { label: 'Extreme', color: '#6c5ce7' };
}

// ============================================================
// Miscellaneous Utilities
// ============================================================

/**
 * Create a debounced version of a function.
 * The function will only execute after `delay` ms have passed since the last call.
 * @param {Function} fn - Function to debounce.
 * @param {number} delay - Delay in milliseconds.
 * @returns {Function} Debounced function.
 */
function debounce(fn, delay) {
  var timer;
  return function () {
    var context = this;
    var args = arguments;
    clearTimeout(timer);
    timer = setTimeout(function () {
      fn.apply(context, args);
    }, delay);
  };
}

/**
 * Get compass wind direction string from degrees.
 * @param {number} degrees - Wind direction in degrees (0-360).
 * @returns {string} Cardinal/intercardinal direction, e.g. 'NNE'.
 */
function getWindDirection(degrees) {
  var directions = [
    'N', 'NNE', 'NE', 'ENE',
    'E', 'ESE', 'SE', 'SSE',
    'S', 'SSW', 'SW', 'WSW',
    'W', 'WNW', 'NW', 'NNW'
  ];
  var index = Math.round(degrees / 22.5) % 16;
  return directions[index];
}

/**
 * Animate a numeric value change in a DOM element with ease-out cubic easing.
 * @param {HTMLElement} element - Target DOM element whose textContent will be updated.
 * @param {number} start - Starting value.
 * @param {number} end - Ending value.
 * @param {number} duration - Animation duration in milliseconds.
 * @param {string} [suffix=''] - Optional suffix appended to the displayed value.
 */
function animateValue(element, start, end, duration, suffix) {
  if (suffix === undefined) suffix = '';
  var startTime = performance.now();
  var diff = end - start;

  function update(currentTime) {
    var elapsed = currentTime - startTime;
    var progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic: 1 - (1 - t)^3
    var eased = 1 - Math.pow(1 - progress, 3);
    var current = Math.round(start + diff * eased);
    element.textContent = current + suffix;
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

/**
 * Check if a given ISO datetime string represents the current hour.
 * @param {string} isoString - ISO 8601 datetime string.
 * @returns {boolean} True if the hour matches the current hour on the same day.
 */
function isCurrentHour(isoString) {
  var now = new Date();
  var hour = new Date(isoString);
  return now.getHours() === hour.getHours() &&
    now.toDateString() === hour.toDateString();
}

/**
 * Check if a given date string (YYYY-MM-DD) is today.
 * @param {string} dateString - Date in 'YYYY-MM-DD' format.
 * @returns {boolean} True if the date matches today.
 */
function isToday(dateString) {
  var today = new Date().toISOString().split('T')[0];
  return dateString === today;
}

/**
 * Format visibility value from meters to a human-readable string.
 * @param {number} meters - Visibility in meters.
 * @returns {string} Formatted string, e.g. '10.0 km' or '500 m'.
 */
function formatVisibility(meters) {
  if (meters >= 1000) {
    return (meters / 1000).toFixed(1) + ' km';
  }
  return meters + ' m';
}

/**
 * Format atmospheric pressure to a rounded string with units.
 * @param {number} hpa - Pressure in hectopascals.
 * @returns {string} Formatted string, e.g. '1013 hPa'.
 */
function formatPressure(hpa) {
  return Math.round(hpa) + ' hPa';
}
