/* =========================================================
   SkyCast – UI Rendering Module
   All DOM rendering logic lives here.
   Depends on: utils.js, icons.js, storage.js, alerts.js
   ========================================================= */

const UI = {

  /* -------------------------------------------------------
     CURRENT WEATHER  (#hero-section)
     ------------------------------------------------------- */
  renderCurrentWeather(weather, location, unit) {
    const el = document.getElementById('hero-section');
    if (!el || !weather) return;

    const c   = weather.current;
    const d   = weather.daily;
    const now = new Date();

    const isDay       = c.is_day === 1;
    const iconHTML     = getWeatherIcon(c.weather_code, isDay, 'lg');
    const description  = getWeatherDescription(c.weather_code);
    const tempStr      = formatTemp(c.temperature_2m, unit);
    const feelsLike    = formatTemp(c.apparent_temperature, unit);
    const windDir      = getWindDirection(c.wind_direction_10m);

    const locationName = [
      location.city || location.name || 'Unknown',
      location.state || location.admin1 || '',
      location.country || ''
    ].filter(Boolean).join(', ');

    const sunrise = d && d.sunrise ? formatTime(d.sunrise[0]) : '--';
    const sunset  = d && d.sunset  ? formatTime(d.sunset[0])  : '--';
    const humidity   = c.relative_humidity_2m;
    const windSpeed  = c.wind_speed_10m;
    const visibility = typeof c.visibility !== 'undefined'
      ? formatVisibility(c.visibility)
      : (weather.hourly && weather.hourly.visibility
          ? formatVisibility(weather.hourly.visibility[this._currentHourIndex(weather)] || 0)
          : '--');

    el.innerHTML = `
      <div class="hero-grid">
        <div class="hero-main">
          <div class="hero-icon">${iconHTML}</div>
          <div class="hero-temp-group">
            <div class="hero-temp" id="hero-temp-value">${tempStr}</div>
            <div class="hero-condition">${description}</div>
            <div class="hero-feels">Feels like ${feelsLike}</div>
          </div>
        </div>

        <div class="hero-info">
          <div class="hero-location">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>${locationName}</span>
          </div>
          <div class="hero-datetime">
            <span>${formatDate(c.time)}</span>
            <span class="hero-sep">•</span>
            <span>${formatTime(c.time)}</span>
          </div>
          <div class="hero-coords">
            <span>${location.lat ? location.lat.toFixed(2) : '--'}°N</span>,
            <span>${location.lon ? location.lon.toFixed(2) : '--'}°E</span>
          </div>
        </div>

        <div class="hero-quick-stats">
          <div class="hero-stat">
            <div class="hero-stat-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
            </div>
            <div class="hero-stat-body">
              <span class="hero-stat-value">${sunrise}</span>
              <span class="hero-stat-label">Sunrise</span>
            </div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4 4 4-4"/></svg>
            </div>
            <div class="hero-stat-body">
              <span class="hero-stat-value">${sunset}</span>
              <span class="hero-stat-label">Sunset</span>
            </div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7z"/></svg>
            </div>
            <div class="hero-stat-body">
              <span class="hero-stat-value">${humidity}%</span>
              <span class="hero-stat-label">Humidity</span>
            </div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.7 7.7a7.5 7.5 0 1 0-10.6 10.6L12 23l4.9-4.7A7.5 7.5 0 0 0 17.7 7.7z"/></svg>
            </div>
            <div class="hero-stat-body">
              <span class="hero-stat-value">${windSpeed} <small>km/h</small> ${windDir}</span>
              <span class="hero-stat-label">Wind</span>
            </div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20"/><path d="M12 2v20"/><circle cx="12" cy="12" r="4"/></svg>
            </div>
            <div class="hero-stat-body">
              <span class="hero-stat-value">${visibility}</span>
              <span class="hero-stat-label">Visibility</span>
            </div>
          </div>
        </div>
      </div>`;

    el.classList.add('fade-in');
  },

  /* -------------------------------------------------------
     DASHBOARD METRIC CARDS  (#dashboard-grid)
     ------------------------------------------------------- */
  renderDashboard(weather, aqi, unit) {
    const el = document.getElementById('dashboard-grid');
    if (!el || !weather) return;

    const c = weather.current;
    const hourIdx = this._currentHourIndex(weather);
    const uvIndex = weather.hourly && weather.hourly.uv_index
      ? weather.hourly.uv_index[hourIdx] || 0
      : (weather.daily && weather.daily.uv_index_max ? weather.daily.uv_index_max[0] : 0);

    const uvInfo      = getUVLevel(uvIndex);
    const aqiVal      = aqi && aqi.current ? aqi.current.us_aqi : null;
    const aqiInfo     = aqiVal !== null ? getAQIStatus(aqiVal) : null;
    const windDir     = getWindDirection(c.wind_direction_10m);
    const pressure    = formatPressure(c.surface_pressure);
    const humidityDesc = c.relative_humidity_2m > 70
      ? 'High humidity' : c.relative_humidity_2m > 40
      ? 'Comfortable' : 'Dry conditions';

    const cards = [
      {
        type: 'temperature',
        label: 'Temperature',
        value: formatTemp(c.temperature_2m, unit),
        detail: `Feels like ${formatTemp(c.apparent_temperature, unit)}`,
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>'
      },
      {
        type: 'humidity',
        label: 'Humidity',
        value: c.relative_humidity_2m + '%',
        detail: humidityDesc,
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7z"/></svg>'
      },
      {
        type: 'wind',
        label: 'Wind',
        value: Math.round(c.wind_speed_10m) + ' km/h',
        detail: `${windDir} · Gusts ${Math.round(c.wind_gusts_10m)} km/h`,
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>'
      },
      {
        type: 'aqi',
        label: 'Air Quality',
        value: aqiVal !== null ? aqiVal : '--',
        detail: aqiInfo ? aqiInfo.label : 'Unavailable',
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 12h.01"/><path d="M12 12h.01"/><path d="M16 12h.01"/></svg>',
        color: aqiInfo ? aqiInfo.color : null
      },
      {
        type: 'pressure',
        label: 'Pressure',
        value: pressure,
        detail: c.surface_pressure > 1013 ? 'Above normal' : c.surface_pressure < 1013 ? 'Below normal' : 'Normal',
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
      },
      {
        type: 'uv',
        label: 'UV Index',
        value: Math.round(uvIndex * 10) / 10,
        detail: uvInfo.label,
        icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
        color: uvInfo.color
      }
    ];

    el.innerHTML = cards.map(function (card, i) {
      var colorStyle = card.color ? ' style="color:' + card.color + '"' : '';
      return '<div class="metric-card glass-card ' + card.type + ' fade-in delay-' + (i + 1) + '">' +
        '<div class="metric-card-header">' +
          '<span class="metric-card-label">' + card.label + '</span>' +
          '<div class="metric-card-icon">' + card.icon + '</div>' +
        '</div>' +
        '<div class="metric-card-value" id="card-' + card.type + '-value"' + colorStyle + '>' + card.value + '</div>' +
        '<div class="metric-card-detail">' + card.detail + '</div>' +
      '</div>';
    }).join('');

    // Animate numeric values
    this._animateCardValue('card-temperature-value', c.temperature_2m, unit === 'celsius' ? '°C' : '°F', unit);
    this._animateCardValue('card-humidity-value', c.relative_humidity_2m, '%');
    this._animateCardValue('card-wind-value', Math.round(c.wind_speed_10m), ' km/h');
    if (aqiVal !== null) this._animateCardValue('card-aqi-value', aqiVal, '');
    this._animateCardValue('card-uv-value', uvIndex, '');
  },

  /* -------------------------------------------------------
     HOURLY FORECAST  (#hourly-scroll)
     ------------------------------------------------------- */
  renderHourlyForecast(weather, unit) {
    const el = document.getElementById('hourly-scroll');
    if (!el || !weather || !weather.hourly) return;

    const h = weather.hourly;
    const startIdx = this._currentHourIndex(weather);
    const count    = Math.min(24, h.time.length - startIdx);

    var html = '';
    for (var i = 0; i < count; i++) {
      var idx        = startIdx + i;
      var time       = h.time[idx];
      var temp       = h.temperature_2m[idx];
      var code       = h.weather_code[idx];
      var isDay      = h.is_day[idx] === 1;
      var rainProb   = h.precipitation_probability ? h.precipitation_probability[idx] : 0;
      var isCurrent  = i === 0;
      var nowClass   = isCurrent ? ' now' : '';
      var delay      = Math.min(i * 0.04, 0.8);

      html += '<div class="hourly-card glass-card' + nowClass + ' fade-in" style="animation-delay:' + delay + 's">' +
        '<div class="hourly-time">' + (isCurrent ? 'Now' : formatHour(time)) + '</div>' +
        '<div class="hourly-icon">' + getWeatherIcon(code, isDay, 'sm') + '</div>' +
        '<div class="hourly-temp">' + formatTemp(temp, unit) + '</div>' +
        '<div class="hourly-rain">' +
          '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" stroke-width="2"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7z"/></svg>' +
          ' ' + (rainProb || 0) + '%' +
        '</div>' +
      '</div>';
    }

    el.innerHTML = html;
  },

  /* -------------------------------------------------------
     DAILY FORECAST  (#daily-list)
     ------------------------------------------------------- */
  renderDailyForecast(weather, unit) {
    const el = document.getElementById('daily-list');
    if (!el || !weather || !weather.daily) return;

    const d = weather.daily;
    const len = d.time.length;

    // Calculate overall min / max across all days for the bar visualization
    var overallMin = Infinity, overallMax = -Infinity;
    for (var k = 0; k < len; k++) {
      if (d.temperature_2m_min[k] < overallMin) overallMin = d.temperature_2m_min[k];
      if (d.temperature_2m_max[k] > overallMax) overallMax = d.temperature_2m_max[k];
    }
    var range = overallMax - overallMin || 1;

    var html = '';
    for (var i = 0; i < len; i++) {
      var dayDate   = d.time[i];
      var code      = d.weather_code[i];
      var tMax      = d.temperature_2m_max[i];
      var tMin      = d.temperature_2m_min[i];
      var hum       = d.relative_humidity_2m_max ? d.relative_humidity_2m_max[i] : '--';
      var wind      = d.wind_speed_10m_max ? Math.round(d.wind_speed_10m_max[i]) : '--';
      var desc      = getWeatherDescription(code);
      var todayClass = isToday(dayDate) ? ' today' : '';
      var dayLabel   = isToday(dayDate) ? 'Today' : formatDayShort(dayDate);
      var dateLabel  = formatDate(dayDate);
      var delay      = i * 0.06;

      // Temp bar position
      var left  = ((tMin - overallMin) / range) * 100;
      var width = ((tMax - tMin) / range) * 100;
      if (width < 4) width = 4;

      html += '<div class="daily-item glass-card' + todayClass + ' slide-up" style="animation-delay:' + delay + 's">' +
        '<div class="daily-day-info">' +
          '<div class="daily-day">' + dayLabel + '</div>' +
          '<div class="daily-date">' + dateLabel + '</div>' +
        '</div>' +
        '<div class="daily-icon">' + getWeatherIcon(code, true, 'sm') + '</div>' +
        '<div class="daily-desc">' + desc + '</div>' +
        '<div class="daily-temp-range">' +
          '<span class="daily-temp-min">' + formatTemp(tMin, unit) + '</span>' +
          '<div class="daily-temp-bar">' +
            '<div class="daily-temp-bar-fill" style="left:' + left + '%;width:' + width + '%;"></div>' +
          '</div>' +
          '<span class="daily-temp-max">' + formatTemp(tMax, unit) + '</span>' +
        '</div>' +
        '<div class="daily-details">' +
          '<span>💧 ' + hum + '%</span>' +
          '<span>💨 ' + wind + ' km/h</span>' +
        '</div>' +
      '</div>';
    }

    el.innerHTML = html;
  },

  /* -------------------------------------------------------
     ALERTS  (#alerts-section)
     ------------------------------------------------------- */
  renderAlerts(alerts) {
    const el = document.getElementById('alerts-section');
    if (!el) return;

    if (!alerts || alerts.length === 0) {
      el.innerHTML = '';
      el.style.display = 'none';
      return;
    }

    el.style.display = 'block';

    var severityMap = { high: 'alert-danger', medium: 'alert-warning', low: 'alert-info' };

    el.innerHTML = alerts.map(function (a) {
      var cls = severityMap[a.severity] || 'alert-info';
      var typeClass = a.type || '';
      return '<div class="alert-banner ' + cls + ' ' + typeClass + ' fade-in">' +
        '<div class="alert-icon">' + (a.icon || '⚠️') + '</div>' +
        '<div class="alert-body">' +
          '<div class="alert-title">' + a.title + '</div>' +
          '<div class="alert-message">' + a.message + '</div>' +
        '</div>' +
      '</div>';
    }).join('');
  },

  /* -------------------------------------------------------
     AQI SECTION  (#aqi-section)
     ------------------------------------------------------- */
  renderAQI(aqiData) {
    const el = document.getElementById('aqi-content');
    if (!el) return;

    if (!aqiData || !aqiData.current) {
      el.innerHTML = '<div class="aqi-unavailable glass-card"><p>Air quality data is currently unavailable for this location.</p></div>';
      return;
    }

    const a = aqiData.current;
    const aqi = a.us_aqi || 0;
    const info = getAQIStatus(aqi);
    const fillPct = Math.min(aqi / 500, 1) * 100;
    const deg = Math.min(aqi / 500, 1) * 360;

    const pollutants = [
      { name: 'PM2.5',  value: a.pm2_5,            unit: 'μg/m³' },
      { name: 'PM10',   value: a.pm10,              unit: 'μg/m³' },
      { name: 'CO',     value: a.carbon_monoxide,   unit: 'μg/m³' },
      { name: 'NO₂',    value: a.nitrogen_dioxide,  unit: 'μg/m³' },
      { name: 'SO₂',    value: a.sulphur_dioxide,   unit: 'μg/m³' },
      { name: 'O₃',     value: a.ozone,             unit: 'μg/m³' }
    ];

    el.innerHTML =
      '<div class="aqi-hero">' +
        '<div class="aqi-gauge" style="background:conic-gradient(' + info.color + ' 0deg ' + deg + 'deg, var(--glass-border) ' + deg + 'deg 360deg)">' +
          '<div class="aqi-gauge-inner">' +
            '<div class="aqi-gauge-value" style="color:' + info.color + '">' + aqi + '</div>' +
            '<div class="aqi-gauge-label">AQI</div>' +
          '</div>' +
        '</div>' +
        '<div class="aqi-status">' +
          '<span class="aqi-status-label" style="color:' + info.color + '">' + info.label + '</span>' +
          '<p class="aqi-status-desc">' + info.description + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="aqi-pollutant-grid">' +
        pollutants.map(function (p) {
          var val = p.value !== undefined && p.value !== null ? (Math.round(p.value * 10) / 10) : '--';
          return '<div class="pollutant-card glass-card">' +
            '<div class="pollutant-name">' + p.name + '</div>' +
            '<div class="pollutant-value">' + val + '</div>' +
            '<div class="pollutant-unit">' + p.unit + '</div>' +
          '</div>';
        }).join('') +
      '</div>';
  },

  /* -------------------------------------------------------
     SEARCH RESULTS  (#search-results)
     ------------------------------------------------------- */
  renderSearchResults(results) {
    const el = document.getElementById('search-results');
    if (!el) return;

    if (!results || results.length === 0) {
      el.innerHTML = '';
      el.classList.remove('active');
      return;
    }

    el.innerHTML = results.map(function (r) {
      var flag = UI.countryFlag(r.country_code);
      var sub  = [r.admin1, r.country].filter(Boolean).join(', ');
      return '<div class="search-item" data-lat="' + r.latitude + '" data-lon="' + r.longitude + '" data-name="' + (r.name || '') + '">' +
        '<div class="search-item-main">' +
          '<span class="search-item-name">' + r.name + '</span>' +
          '<span class="search-item-sub">' + sub + '</span>' +
        '</div>' +
        '<span class="search-item-flag">' + flag + '</span>' +
      '</div>';
    }).join('');

    el.classList.add('active');
  },

  /* -------------------------------------------------------
     CLEAR SEARCH RESULTS
     ------------------------------------------------------- */
  clearSearchResults() {
    var el = document.getElementById('search-results');
    if (el) { el.innerHTML = ''; el.classList.remove('active'); }
  },

  /* -------------------------------------------------------
     LOADING OVERLAY
     ------------------------------------------------------- */
  showLoading() {
    var el = document.getElementById('loading-overlay');
    if (el) el.classList.add('active');
  },

  hideLoading() {
    var el = document.getElementById('loading-overlay');
    if (el) el.classList.remove('active');
  },

  /* -------------------------------------------------------
     GEO PROMPT
     ------------------------------------------------------- */
  showGeoPrompt() {
    var el = document.getElementById('geo-prompt');
    if (el) el.classList.add('active');
  },

  hideGeoPrompt() {
    var el = document.getElementById('geo-prompt');
    if (el) el.classList.remove('active');
  },

  /* -------------------------------------------------------
     THEME
     ------------------------------------------------------- */
  updateTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      btn.innerHTML = theme === 'dark'
        ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
        : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
      btn.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    }
  },

  /* -------------------------------------------------------
     ERROR TOAST
     ------------------------------------------------------- */
  showError(message) {
    // Remove existing toast if any
    var existing = document.querySelector('.error-toast');
    if (existing) existing.remove();

    var toast = document.createElement('div');
    toast.className = 'error-toast glass-card fade-in';
    toast.innerHTML =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>' +
      '<span>' + message + '</span>';
    document.body.appendChild(toast);

    setTimeout(function () {
      toast.classList.add('fade-out');
      setTimeout(function () { toast.remove(); }, 400);
    }, 5000);
  },

  /* -------------------------------------------------------
     COUNTRY FLAG HELPER
     ------------------------------------------------------- */
  countryFlag(countryCode) {
    if (!countryCode) return '';
    return countryCode.toUpperCase().replace(/./g, function (c) {
      return String.fromCodePoint(127397 + c.charCodeAt(0));
    });
  },

  /* -------------------------------------------------------
     INTERNAL HELPERS
     ------------------------------------------------------- */

  /** Find index of the current hour in hourly arrays */
  _currentHourIndex(weather) {
    if (!weather || !weather.hourly || !weather.hourly.time) return 0;
    var times = weather.hourly.time;
    var now   = new Date();
    for (var i = 0; i < times.length; i++) {
      if (isCurrentHour(times[i])) return i;
    }
    // Fallback: find closest past hour
    var nowISO = now.toISOString();
    for (var j = times.length - 1; j >= 0; j--) {
      if (times[j] <= nowISO) return j;
    }
    return 0;
  },

  /** Animate a dashboard card value */
  _animateCardValue(elementId, endValue, suffix, unit) {
    var el = document.getElementById(elementId);
    if (!el) return;
    var numericEnd = parseFloat(endValue);
    if (isNaN(numericEnd)) return;
    if (unit === 'fahrenheit') {
      numericEnd = celsiusToFahrenheit(numericEnd);
    } else if (unit === 'celsius') {
      // already celsius, keep as is
    }
    // Only animate if it's a clean number
    if (suffix === '°C' || suffix === '°F') {
      animateValue(el, 0, Math.round(numericEnd), 800, suffix);
    } else {
      animateValue(el, 0, Math.round(numericEnd), 800, suffix);
    }
  }
};
