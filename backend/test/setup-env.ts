import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const envValues = readEnvFile('.env.example');

process.env.NODE_ENV ??= 'test';
process.env.PORT ??= envValues.PORT;
process.env.API_PREFIX ??= envValues.API_PREFIX;
process.env.DATABASE_URL ??= envValues.DATABASE_URL;
process.env.REDIS_HOST ??= envValues.REDIS_HOST;
process.env.REDIS_PORT ??= envValues.REDIS_PORT;
process.env.LOG_LEVEL ??= 'silent';
process.env.DEVICE_REGISTRATION_HMAC_SECRET ??=
  envValues.DEVICE_REGISTRATION_HMAC_SECRET;
process.env.DEVICE_REGISTRATION_RATE_LIMIT_WINDOW_MS ??=
  envValues.DEVICE_REGISTRATION_RATE_LIMIT_WINDOW_MS;
process.env.DEVICE_REGISTRATION_RATE_LIMIT_MAX ??=
  envValues.DEVICE_REGISTRATION_RATE_LIMIT_MAX;

function readEnvFile(fileName: string): Record<string, string> {
  const filePath = join(process.cwd(), fileName);
  if (!existsSync(filePath)) {
    return {};
  }

  return Object.fromEntries(
    readFileSync(filePath, 'utf8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#'))
      .map((line) => {
        const separatorIndex = line.indexOf('=');
        return [
          line.slice(0, separatorIndex),
          line.slice(separatorIndex + 1)
        ] as const;
      })
  );
}
