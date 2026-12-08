/**
 * SIGN_IN and SIGN_OUT are getters so `window.location` is read when used, not at import time.
 * This keeps the module safe to import on the server (SSR) and keeps the URLs current after
 * client-side navigation.
 * @enum {string}
 */
export const utahIdUrls = {
  PROFILE: 'https://mylogin.utah.gov',
  get SIGN_IN() {
    return `https://mylogin.utah.gov/login/?goto=${window.location}&redirect_uri=${window.location}`;
  },
  get SIGN_OUT() {
    return `https://mylogin.utah.gov/logout/?goto=${window.location}&redirect_uri=${window.location}`;
  },
  USER_INFO: 'https://mylogin.utah.gov/profile/#/account-info',
};
