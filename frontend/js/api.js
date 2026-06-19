/**
 * SkyCast Weather App - API Service Module
 * 
 * Handles all network requests to weather, air quality, geocoding,
 * and reverse geocoding services with timeout protection.
 * 
 * Dependencies: None
 */

const API = {
  BASE_URL: 'http://localhost:8080/api/weather',
  AQI_URL: 'http://localhost:8080/api/air-quality',
  GEO_URL: 'http://localhost:8080/api/search',
  REVERSE_GEO_URL: 'http://localhost:8080/api/reverse-geocode',

  /**
   * Helper fetch function with timeout.
   * @param {string} url - Target URL
   * @param {Object} options - Fetch options
   * @param {number} timeout - Timeout in milliseconds
   * @returns {Promise<Response>} Fetch response promise
   */
  async fetchWithTimeout(url, options = {}, timeout = 6000) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal
      });
      clearTimeout(id);
      return response;
    } catch (error) {
      clearTimeout(id);
      if (error.name === 'AbortError') {
        throw new Error('Request timed out');
      }
      throw error;
    }
  },

  /**
   * Fetch weather forecast data (current, hourly, daily) for a location.
   * @param {number} lat - Latitude
   * @param {number} lon - Longitude
   * @returns {Promise<Object>} Weather data JSON
   */
  async fetchWeather(lat, lon) {
    const params = new URLSearchParams({
      latitude: lat,
      longitude: lon
    });

    try {
      const response = await this.fetchWithTimeout(`${this.BASE_URL}?${params.toString()}`, {}, 6000);
      if (!response.ok) {
        throw new Error(`Weather API error: ${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching weather data:', error);
      throw new Error('Could not retrieve weather data. Please check your connection.');
    }
  },

  /**
   * Fetch air quality data for a location.
   * @param {number} lat - Latitude
   * @param {number} lon - Longitude
   * @returns {Promise<Object>} AQI data JSON
   */
  async fetchAirQuality(lat, lon) {
    const params = new URLSearchParams({
      latitude: lat,
      longitude: lon
    });

    try {
      const response = await this.fetchWithTimeout(`${this.AQI_URL}?${params.toString()}`, {}, 5000);
      if (!response.ok) {
        throw new Error(`Air Quality API error: ${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching air quality data:', error);
      throw new Error('Could not retrieve air quality data.');
    }
  },

  /**
   * Search city by query string.
   * @param {string} query - City name to search
   * @returns {Promise<Array>} List of matching cities
   */
  async searchCity(query) {
    const params = new URLSearchParams({
      name: query
    });

    try {
      const response = await this.fetchWithTimeout(`${this.GEO_URL}?${params.toString()}`, {}, 4000);
      if (!response.ok) {
        throw new Error(`Geocoding API error: ${response.status}`);
      }
      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('Error searching city:', error);
      return [];
    }
  },

  /**
   * Get city name from coordinates using Nominatim Reverse Geocoding.
   * @param {number} lat - Latitude
   * @param {number} lon - Longitude
   * @returns {Promise<Object>} Object containing city, state, country
   */
  async reverseGeocode(lat, lon) {
    const params = new URLSearchParams({
      lat: lat,
      lon: lon
    });

    try {
      // Nominatim has strict rate limits. Set a lower timeout of 4000ms.
      const response = await this.fetchWithTimeout(`${this.REVERSE_GEO_URL}?${params.toString()}`, {}, 4000);
      if (!response.ok) {
        throw new Error(`Reverse geocoding error: ${response.status}`);
      }
      const data = await response.json();
      const addr = data.address || {};
      
      const city = addr.city || addr.town || addr.village || addr.municipality || addr.suburb || addr.hamlet || 'Unknown';
      const state = addr.state || addr.region || '';
      const country = addr.country || '';
      
      return { city, state, country };
    } catch (error) {
      console.error('Error in reverse geocoding:', error);
      return { city: 'Unknown', state: '', country: '' };
    }
  },

  /**
   * Get user's current location via browser Geolocation API.
   * @returns {Promise<Object>} Coordinates object containing lat and lon
   */
  getUserLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by your browser.'));
        return;
      }

      // Use a shorter 5000ms timeout and set highAccuracy to false for fast response on desktop
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude
          });
        },
        (error) => {
          console.warn('Geolocation error:', error);
          reject(error);
        },
        {
          enableHighAccuracy: false,
          timeout: 5000,
          maximumAge: 300000 // Accept a cached position up to 5 minutes old
        }
      );
    });
  }
};
