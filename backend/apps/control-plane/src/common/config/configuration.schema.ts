type RawEnvironment = Record<string, string | undefined>;

const allowedNodeEnvironments = new Set(['development', 'test', 'production']);

export function configurationSchema(config: RawEnvironment): RawEnvironment {
  const errors: string[] = [];

  if (!config.DATABASE_URL) {
    errors.push('DATABASE_URL is required');
  }

  validateRequired(config.PORT, 'PORT', errors);
  validateRequired(config.API_PREFIX, 'API_PREFIX', errors);
  validateRequired(config.REDIS_HOST, 'REDIS_HOST', errors);
  validateRequired(config.REDIS_PORT, 'REDIS_PORT', errors);
  validateRequired(config.LOG_LEVEL, 'LOG_LEVEL', errors);
  validateRequired(
    config.DEVICE_REGISTRATION_HMAC_SECRET,
    'DEVICE_REGISTRATION_HMAC_SECRET',
    errors
  );
  validateRequired(
    config.DEVICE_REGISTRATION_RATE_LIMIT_WINDOW_MS,
    'DEVICE_REGISTRATION_RATE_LIMIT_WINDOW_MS',
    errors
  );
  validateRequired(
    config.DEVICE_REGISTRATION_RATE_LIMIT_MAX,
    'DEVICE_REGISTRATION_RATE_LIMIT_MAX',
    errors
  );

  if (config.NODE_ENV && !allowedNodeEnvironments.has(config.NODE_ENV)) {
    errors.push('NODE_ENV must be development, test, or production');
  }

  validateNumber(config.PORT, 'PORT', errors);
  validateNumber(config.REDIS_PORT, 'REDIS_PORT', errors);
  validateNumber(
    config.DEVICE_REGISTRATION_RATE_LIMIT_WINDOW_MS,
    'DEVICE_REGISTRATION_RATE_LIMIT_WINDOW_MS',
    errors
  );
  validateNumber(
    config.DEVICE_REGISTRATION_RATE_LIMIT_MAX,
    'DEVICE_REGISTRATION_RATE_LIMIT_MAX',
    errors
  );
  validateBoolean(config.SWAGGER_ENABLED, 'SWAGGER_ENABLED', errors);
  validateMinLength(
    config.DEVICE_REGISTRATION_HMAC_SECRET,
    'DEVICE_REGISTRATION_HMAC_SECRET',
    32,
    errors
  );

  if (errors.length > 0) {
    throw new Error(`Invalid environment configuration: ${errors.join('; ')}`);
  }

  return config;
}

function validateRequired(
  value: string | undefined,
  name: string,
  errors: string[]
) {
  if (value === undefined || value === '') {
    errors.push(`${name} is required`);
  }
}

function validateNumber(
  value: string | undefined,
  name: string,
  errors: string[]
) {
  if (value === undefined) {
    return;
  }

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    errors.push(`${name} must be a positive integer`);
  }
}

function validateBoolean(
  value: string | undefined,
  name: string,
  errors: string[]
) {
  if (value === undefined || value === '') {
    return;
  }

  if (!['true', 'false'].includes(value.toLowerCase())) {
    errors.push(`${name} must be true or false`);
  }
}

function validateMinLength(
  value: string | undefined,
  name: string,
  minLength: number,
  errors: string[]
) {
  if (value === undefined || value.length >= minLength) {
    return;
  }

  errors.push(`${name} must be at least ${minLength} characters`);
}
