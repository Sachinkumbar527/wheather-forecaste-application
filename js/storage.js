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
   * Get the user's preferred theme.
   * Falls back to the system preference if nothing is saved.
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
  },

  /**
   * Get the user's preferred temperature unit.
   * Defaults to 'celsius' if not set.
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
  },

  /**
   * Get the last searched/viewed city data.
   * @returns {{ name: string, lat: number, lon: number, country: string, admin1: string } | null}
   */
  getLastCity: function () {
    var data = localStorage.getItem(this.KEYS.LAST_CITY);
    return data ? JSON.parse(data) : null;
  },

  /**
   * Save city data so it can be restored on next visit.
   * @param {{ name: string, lat: number, lon: number, country: string, admin1: string }} city
   */
  setLastCity: function (city) {
    localStorage.setItem(this.KEYS.LAST_CITY, JSON.stringify(city));
  }
};
