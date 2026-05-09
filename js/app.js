/* ═══════════════════════════════════════════
   moci.uk — Application Logic
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  var html = document.documentElement;

  /* ────────────────────────────────
     Theme management
     ──────────────────────────────── */
  var THEME_KEY = 'moci-theme';

  function getSavedTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (_) { return null; }
  }

  function saveTheme(t) {
    try { localStorage.setItem(THEME_KEY, t); } catch (_) {}
  }

  function isDark(theme) {
    if (theme === 'dark') return true;
    if (theme === 'system') return window.matchMedia('(prefers-color-scheme: dark)').matches;
    return false;
  }

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);

    var sun  = document.getElementById('iconSun');
    var moon = document.getElementById('iconMoon');
    if (!sun || !moon) return;

    var dark = isDark(theme);
    sun.style.display  = dark ? '' : 'none';
    moon.style.display = dark ? 'none' : '';
  }

  function cycleTheme() {
    var map = { light: 'dark', dark: 'system', system: 'light' };
    var next = map[html.getAttribute('data-theme')] || 'system';
    saveTheme(next);
    applyTheme(next);
  }

  applyTheme(getSavedTheme() || 'system');
  document.getElementById('themeToggle').addEventListener('click', cycleTheme);
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
    if (html.getAttribute('data-theme') === 'system') applyTheme('system');
  });


  /* ────────────────────────────────
     Language switching
     ──────────────────────────────── */
  var LANG_KEY = 'moci-lang';
  var currentLang = 'zh';

  function getSavedLang() {
    try { return localStorage.getItem(LANG_KEY); } catch (_) { return null; }
  }

  function saveLang(l) {
    try { localStorage.setItem(LANG_KEY, l); } catch (_) {}
  }

  function applyLang(lang) {
    currentLang = lang;
    html.lang = lang === 'zh' ? 'zh-CN' : 'en';
    var dict = I18N[lang] || I18N.zh;

    // Update all [data-i18n] elements
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var text = dict[key];
      if (text === undefined) return;

      if (key === 'heroTitle') {
        el.innerHTML = text;
      } else if (el.tagName === 'META') {
        el.setAttribute('content', text);
      } else {
        el.textContent = text;
      }
    });

    // Page title
    document.title = dict.pageTitle || '';

    // Footer year
    var year = new Date().getFullYear();
    var yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = year;

    // Footer copyright line
    var fl1 = document.getElementById('footerLine1');
    if (fl1) fl1.innerHTML = (dict.footerLine1 || '').replace('{year}', '<span id="currentYear">' + year + '</span>');

    // Toggle button label
    var langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中';
  }

  function toggleLang() {
    var next = currentLang === 'zh' ? 'en' : 'zh';
    saveLang(next);
    applyLang(next);
  }

  var savedLang = getSavedLang();
  applyLang(savedLang || 'zh');

  var langBtn = document.getElementById('langToggle');
  if (langBtn) langBtn.addEventListener('click', toggleLang);


  /* ────────────────────────────────
     Footer year
     ──────────────────────────────── */
  var yearSpan = document.getElementById('currentYear');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

})();
