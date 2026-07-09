import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations'
  },
  datasource: {
    url: getDatabaseUrl()
  }
});

function getDatabaseUrl(): string {
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }

  const envFile = readFirstExistingFile(['.env', '.env.example']);
  const databaseUrl = envFile
    ? parseEnvValue(envFile, 'DATABASE_URL')
    : undefined;

  if (!databaseUrl) {
    throw new Error('DATABASE_URL is required for Prisma commands');
  }

  return databaseUrl;
}

function readFirstExistingFile(fileNames: string[]): string | undefined {
  for (const fileName of fileNames) {
    const filePath = join(process.cwd(), fileName);
    if (existsSync(filePath)) {
      return readFileSync(filePath, 'utf8');
    }
  }

  return undefined;
}

function parseEnvValue(contents: string, key: string): string | undefined {
  const line = contents
    .split(/\r?\n/)
    .find((item) => item.trim().startsWith(`${key}=`));

  return line?.slice(key.length + 1).trim();
}
