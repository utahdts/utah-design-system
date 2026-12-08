// @vitest-environment node
import { describe, expect, test } from 'vitest';

describe('server (non-browser) import', () => {
  test('imports the header package without window', async () => {
    expect(typeof window).toBe('undefined');
    const header = await import('../../src/index');
    expect(header.setUtahHeaderSettings).toBeDefined();
  });

  test('utahIdUrls reads window.location lazily', async () => {
    const { utahIdUrls } = await import('../../src/js/enumerations/utahIdUrls');
    expect(utahIdUrls.PROFILE).toBeDefined();
    expect(() => utahIdUrls.SIGN_IN).toThrow();
  });
});
