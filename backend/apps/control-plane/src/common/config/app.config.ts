import { registerAs } from '@nestjs/config';

export const appConfig = registerAs('app', () => ({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT),
  apiPrefix: process.env.API_PREFIX,
  corsOrigins: parseCsv(process.env.CORS_ORIGINS),
  databaseUrl: process.env.DATABASE_URL,
  logLevel: process.env.LOG_LEVEL,
  deviceRegistration: {
    hmacSecret: process.env.DEVICE_REGISTRATION_HMAC_SECRET,
    rateLimitWindowMs: Number(
      process.env.DEVICE_REGISTRATION_RATE_LIMIT_WINDOW_MS
    ),
    rateLimitMax: Number(process.env.DEVICE_REGISTRATION_RATE_LIMIT_MAX)
  },
  swaggerEnabled:
    parseBoolean(process.env.SWAGGER_ENABLED) ??
    process.env.NODE_ENV !== 'production',
  redis: {
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),
    password: process.env.REDIS_PASSWORD || undefined
  }
}));

function parseCsv(value?: string): string[] {
  if (!value) {
    return [];
  }

  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseBoolean(value?: string): boolean | undefined {
  if (value === undefined || value === '') {
    return undefined;
  }

  return value.toLowerCase() === 'true';
}
