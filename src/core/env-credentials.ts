import type { IStoredCredentials } from './config';

const PLATFORMS = ['canvas', 'skyward', 'aeries', 'parentsquare'] as const;

function envName(platform: string, field: string): string {
  return `SCHOLARACLE_${platform.toUpperCase()}_${field}`;
}

function readField(env: NodeJS.ProcessEnv, platform: string, field: string): string {
  const value = env[envName(platform, field)];
  return typeof value === 'string' ? value : '';
}

/**
 * Portal logins from the environment (filled by `opx run --env-file`).
 * Does not print values.
 */
export function credentialsFromEnv(env: NodeJS.ProcessEnv = process.env): IStoredCredentials[] {
  const out: IStoredCredentials[] = [];
  for (const platform of PLATFORMS) {
    const username = readField(env, platform, 'USERNAME');
    const baseUrl = readField(env, platform, 'BASE_URL');
    if (!username || !baseUrl) continue;
    const loginMethod = readField(env, platform, 'LOGIN_METHOD') || 'direct';
    out.push({
      id: `env-${platform}`,
      label: `${platform} (env)`,
      baseUrl,
      loginMethod,
      username,
      password: readField(env, platform, 'PASSWORD'),
    });
  }
  return out;
}

export function credentialsFromEnvById(
  id: string,
  env: NodeJS.ProcessEnv = process.env
): IStoredCredentials | undefined {
  return credentialsFromEnv(env).find((row) => row.id === id);
}

export function envCredentialsForPlatform(
  platform: string,
  env: NodeJS.ProcessEnv = process.env
): IStoredCredentials | undefined {
  const key = platform === 'parent-square' ? 'parentsquare' : platform;
  return credentialsFromEnvById(`env-${key}`, env);
}

export type ScraperLoginMethod = 'direct' | 'google_sso' | 'clever_sso' | 'other_sso';

export function toScraperLoginMethod(raw: string): ScraperLoginMethod {
  if (raw === 'google_sso' || raw === 'clever_sso' || raw === 'other_sso') return raw;
  return 'direct';
}
