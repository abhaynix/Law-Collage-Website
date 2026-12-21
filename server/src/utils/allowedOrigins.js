const normalizeOrigin = (value) => value.trim().replace(/\/+$/, '');

// Origins allowed by CORS and by the admin CSRF check.
// FRONTEND_URI may hold several comma-separated origins. localhost:3000 is only added outside production.
const getAllowedOrigins = () => {
  const origins = (process.env.FRONTEND_URI || '')
    .split(',')
    .map(normalizeOrigin)
    .filter(Boolean);

  if (process.env.NODE_ENV !== 'production') {
    origins.push('http://localhost:3000');
  }

  return [...new Set(origins)];
};

module.exports = { getAllowedOrigins };
