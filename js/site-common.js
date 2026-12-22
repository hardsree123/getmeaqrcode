/**
 * GetMeAQRCode - Shared Subpage Controller (Theme Toggle & Domain Integrity)
 */
(function enforceDomainIntegrity() {
  const authorizedExact = [
    'getmeaqrcode.com',
    'www.getmeaqrcode.com',
    'getmeaqrcode.vercel.app',
    'getmeaqrcode.pages.dev',
    'localhost',
    '127.0.0.1',
    ''
  ];

  const host = (window.location.hostname || '').toLowerCase();
  const isAuthorized =
    authorizedExact.includes(host) ||
    window.location.protocol === 'file:' ||
    (host.startsWith('getmeaqrcode-') && host.endsWith('.vercel.app')) ||
    host.endsWith('.googleusercontent.com') ||
    host.endsWith('.translate.goog');

  if (!isAuthorized) {
    console.warn('Unauthorized mirror detected. Redirecting to official platform...');
    window.location.href = 'https://getmeaqrcode.com/?ref=mirror';
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;
  const savedTheme = localStorage.getItem('qr_theme') || 'light';
  html.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const cur = html.getAttribute('data-theme') || 'light';
      const next = cur === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('qr_theme', next);
    });
  }
});

