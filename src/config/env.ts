const required = (key: string): string => {
  const value = process.env[key];
  if (!value) throw new Error(`Missing required environment variable: ${key}`);
  return value;
};

const optional = (key: string, fallback: string): string =>
  process.env[key] ?? fallback;

export const env = {
  NODE_ENV: optional('NODE_ENV', 'development'),
  PORT: parseInt(optional('PORT', '4000'), 10),
  DATABASE_URL: required('DATABASE_URL'),
  CORS_ORIGIN: optional('CORS_ORIGIN', 'http://localhost:3000'),
  RATE_LIMIT_WINDOW_MS: parseInt(optional('RATE_LIMIT_WINDOW_MS', '60000'), 10),
  RATE_LIMIT_MAX: parseInt(optional('RATE_LIMIT_MAX', '100'), 10),
  LOG_LEVEL: optional('LOG_LEVEL', 'info'),
  PDF_STORAGE_PATH: optional('PDF_STORAGE_PATH', './uploads/pdfs'),
  isDev: () => process.env.NODE_ENV !== 'production',
} as const;
