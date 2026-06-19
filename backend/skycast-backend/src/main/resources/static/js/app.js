/* =========================================================
   SkyCast – Application Orchestrator
   Manages state, event listeners, data fetching, and
   coordinates all UI rendering.
   Depends on: utils.js, storage.js, icons.js, alerts.js,
               api.js, ui.js
   ========================================================= */

var App = {

  // ── State ────────────────────────────────────────────────
  weatherData:  null,
  aqiData:      null,
  locationData: null,
  currentUnit:  'celsius',
  currentTheme: 'light',

  // ── Initialization ───────────────────────────────────────
  init: async function () {
    // 1. Load saved preferences
    this.currentTheme = Storage.getTheme();
    this.currentUnit  = Storage.getUnit();
    UI.updateTheme(this.currentTheme);
    this.updateUnitToggle();

    // 2. Wire up event listeners
    this.setupEventListeners();

    // 3. Attempt geolocation → fallback to saved city → geo-prompt
    UI.showLoading();
    try {
      var coords = await API.getUserLocation();
      await this.loadWeatherForLocation(coords.lat, coords.lon);
    } catch (err) {
      var lastCity = Storage.getLastCity();
      if (lastCity) {
        await this.loadWeatherForLocation(lastCity.lat, lastCity.lon);
      } else {
        UI.hideLoading();
        UI.showGeoPrompt();
      }
    }

    // 4. Auto-refresh every 15 minutes
    var self = this;
    setInterval(function () {
      if (self.locationData) {
        self.loadWeatherForLocation(
          self.locationData.lat,
          self.locationData.lon,
          true // silent
        );
      }
    }, 15 * 60 * 1000);
  },

  // ── Load all weather data for a lat/lon ──────────────────
  loadWeatherForLocation: async function (lat, lon, silent) {
    if (!silent) UI.showLoading();

    var self = this;

    try {
      // Fetch weather and air quality in parallel (Nominatim is excluded here as it's slow/unreliable)
      var results = await Promise.all([
        API.fetchWeather(lat, lon),
        API.fetchAirQuality(lat, lon).catch(function () { return null; })
      ]);

      var weather = results[0];
      var aqi     = results[1];

      self.weatherData = weather;
      self.aqiData     = aqi;
      
      // Set initial location placeholder (coordinates/Current Location)
      self.locationData = {
        city:    'Current Location',
        state:   '',
        country: '',
        lat:     lat,
        lon:     lon
      };

      // Render the weather metrics instantly
      self.renderAll();
      UI.hideLoading();
      UI.hideGeoPrompt();

      // Resolve the actual location name in the background
      API.reverseGeocode(lat, lon)
        .then(function (location) {
          if (location && location.city && location.city !== 'Unknown') {
            self.locationData.city = location.city;
            self.locationData.state = location.state || '';
            self.locationData.country = location.country || '';

            // Update only the current weather header with the resolved name
            UI.renderCurrentWeather(self.weatherData, self.locationData, self.currentUnit);

            // Persist as last searched city
            Storage.setLastCity({
              name:    location.city,
              lat:     lat,
              lon:     lon,
              country: location.country || '',
              admin1:  location.state || ''
            });
          }
        })
        .catch(function (err) {
          console.warn('Background reverse geocoding failed:', err);
        });

    } catch (err) {
      UI.showError('Failed to load weather data. Please try again.');
      console.error('Weather load error:', err);
      UI.hideLoading();
    }
  },

  // ── Re-render every section ──────────────────────────────
  renderAll: function () {
    if (!this.weatherData) return;

    UI.renderCurrentWeather(this.weatherData, this.locationData, this.currentUnit);
    UI.renderDashboard(this.weatherData, this.aqiData, this.currentUnit);
    UI.renderHourlyForecast(this.weatherData, this.currentUnit);
    UI.renderDailyForecast(this.weatherData, this.currentUnit);
    UI.renderAQI(this.aqiData);

    var alerts = generateAlerts(this.weatherData);
    UI.renderAlerts(alerts);
  },

  // ── Event Listeners ──────────────────────────────────────
  setupEventListeners: function () {
    var self = this;

    // ── Search input (debounced) ───────────────────────────
    var searchInput = document.getElementById('search-input');
    if (searchInput) {
      var debouncedSearch = debounce(async function (query) {
        if (query.length < 2) {
          UI.clearSearchResults();
          return;
        }
        try {
          var results = await API.searchCity(query);
          UI.renderSearchResults(results);
        } catch (err) {
          console.error('Search error:', err);
        }
      }, 300);

      searchInput.addEventListener('input', function (e) {
        debouncedSearch(e.target.value.trim());
      });

      // Close search dropdown on outside click
      document.addEventListener('click', function (e) {
        if (!e.target.closest('.search-container')) {
          UI.clearSearchResults();
        }
      });

      // Escape to close
      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          UI.clearSearchResults();
          searchInput.blur();
        }
      });
    }

    // ── Search result click (event delegation) ─────────────
    var searchResults = document.getElementById('search-results');
    if (searchResults) {
      searchResults.addEventListener('click', function (e) {
        var item = e.target.closest('.search-item');
        if (item) {
          var lat  = parseFloat(item.dataset.lat);
          var lon  = parseFloat(item.dataset.lon);
          var name = item.dataset.name;
          if (searchInput) searchInput.value = name;
          UI.clearSearchResults();
          self.loadWeatherForLocation(lat, lon);
        }
      });
    }

    // ── Theme toggle ───────────────────────────────────────
    var themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        self.handleThemeToggle();
      });
    }

    // ── Unit toggle ────────────────────────────────────────
    var unitBtn = document.getElementById('unit-toggle-btn');
    if (unitBtn) {
      unitBtn.addEventListener('click', function () {
        self.handleUnitToggle();
      });
    }

    // ── Geo-prompt search (fallback UI) ────────────────────
    var geoSearchBtn   = document.getElementById('geo-search-btn');
    var geoSearchInput = document.getElementById('geo-search-input');
    if (geoSearchBtn && geoSearchInput) {
      geoSearchBtn.addEventListener('click', async function () {
        var query = geoSearchInput.value.trim();
        if (query.length < 2) return;
        try {
          var results = await API.searchCity(query);
          if (results && results.length > 0) {
            var city = results[0];
            UI.hideGeoPrompt();
            await self.loadWeatherForLocation(city.latitude, city.longitude);
          } else {
            UI.showError('City not found. Please try another name.');
          }
        } catch (err) {
          UI.showError('City not found. Please try again.');
        }
      });

      geoSearchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') geoSearchBtn.click();
      });
    }

    // ── Cancel loading & search manually button ────────────
    var cancelLoadingBtn = document.getElementById('cancel-loading-btn');
    if (cancelLoadingBtn) {
      cancelLoadingBtn.addEventListener('click', function () {
        UI.hideLoading();
        UI.showGeoPrompt();
      });
    }
  },

  // ── Theme Toggle Handler ─────────────────────────────────
  handleThemeToggle: function () {
    this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    Storage.setTheme(this.currentTheme);
    UI.updateTheme(this.currentTheme);
  },

  // ── Unit Toggle Handler ──────────────────────────────────
  handleUnitToggle: function () {
    this.currentUnit = this.currentUnit === 'celsius' ? 'fahrenheit' : 'celsius';
    Storage.setUnit(this.currentUnit);
    this.updateUnitToggle();
    this.renderAll();
  },

  // ── Unit Toggle Button Visual Update ─────────────────────
  updateUnitToggle: function () {
    var btn = document.getElementById('unit-toggle-btn');
    if (btn) {
      btn.textContent = this.currentUnit === 'celsius' ? '°C' : '°F';
      btn.title = 'Switch to ' + (this.currentUnit === 'celsius' ? 'Fahrenheit' : 'Celsius');
    }
  }
};

// ── Bootstrap ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  App.init();
});
