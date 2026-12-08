import { events } from '../enumerations/events';
import { loadHeader, removeHeader } from '../lifecycle/lifecycle';
import { defaultSettings } from './defaultSettings';
import { settingsKeeper } from './settingsKeeper';

/** @typedef {import('src/@types/jsDocTypes.d').FooterSettings} FooterSettings */
/** @typedef {import('src/@types/jsDocTypes.d').Settings} Settings */
/** @typedef {import('src/@types/jsDocTypes.d').SettingsInput} SettingsInput */

function doLoadHeader() {
  removeHeader(false);

  loadHeader();
}

// Trigger a custom event ('utahHeaderLoaded') that developers can listen for
// in their applications.
// The event needs to wait for the UMD library to load the global window.utahHeader
// module. Use setInterval to wait for this script to finish running before firing
// the `utahHeaderLoaded` event.
const MAX_EVENT_FIRES = 15000;
let numberEventFires = 0;

// This module runs as soon as it is imported, including on the server (SSR/Node) where `window` does not exist.
// Only start the polling interval when `window` exists; on the server, skip it so importing doesn't throw or leave a timer running.
const intervalId = (typeof window === 'undefined')
  ? undefined
  : setInterval(
    () => {
      numberEventFires += 1;
      if (
        numberEventFires >= MAX_EVENT_FIRES
        // @ts-expect-error header puts this member on window
        || window['@utahdts/utah-design-system-header']?.isSetUtahHeaderSettingsCalled
      ) {
        clearInterval(intervalId);
      } else {
        // please, developer, call setUtahHeaderSettings() as soon as you receive this event... the header
        // can't load if you don't give it any settings.
        document.dispatchEvent(new Event(events.HEADER_LOADED));
      }
    },
    2
  );

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => {
    clearInterval(intervalId);
  });
}

/**
 * @param {SettingsInput} newSettings
 * @returns {Settings}
 */
export function setUtahHeaderSettings(newSettings) {
  // note that if newSettings has a key/value where the value is undefined it WILL override the value to undefined
  // but if newSettings is missing a key then the `undefined` value of the missing key will not override the default.
  // this is only a shallow copy, so merging nested settings does not happen.
  settingsKeeper.setSettings(newSettings);

  // @ts-expect-error window has no index signature
  if (window['@utahdts/utah-design-system-header']) {
    // @ts-expect-error window has no index signature
    window['@utahdts/utah-design-system-header'].isSetUtahHeaderSettingsCalled = true;
  }

  if (document?.body) {
    doLoadHeader();
  } else {
    window.addEventListener('load', () => doLoadHeader());
  }

  return settingsKeeper.getSettings();
}

/**
 * @param {FooterSettings} [footerSettings]
 * @returns {FooterSettings | undefined}
 */
export function setUtahFooterSettings(footerSettings) {
  return setUtahHeaderSettings({ ...defaultSettings, ...settingsKeeper.getSettings(), footer: footerSettings });
}
