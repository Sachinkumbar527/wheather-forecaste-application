/**
 * SkyCast Weather App - Weather Icon Module
 * 
 * Provides a global `getWeatherIcon(code, isDay, size)` function that
 * returns beautiful, gradient-filled SVG strings for each WMO weather code.
 * 
 * Gradient IDs include the weather code and a random suffix to prevent
 * clashes when multiple icons appear on the same page.
 */

/**
 * Generate a unique suffix for SVG gradient IDs.
 * @returns {string} A short random alphanumeric string.
 */
function _iconUID() {
  return Math.random().toString(36).substring(2, 8);
}

/**
 * Get an SVG weather icon string for a given WMO code.
 * @param {number} code - WMO weather interpretation code (0–99).
 * @param {boolean} [isDay=true] - Whether it is currently daytime.
 * @param {string} [size='lg'] - Icon size: 'lg' (120×120), 'md' (48×48), 'sm' (32×32).
 * @returns {string} Complete SVG markup string.
 */
function getWeatherIcon(code, isDay, size) {
  if (isDay === undefined) isDay = true;
  if (size === undefined) size = 'lg';

  var dimensions = { lg: 120, md: 48, sm: 32 };
  var dim = dimensions[size] || dimensions.lg;
  var uid = _iconUID();

  /**
   * Wrap inner SVG content with the <svg> root element.
   * Uses viewBox 0 0 100 100 for uniform coordinate space.
   */
  function wrap(inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + dim + '" height="' + dim +
      '" viewBox="0 0 100 100" fill="none">' + inner + '</svg>';
  }

  // ------------------------------------------------------------------
  // Icon builders
  // ------------------------------------------------------------------

  /** Bright golden sun with radiating rays */
  function sunIcon() {
    var gid = 'grad-sun-' + code + '-' + uid;
    return wrap(
      '<defs>' +
        '<linearGradient id="' + gid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#FFD93D"/>' +
          '<stop offset="100%" stop-color="#FF6B35"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<circle cx="50" cy="50" r="22" fill="url(#' + gid + ')">' +
        '<animate attributeName="r" values="22;24;22" dur="3s" repeatCount="indefinite"/>' +
      '</circle>' +
      // Rays
      '<g stroke="url(#' + gid + ')" stroke-width="3" stroke-linecap="round" opacity="0.9">' +
        '<line x1="50" y1="10" x2="50" y2="20"><animate attributeName="y1" values="10;8;10" dur="3s" repeatCount="indefinite"/></line>' +
        '<line x1="50" y1="80" x2="50" y2="90"><animate attributeName="y2" values="90;92;90" dur="3s" repeatCount="indefinite"/></line>' +
        '<line x1="10" y1="50" x2="20" y2="50"/>' +
        '<line x1="80" y1="50" x2="90" y2="50"/>' +
        '<line x1="21" y1="21" x2="28" y2="28"/>' +
        '<line x1="72" y1="21" x2="79" y2="28"/>' +  // fixed: was swapped
        '<line x1="21" y1="79" x2="28" y2="72"/>' +
        '<line x1="72" y1="79" x2="79" y2="72"/>' +
      '</g>'
    );
  }

  /** Crescent moon with twinkling stars */
  function moonIcon() {
    var gid = 'grad-moon-' + code + '-' + uid;
    return wrap(
      '<defs>' +
        '<linearGradient id="' + gid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#C4B5FD"/>' +
          '<stop offset="100%" stop-color="#667eea"/>' +
        '</linearGradient>' +
      '</defs>' +
      // Crescent: circle minus an overlapping circle (achieved via two arcs)
      '<path d="M55 18 A28 28 0 1 0 55 82 A22 22 0 1 1 55 18Z" fill="url(#' + gid + ')">' +
        '<animate attributeName="opacity" values="1;0.85;1" dur="4s" repeatCount="indefinite"/>' +
      '</path>' +
      // Stars
      '<circle cx="22" cy="25" r="1.5" fill="#ffeaa7">' +
        '<animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/>' +
      '</circle>' +
      '<circle cx="78" cy="30" r="1.2" fill="#ffeaa7">' +
        '<animate attributeName="opacity" values="0.4;1;0.4" dur="2.5s" repeatCount="indefinite"/>' +
      '</circle>' +
      '<circle cx="30" cy="70" r="1" fill="#ffeaa7">' +
        '<animate attributeName="opacity" values="1;0.5;1" dur="1.8s" repeatCount="indefinite"/>' +
      '</circle>' +
      '<circle cx="15" cy="48" r="1.3" fill="#ffeaa7">' +
        '<animate attributeName="opacity" values="0.6;1;0.6" dur="3s" repeatCount="indefinite"/>' +
      '</circle>' +
      '<circle cx="82" cy="60" r="1" fill="#ffeaa7">' +
        '<animate attributeName="opacity" values="1;0.4;1" dur="2.2s" repeatCount="indefinite"/>' +
      '</circle>'
    );
  }

  /** Sun with a small wispy cloud */
  function mainlyClearDayIcon() {
    var gidSun = 'grad-mcsun-' + code + '-' + uid;
    var gidCloud = 'grad-mccloud-' + code + '-' + uid;
    return wrap(
      '<defs>' +
        '<linearGradient id="' + gidSun + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#FFD93D"/>' +
          '<stop offset="100%" stop-color="#FF6B35"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + gidCloud + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#f1f2f6"/>' +
          '<stop offset="100%" stop-color="#dfe6e9"/>' +
        '</linearGradient>' +
      '</defs>' +
      // Sun (upper-left)
      '<circle cx="38" cy="36" r="18" fill="url(#' + gidSun + ')">' +
        '<animate attributeName="r" values="18;19;18" dur="3s" repeatCount="indefinite"/>' +
      '</circle>' +
      '<g stroke="url(#' + gidSun + ')" stroke-width="2.5" stroke-linecap="round" opacity="0.85">' +
        '<line x1="38" y1="8" x2="38" y2="14"/>' +
        '<line x1="38" y1="58" x2="38" y2="64"/>' +
        '<line x1="10" y1="36" x2="16" y2="36"/>' +
        '<line x1="60" y1="36" x2="66" y2="36"/>' +
        '<line x1="18" y1="16" x2="23" y2="21"/>' +
        '<line x1="53" y1="16" x2="58" y2="21"/>' +
        '<line x1="18" y1="56" x2="23" y2="51"/>' +
        '<line x1="53" y1="56" x2="58" y2="51"/>' +
      '</g>' +
      // Small cloud (lower-right)
      '<g opacity="0.9">' +
        '<ellipse cx="62" cy="72" rx="22" ry="10" fill="url(#' + gidCloud + ')"/>' +
        '<circle cx="54" cy="66" r="10" fill="url(#' + gidCloud + ')"/>' +
        '<circle cx="68" cy="64" r="8" fill="url(#' + gidCloud + ')"/>' +
      '</g>'
    );
  }

  /** Moon with a small cloud */
  function mainlyClearNightIcon() {
    var gidMoon = 'grad-mcmoon-' + code + '-' + uid;
    var gidCloud = 'grad-mcncloud-' + code + '-' + uid;
    return wrap(
      '<defs>' +
        '<linearGradient id="' + gidMoon + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#C4B5FD"/>' +
          '<stop offset="100%" stop-color="#667eea"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + gidCloud + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#cbd5e1"/>' +
          '<stop offset="100%" stop-color="#94a3b8"/>' +
        '</linearGradient>' +
      '</defs>' +
      // Moon (upper-left)
      '<path d="M42 14 A20 20 0 1 0 42 60 A16 16 0 1 1 42 14Z" fill="url(#' + gidMoon + ')"/>' +
      // Stars
      '<circle cx="18" cy="22" r="1.2" fill="#ffeaa7">' +
        '<animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/>' +
      '</circle>' +
      '<circle cx="75" cy="18" r="1" fill="#ffeaa7">' +
        '<animate attributeName="opacity" values="0.5;1;0.5" dur="2.4s" repeatCount="indefinite"/>' +
      '</circle>' +
      // Small cloud
      '<g opacity="0.9">' +
        '<ellipse cx="64" cy="74" rx="22" ry="10" fill="url(#' + gidCloud + ')"/>' +
        '<circle cx="56" cy="68" r="10" fill="url(#' + gidCloud + ')"/>' +
        '<circle cx="70" cy="66" r="8" fill="url(#' + gidCloud + ')"/>' +
      '</g>'
    );
  }

  /** Sun peeking behind a medium cloud */
  function partlyCloudyDayIcon() {
    var gidSun = 'grad-pcsun-' + code + '-' + uid;
    var gidCloud = 'grad-pccloud-' + code + '-' + uid;
    return wrap(
      '<defs>' +
        '<linearGradient id="' + gidSun + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#FFD93D"/>' +
          '<stop offset="100%" stop-color="#FF6B35"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + gidCloud + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#f1f2f6"/>' +
          '<stop offset="100%" stop-color="#dfe6e9"/>' +
        '</linearGradient>' +
      '</defs>' +
      // Sun behind
      '<circle cx="62" cy="32" r="16" fill="url(#' + gidSun + ')">' +
        '<animate attributeName="r" values="16;17;16" dur="3s" repeatCount="indefinite"/>' +
      '</circle>' +
      '<g stroke="url(#' + gidSun + ')" stroke-width="2" stroke-linecap="round" opacity="0.7">' +
        '<line x1="62" y1="8" x2="62" y2="14"/>' +
        '<line x1="82" y1="18" x2="87" y2="13"/>' +
        '<line x1="86" y1="32" x2="92" y2="32"/>' +
        '<line x1="82" y1="46" x2="87" y2="51"/>' +
      '</g>' +
      // Cloud in front
      '<ellipse cx="48" cy="68" rx="32" ry="14" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="34" cy="56" r="16" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="54" cy="52" r="14" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="68" cy="58" r="11" fill="url(#' + gidCloud + ')"/>'
    );
  }

  /** Moon behind a medium cloud */
  function partlyCloudyNightIcon() {
    var gidMoon = 'grad-pcmoon-' + code + '-' + uid;
    var gidCloud = 'grad-pcncloud-' + code + '-' + uid;
    return wrap(
      '<defs>' +
        '<linearGradient id="' + gidMoon + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#C4B5FD"/>' +
          '<stop offset="100%" stop-color="#667eea"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + gidCloud + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#cbd5e1"/>' +
          '<stop offset="100%" stop-color="#94a3b8"/>' +
        '</linearGradient>' +
      '</defs>' +
      // Moon behind
      '<path d="M68 16 A16 16 0 1 0 68 52 A12 12 0 1 1 68 16Z" fill="url(#' + gidMoon + ')"/>' +
      // Stars
      '<circle cx="82" cy="20" r="1" fill="#ffeaa7">' +
        '<animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/>' +
      '</circle>' +
      // Cloud in front
      '<ellipse cx="48" cy="70" rx="32" ry="14" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="34" cy="58" r="16" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="54" cy="54" r="14" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="68" cy="60" r="11" fill="url(#' + gidCloud + ')"/>'
    );
  }

  /** Two overlapping gray clouds */
  function overcastIcon() {
    var gid1 = 'grad-oc1-' + code + '-' + uid;
    var gid2 = 'grad-oc2-' + code + '-' + uid;
    return wrap(
      '<defs>' +
        '<linearGradient id="' + gid1 + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#94a3b8"/>' +
          '<stop offset="100%" stop-color="#64748b"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + gid2 + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#b0bec5"/>' +
          '<stop offset="100%" stop-color="#78909c"/>' +
        '</linearGradient>' +
      '</defs>' +
      // Back cloud
      '<ellipse cx="56" cy="50" rx="30" ry="14" fill="url(#' + gid1 + ')"/>' +
      '<circle cx="42" cy="38" r="16" fill="url(#' + gid1 + ')"/>' +
      '<circle cx="64" cy="36" r="13" fill="url(#' + gid1 + ')"/>' +
      // Front cloud
      '<ellipse cx="44" cy="64" rx="30" ry="13" fill="url(#' + gid2 + ')"/>' +
      '<circle cx="30" cy="54" r="14" fill="url(#' + gid2 + ')"/>' +
      '<circle cx="50" cy="50" r="12" fill="url(#' + gid2 + ')"/>' +
      '<circle cx="62" cy="56" r="10" fill="url(#' + gid2 + ')"/>'
    );
  }

  /** Horizontal mist/fog lines */
  function fogIcon() {
    var gid = 'grad-fog-' + code + '-' + uid;
    return wrap(
      '<defs>' +
        '<linearGradient id="' + gid + '" x1="0%" y1="0%" x2="100%" y2="0%">' +
          '<stop offset="0%" stop-color="#b0bec5" stop-opacity="0.3"/>' +
          '<stop offset="50%" stop-color="#90a4ae" stop-opacity="0.8"/>' +
          '<stop offset="100%" stop-color="#b0bec5" stop-opacity="0.3"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<g stroke="url(#' + gid + ')" stroke-linecap="round">' +
        '<line x1="15" y1="30" x2="85" y2="30" stroke-width="4" opacity="0.5">' +
          '<animate attributeName="x1" values="15;20;15" dur="4s" repeatCount="indefinite"/>' +
        '</line>' +
        '<line x1="10" y1="42" x2="90" y2="42" stroke-width="5" opacity="0.7">' +
          '<animate attributeName="x1" values="10;15;10" dur="3.5s" repeatCount="indefinite"/>' +
        '</line>' +
        '<line x1="18" y1="54" x2="82" y2="54" stroke-width="5" opacity="0.8">' +
          '<animate attributeName="x2" values="82;88;82" dur="4.5s" repeatCount="indefinite"/>' +
        '</line>' +
        '<line x1="12" y1="66" x2="88" y2="66" stroke-width="4" opacity="0.6">' +
          '<animate attributeName="x1" values="12;18;12" dur="3.8s" repeatCount="indefinite"/>' +
        '</line>' +
        '<line x1="20" y1="78" x2="80" y2="78" stroke-width="3" opacity="0.4">' +
          '<animate attributeName="x2" values="80;75;80" dur="4.2s" repeatCount="indefinite"/>' +
        '</line>' +
      '</g>'
    );
  }

  /** Cloud with small droplets (drizzle) */
  function drizzleIcon() {
    var gidCloud = 'grad-drzcloud-' + code + '-' + uid;
    return wrap(
      '<defs>' +
        '<linearGradient id="' + gidCloud + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#b0bec5"/>' +
          '<stop offset="100%" stop-color="#78909c"/>' +
        '</linearGradient>' +
      '</defs>' +
      // Cloud
      '<ellipse cx="50" cy="42" rx="30" ry="13" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="36" cy="32" r="14" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="56" cy="30" r="12" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="66" cy="36" r="9" fill="url(#' + gidCloud + ')"/>' +
      // Small drops
      '<circle cx="34" cy="62" r="2" fill="#74b9ff" opacity="0.8">' +
        '<animate attributeName="cy" values="62;74;62" dur="1.5s" repeatCount="indefinite"/>' +
        '<animate attributeName="opacity" values="0.8;0;0.8" dur="1.5s" repeatCount="indefinite"/>' +
      '</circle>' +
      '<circle cx="50" cy="58" r="2" fill="#74b9ff" opacity="0.8">' +
        '<animate attributeName="cy" values="58;70;58" dur="1.8s" repeatCount="indefinite"/>' +
        '<animate attributeName="opacity" values="0.8;0;0.8" dur="1.8s" repeatCount="indefinite"/>' +
      '</circle>' +
      '<circle cx="66" cy="60" r="2" fill="#74b9ff" opacity="0.8">' +
        '<animate attributeName="cy" values="60;72;60" dur="1.6s" repeatCount="indefinite"/>' +
        '<animate attributeName="opacity" values="0.8;0;0.8" dur="1.6s" repeatCount="indefinite"/>' +
      '</circle>'
    );
  }

  /** Dark cloud with rain drops */
  function rainIcon() {
    var gidCloud = 'grad-raincloud-' + code + '-' + uid;
    var gidDrop = 'grad-raindrop-' + code + '-' + uid;
    return wrap(
      '<defs>' +
        '<linearGradient id="' + gidCloud + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#636e72"/>' +
          '<stop offset="100%" stop-color="#2d3436"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + gidDrop + '" x1="0%" y1="0%" x2="0%" y2="100%">' +
          '<stop offset="0%" stop-color="#74b9ff"/>' +
          '<stop offset="100%" stop-color="#0984e3"/>' +
        '</linearGradient>' +
      '</defs>' +
      // Cloud
      '<ellipse cx="50" cy="38" rx="32" ry="14" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="34" cy="26" r="16" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="56" cy="24" r="13" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="70" cy="30" r="10" fill="url(#' + gidCloud + ')"/>' +
      // Rain drops
      '<line x1="30" y1="56" x2="26" y2="70" stroke="url(#' + gidDrop + ')" stroke-width="2.5" stroke-linecap="round">' +
        '<animate attributeName="y1" values="56;60;56" dur="0.8s" repeatCount="indefinite"/>' +
        '<animate attributeName="y2" values="70;78;70" dur="0.8s" repeatCount="indefinite"/>' +
        '<animate attributeName="opacity" values="1;0.3;1" dur="0.8s" repeatCount="indefinite"/>' +
      '</line>' +
      '<line x1="44" y1="58" x2="40" y2="74" stroke="url(#' + gidDrop + ')" stroke-width="2.5" stroke-linecap="round">' +
        '<animate attributeName="y1" values="58;62;58" dur="1s" repeatCount="indefinite"/>' +
        '<animate attributeName="y2" values="74;82;74" dur="1s" repeatCount="indefinite"/>' +
        '<animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite"/>' +
      '</line>' +
      '<line x1="58" y1="56" x2="54" y2="68" stroke="url(#' + gidDrop + ')" stroke-width="2.5" stroke-linecap="round">' +
        '<animate attributeName="y1" values="56;60;56" dur="0.9s" repeatCount="indefinite"/>' +
        '<animate attributeName="y2" values="68;76;68" dur="0.9s" repeatCount="indefinite"/>' +
        '<animate attributeName="opacity" values="1;0.3;1" dur="0.9s" repeatCount="indefinite"/>' +
      '</line>' +
      '<line x1="70" y1="54" x2="66" y2="66" stroke="url(#' + gidDrop + ')" stroke-width="2.5" stroke-linecap="round">' +
        '<animate attributeName="y1" values="54;58;54" dur="1.1s" repeatCount="indefinite"/>' +
        '<animate attributeName="y2" values="66;74;66" dur="1.1s" repeatCount="indefinite"/>' +
        '<animate attributeName="opacity" values="1;0.3;1" dur="1.1s" repeatCount="indefinite"/>' +
      '</line>'
    );
  }

  /** Cloud with snowflakes */
  function snowIcon() {
    var gidCloud = 'grad-snowcloud-' + code + '-' + uid;
    return wrap(
      '<defs>' +
        '<linearGradient id="' + gidCloud + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#b0bec5"/>' +
          '<stop offset="100%" stop-color="#78909c"/>' +
        '</linearGradient>' +
      '</defs>' +
      // Cloud
      '<ellipse cx="50" cy="36" rx="30" ry="13" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="36" cy="26" r="14" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="56" cy="24" r="12" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="66" cy="30" r="9" fill="url(#' + gidCloud + ')"/>' +
      // Snowflake 1
      '<g transform="translate(30,62)" stroke="#dfe6e9" stroke-width="1.5" stroke-linecap="round">' +
        '<line x1="0" y1="-6" x2="0" y2="6"/><line x1="-5" y1="-3" x2="5" y2="3"/><line x1="-5" y1="3" x2="5" y2="-3"/>' +
        '<animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite"/>' +
      '</g>' +
      // Snowflake 2
      '<g transform="translate(50,58)" stroke="#ecf0f1" stroke-width="1.5" stroke-linecap="round">' +
        '<line x1="0" y1="-5" x2="0" y2="5"/><line x1="-4" y1="-3" x2="4" y2="3"/><line x1="-4" y1="3" x2="4" y2="-3"/>' +
        '<animate attributeName="opacity" values="0.5;1;0.5" dur="2.4s" repeatCount="indefinite"/>' +
      '</g>' +
      // Snowflake 3
      '<g transform="translate(68,64)" stroke="#dfe6e9" stroke-width="1.5" stroke-linecap="round">' +
        '<line x1="0" y1="-5" x2="0" y2="5"/><line x1="-4" y1="-3" x2="4" y2="3"/><line x1="-4" y1="3" x2="4" y2="-3"/>' +
        '<animate attributeName="opacity" values="1;0.6;1" dur="1.8s" repeatCount="indefinite"/>' +
      '</g>' +
      // Snowflake 4
      '<g transform="translate(42,74)" stroke="#ecf0f1" stroke-width="1.5" stroke-linecap="round">' +
        '<line x1="0" y1="-4" x2="0" y2="4"/><line x1="-3" y1="-2" x2="3" y2="2"/><line x1="-3" y1="2" x2="3" y2="-2"/>' +
        '<animate attributeName="opacity" values="0.6;1;0.6" dur="2.2s" repeatCount="indefinite"/>' +
      '</g>'
    );
  }

  /** Cloud with sun peeking and rain drops */
  function rainShowersIcon() {
    var gidSun = 'grad-rssun-' + code + '-' + uid;
    var gidCloud = 'grad-rscloud-' + code + '-' + uid;
    var gidDrop = 'grad-rsdrop-' + code + '-' + uid;
    var celestialBody = '';
    if (isDay) {
      celestialBody =
        '<circle cx="72" cy="22" r="12" fill="url(#' + gidSun + ')">' +
          '<animate attributeName="r" values="12;13;12" dur="3s" repeatCount="indefinite"/>' +
        '</circle>' +
        '<g stroke="url(#' + gidSun + ')" stroke-width="2" stroke-linecap="round" opacity="0.7">' +
          '<line x1="72" y1="4" x2="72" y2="8"/>' +
          '<line x1="88" y1="12" x2="92" y2="8"/>' +
          '<line x1="92" y1="22" x2="96" y2="22"/>' +
        '</g>';
    } else {
      celestialBody =
        '<path d="M78 10 A10 10 0 1 0 78 34 A8 8 0 1 1 78 10Z" fill="url(#' + gidSun + ')"/>';
    }
    return wrap(
      '<defs>' +
        '<linearGradient id="' + gidSun + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="' + (isDay ? '#FFD93D' : '#C4B5FD') + '"/>' +
          '<stop offset="100%" stop-color="' + (isDay ? '#FF6B35' : '#667eea') + '"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + gidCloud + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#636e72"/>' +
          '<stop offset="100%" stop-color="#2d3436"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + gidDrop + '" x1="0%" y1="0%" x2="0%" y2="100%">' +
          '<stop offset="0%" stop-color="#74b9ff"/>' +
          '<stop offset="100%" stop-color="#0984e3"/>' +
        '</linearGradient>' +
      '</defs>' +
      celestialBody +
      // Cloud
      '<ellipse cx="44" cy="48" rx="30" ry="12" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="30" cy="38" r="14" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="50" cy="36" r="12" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="62" cy="42" r="9" fill="url(#' + gidCloud + ')"/>' +
      // Drops
      '<line x1="28" y1="64" x2="24" y2="76" stroke="url(#' + gidDrop + ')" stroke-width="2" stroke-linecap="round">' +
        '<animate attributeName="opacity" values="1;0.3;1" dur="0.9s" repeatCount="indefinite"/>' +
      '</line>' +
      '<line x1="42" y1="66" x2="38" y2="80" stroke="url(#' + gidDrop + ')" stroke-width="2" stroke-linecap="round">' +
        '<animate attributeName="opacity" values="1;0.3;1" dur="1.1s" repeatCount="indefinite"/>' +
      '</line>' +
      '<line x1="56" y1="64" x2="52" y2="74" stroke="url(#' + gidDrop + ')" stroke-width="2" stroke-linecap="round">' +
        '<animate attributeName="opacity" values="1;0.3;1" dur="0.8s" repeatCount="indefinite"/>' +
      '</line>'
    );
  }

  /** Cloud with sun peek and snowflakes */
  function snowShowersIcon() {
    var gidSun = 'grad-sssun-' + code + '-' + uid;
    var gidCloud = 'grad-sscloud-' + code + '-' + uid;
    return wrap(
      '<defs>' +
        '<linearGradient id="' + gidSun + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#FFD93D"/>' +
          '<stop offset="100%" stop-color="#FF6B35"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + gidCloud + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#b0bec5"/>' +
          '<stop offset="100%" stop-color="#78909c"/>' +
        '</linearGradient>' +
      '</defs>' +
      // Sun peek
      '<circle cx="72" cy="22" r="12" fill="url(#' + gidSun + ')"/>' +
      '<g stroke="url(#' + gidSun + ')" stroke-width="2" stroke-linecap="round" opacity="0.7">' +
        '<line x1="72" y1="4" x2="72" y2="8"/>' +
        '<line x1="88" y1="12" x2="92" y2="8"/>' +
        '<line x1="92" y1="22" x2="96" y2="22"/>' +
      '</g>' +
      // Cloud
      '<ellipse cx="44" cy="48" rx="30" ry="12" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="30" cy="38" r="14" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="50" cy="36" r="12" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="62" cy="42" r="9" fill="url(#' + gidCloud + ')"/>' +
      // Snowflakes
      '<g transform="translate(30,68)" stroke="#ecf0f1" stroke-width="1.5" stroke-linecap="round">' +
        '<line x1="0" y1="-5" x2="0" y2="5"/><line x1="-4" y1="-3" x2="4" y2="3"/><line x1="-4" y1="3" x2="4" y2="-3"/>' +
        '<animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite"/>' +
      '</g>' +
      '<g transform="translate(50,64)" stroke="#dfe6e9" stroke-width="1.5" stroke-linecap="round">' +
        '<line x1="0" y1="-4" x2="0" y2="4"/><line x1="-3" y1="-2" x2="3" y2="2"/><line x1="-3" y1="2" x2="3" y2="-2"/>' +
        '<animate attributeName="opacity" values="0.5;1;0.5" dur="2.3s" repeatCount="indefinite"/>' +
      '</g>' +
      '<g transform="translate(40,78)" stroke="#ecf0f1" stroke-width="1.5" stroke-linecap="round">' +
        '<line x1="0" y1="-4" x2="0" y2="4"/><line x1="-3" y1="-2" x2="3" y2="2"/><line x1="-3" y1="2" x2="3" y2="-2"/>' +
        '<animate attributeName="opacity" values="0.8;0.3;0.8" dur="1.8s" repeatCount="indefinite"/>' +
      '</g>'
    );
  }

  /** Dark cloud with lightning bolt and rain */
  function thunderstormIcon() {
    var gidCloud = 'grad-tscloud-' + code + '-' + uid;
    var gidBolt = 'grad-tsbolt-' + code + '-' + uid;
    var gidDrop = 'grad-tsdrop-' + code + '-' + uid;
    return wrap(
      '<defs>' +
        '<linearGradient id="' + gidCloud + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#636e72"/>' +
          '<stop offset="100%" stop-color="#1e272e"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + gidBolt + '" x1="0%" y1="0%" x2="0%" y2="100%">' +
          '<stop offset="0%" stop-color="#fdcb6e"/>' +
          '<stop offset="100%" stop-color="#e17055"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + gidDrop + '" x1="0%" y1="0%" x2="0%" y2="100%">' +
          '<stop offset="0%" stop-color="#74b9ff"/>' +
          '<stop offset="100%" stop-color="#0984e3"/>' +
        '</linearGradient>' +
      '</defs>' +
      // Dark cloud
      '<ellipse cx="50" cy="34" rx="34" ry="14" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="32" cy="22" r="16" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="54" cy="20" r="14" fill="url(#' + gidCloud + ')"/>' +
      '<circle cx="72" cy="26" r="11" fill="url(#' + gidCloud + ')"/>' +
      // Lightning bolt
      '<polygon points="48,44 40,62 48,62 42,82 58,56 50,56 56,44" fill="url(#' + gidBolt + ')">' +
        '<animate attributeName="opacity" values="1;0.6;1;0.4;1" dur="1.5s" repeatCount="indefinite"/>' +
      '</polygon>' +
      // Rain drops
      '<line x1="26" y1="52" x2="22" y2="66" stroke="url(#' + gidDrop + ')" stroke-width="2" stroke-linecap="round">' +
        '<animate attributeName="opacity" values="1;0.3;1" dur="0.7s" repeatCount="indefinite"/>' +
      '</line>' +
      '<line x1="70" y1="50" x2="66" y2="64" stroke="url(#' + gidDrop + ')" stroke-width="2" stroke-linecap="round">' +
        '<animate attributeName="opacity" values="1;0.3;1" dur="0.9s" repeatCount="indefinite"/>' +
      '</line>' +
      '<line x1="80" y1="54" x2="76" y2="66" stroke="url(#' + gidDrop + ')" stroke-width="2" stroke-linecap="round">' +
        '<animate attributeName="opacity" values="0.7;0.2;0.7" dur="0.8s" repeatCount="indefinite"/>' +
      '</line>'
    );
  }

  // ------------------------------------------------------------------
  // WMO Code → Icon Mapping
  // ------------------------------------------------------------------

  // Clear sky
  if (code === 0) {
    return isDay ? sunIcon() : moonIcon();
  }

  // Mainly clear
  if (code === 1) {
    return isDay ? mainlyClearDayIcon() : mainlyClearNightIcon();
  }

  // Partly cloudy
  if (code === 2) {
    return isDay ? partlyCloudyDayIcon() : partlyCloudyNightIcon();
  }

  // Overcast
  if (code === 3) {
    return overcastIcon();
  }

  // Fog
  if (code === 45 || code === 48) {
    return fogIcon();
  }

  // Drizzle (51-57)
  if (code >= 51 && code <= 57) {
    return drizzleIcon();
  }

  // Rain (61-67)
  if (code >= 61 && code <= 67) {
    return rainIcon();
  }

  // Snow (71-77)
  if (code >= 71 && code <= 77) {
    return snowIcon();
  }

  // Rain showers (80-82)
  if (code >= 80 && code <= 82) {
    return rainShowersIcon();
  }

  // Snow showers (85-86)
  if (code === 85 || code === 86) {
    return snowShowersIcon();
  }

  // Thunderstorm (95-99)
  if (code >= 95 && code <= 99) {
    return thunderstormIcon();
  }

  // Fallback — generic overcast
  return overcastIcon();
}
