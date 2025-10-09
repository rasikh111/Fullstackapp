const dotenv = require('dotenv');

dotenv.config();

function getNumberEnv(name, defaultValue) {
  const value = process.env[name];
  if (value === undefined || value === '') return defaultValue;
  const parsed = Number(value);
  if (Number.isNaN(parsed)) {
    throw new Error(`Environment variable ${name} must be a number. Got: "${value}"`);
  }
  return parsed;
}

function getStringEnv(name, defaultValue) {
  const value = process.env[name];
  if (value === undefined || value === '') return defaultValue;
  return value;
}

function getRequiredStringEnv(name) {
  const value = process.env[name];
  if (value === undefined || value === '') return undefined;
  return value;
}

const rawCorsOrigin = getStringEnv('CORS_ORIGIN', '*');
const corsAllowedOrigins = rawCorsOrigin === '*'
  ? '*'
  : rawCorsOrigin
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

const config = {
  port: getNumberEnv('PORT', 5000),
  corsAllowedOrigins,
  db: {
    host: getRequiredStringEnv('DB_HOST'),
    port: getNumberEnv('DB_PORT', 3306),
    user: getRequiredStringEnv('DB_USER'),
    password: getRequiredStringEnv('DB_PASS'),
    database: getRequiredStringEnv('DB_NAME'),
  },
};

module.exports = config;
