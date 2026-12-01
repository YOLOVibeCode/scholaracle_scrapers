import { credentialsFromEnv, credentialsFromEnvById, envCredentialsForPlatform } from './env-credentials';

describe('credentialsFromEnv', () => {
  it('reads Canvas fields filled by opx run', () => {
    const rows = credentialsFromEnv({
      SCHOLARACLE_CANVAS_USERNAME: 'canvas.user',
      SCHOLARACLE_CANVAS_PASSWORD: 'mock-password-1',
      SCHOLARACLE_CANVAS_BASE_URL: 'https://district.instructure.com',
      SCHOLARACLE_CANVAS_LOGIN_METHOD: 'google_sso',
    });
    expect(rows).toEqual([
      {
        id: 'env-canvas',
        label: 'canvas (env)',
        baseUrl: 'https://district.instructure.com',
        loginMethod: 'google_sso',
        username: 'canvas.user',
        password: 'mock-password-1',
      },
    ]);
  });

  it('skips a platform that has no username or URL', () => {
    expect(credentialsFromEnv({ SCHOLARACLE_CANVAS_USERNAME: 'x' })).toEqual([]);
  });

  it('finds the env-canvas id', () => {
    const env = {
      SCHOLARACLE_CANVAS_USERNAME: 'parent',
      SCHOLARACLE_CANVAS_BASE_URL: 'https://district.instructure.com',
      SCHOLARACLE_CANVAS_PASSWORD: '',
    };
    expect(credentialsFromEnvById('env-canvas', env)?.username).toBe('parent');
    expect(credentialsFromEnvById('missing', env)).toBeUndefined();
  });

  it('maps parent-square to the parentsquare env prefix', () => {
    const env = {
      SCHOLARACLE_PARENTSQUARE_USERNAME: 'p',
      SCHOLARACLE_PARENTSQUARE_BASE_URL: 'https://www.parentsquare.com',
      SCHOLARACLE_PARENTSQUARE_PASSWORD: 'x',
    };
    expect(envCredentialsForPlatform('parent-square', env)?.id).toBe('env-parentsquare');
  });
});
