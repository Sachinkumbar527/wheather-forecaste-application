/**
 * SkyCast Weather App - Storage Module
 * 
 * Provides a global `Storage` object that wraps localStorage for
 * persisting user preferences (theme, temperature unit, last searched city).
 */

var Storage = {

  /** LocalStorage key constants */
  KEYS: {
    THEME: 'skycast_theme',
    UNIT: 'skycast_unit',
    LAST_CITY: 'skycast_last_city'
  },

  /**
   * Fetch preferences and history from the backend and update localStorage.
   */
  syncFromBackend: async function() {
    try {
      // 1. Fetch preferences
      const prefRes = await fetch('http://localhost:8080/api/users/preferences');
      if (prefRes.ok) {
        const prefs = await prefRes.json();
        if (prefs) {
          localStorage.setItem(this.KEYS.THEME, prefs.theme);
          localStorage.setItem(this.KEYS.UNIT, prefs.temperatureUnit);
        }
      }

      // 2. Fetch history / favorites (for Phase 2 or if implemented)
      // (Optional: fetch last city or favorite cities here)
    } catch (e) {
      console.warn('Could not sync from backend:', e);
    }
  },

  /**
   * Initialize default user on the backend.
   */
  initBackendUser: async function() {
    try {
      await fetch('http://localhost:8080/api/users/init', { method: 'POST' });
      await this.syncFromBackend();
    } catch (e) {
      console.warn('Backend init failed:', e);
    }
  },

  /**
   * Sync preferences to backend.
   */
  syncPreferencesToBackend: function() {
    const theme = this.getTheme();
    const unit = this.getUnit();
    fetch('http://localhost:8080/api/users/preferences', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ theme: theme, temperatureUnit: unit })
    }).catch(e => console.warn('Failed to sync preferences:', e));
  },

  /**
   * Get the user's preferred theme.
   * @returns {string} 'dark' or 'light'.
   */
  getTheme: function () {
    return localStorage.getItem(this.KEYS.THEME) ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  },

  /**
   * Save the user's preferred theme.
   * @param {string} theme - 'dark' or 'light'.
   */
  setTheme: function (theme) {
    localStorage.setItem(this.KEYS.THEME, theme);
    this.syncPreferencesToBackend();
  },

  /**
   * Get the user's preferred temperature unit.
   * @returns {string} 'celsius' or 'fahrenheit'.
   */
  getUnit: function () {
    return localStorage.getItem(this.KEYS.UNIT) || 'celsius';
  },

  /**
   * Save the user's preferred temperature unit.
   * @param {string} unit - 'celsius' or 'fahrenheit'.
   */
  setUnit: function (unit) {
    localStorage.setItem(this.KEYS.UNIT, unit);
    this.syncPreferencesToBackend();
  },

  /**
   * Get the last searched/viewed city data.
   */
  getLastCity: function () {
    var data = localStorage.getItem(this.KEYS.LAST_CITY);
    return data ? JSON.parse(data) : null;
  },

  /**
   * Save city data so it can be restored on next visit.
   */
  setLastCity: function (city) {
    localStorage.setItem(this.KEYS.LAST_CITY, JSON.stringify(city));
    // Sync to backend history
    fetch('http://localhost:8080/api/users/history', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: city.name })
    }).catch(e => console.warn('Failed to sync history:', e));
  }
};

// Initialize backend user session when script loads
Storage.initBackendUser();
