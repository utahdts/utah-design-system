/**
 * @param {string | string[]} domConstants - the class or classes to which to prefix a period, multiples will be combined as a single selector
 * ie: `.class1.class2` instead of `.class1 .class2`
 * @returns {string} the combined classes
 */
export function getCssClassSelector(domConstants) {
  return `.${(Array.isArray(domConstants) ? domConstants : [domConstants]).join('.')}`;
}

/**
 * An enum for CSS classes used in the utah.gov header
 * @enum {string}
 */
export const domConstants = {
  // Global Information
  UTAH_DESIGN_SYSTEM: 'utah-design-system',
  HEADER: 'utds-header',
  FOOTER: 'utds-footer',

  // HTML elements
  ICON_BUTTON: 'icon-button',

  // IDs
  CSS_HEADER_MEDIA_TAG_ID: 'cssHeaderMediaTag',
  SSO_HEADER_SCRIPT_TAG_ID: 'ssoHeaderScriptTag',

  // Modifiers
  IS_CLOSED: 'is-closed',
  IS_OPEN: 'is-open',
  VISUALLY_HIDDEN: 'visually-hidden',

  // Replacement Placeholders
  MEDIA_SIZE__MOBILE__PLACEHOLDER: 'media-size__mobile__PLACEHOLDER',
  MEDIA_SIZE__TABLET_LANDSCAPE__PLACEHOLDER: 'media-size__tablet-landscape__PLACEHOLDER',
  MEDIA_SIZE__TABLET_PORTRAIT__PLACEHOLDER: 'media-size__tablet-portrait__PLACEHOLDER',

  // Header Components
  ACTION_ITEM: 'utds-header-action-item',
  ACTION_ITEM__ICON_BUTTON: 'utds-header-action-item__icon-button',
  ACTION_ITEM__ICON_BUTTON_TITLE: 'utds-header-action-item__icon-button--has-title',
  ACTION_ITEM__TITLE: 'utds-header-action-item__title',
  ACTION_ITEMS__WRAPPER: 'utds-action-items-wrapper',

  BADGE__LABEL: 'utds-badge__label',
  BADGE__VALUE: 'utds-badge__value',
  BADGE_WRAPPER: 'utds-badge__wrapper',
  BADGE_WRAPPER__SMALL: 'utds-badge__wrapper--small',
  BADGE_WRAPPER__ACTION_ITEM: 'utds-badge__wrapper--action-item',

  CITIZEN_EXPERIENCE: 'utds-citizen-experience-wrapper',
  CITIZEN_EXPERIENCE_MOBILE: 'utds-citizen-experience-wrapper--mobile',

  FOOTER_COPYRIGHT_YEAR: 'utds-footer__copyright-year',
  FOOTER_HORIZONTAL_DIVIDER: 'utds-footer__horizontal-divider',
  FOOTER_LINK_PRIVACY_ID: 'utds-footer-privacy-link',
  FOOTER_LINK_TERMS_ID: 'utds-footer-terms-link',
  FOOTER_LINKS: 'utds-footer__links',

  HEADER_BANNER_WRAPPER: 'utds-header-banner__wrapper',
  HEADER_BANNER_CONTENT: 'utds-header-banner__content',
  HEADER_BANNER_ICON: 'utds-header-banner__icon',
  HEADER_BANNER_TITLE: 'utds-header-banner__title',
  HEADER_BANNER_MESSAGE: 'utds-header-banner__message',
  HEADER_BANNER_LINK: 'utds-header-banner__link',
  HEADER_BANNER_CLOSE: 'utds-header-banner__close',
  HEADER_BANNER_CLOSE_BUTTON: 'utds-header-banner__close-button',

  LOGO: 'utds-logo-wrapper',
  LOGO_OFFICIAL_CLOSE_BUTTON: 'utds-official-website-popup__close-button',
  LOGO_OFFICIAL_WRAPPER: 'utds-official-website-popup__wrapper',
  LOGO_SVG: 'utah-logo-svg',

  MAIN_MENU: 'main-menu__wrapper',
  MAIN_MENU__HAMBURGER: 'main-menu__hamburger',
  MAIN_MENU__HAMBURGER_ID: 'utds-main-menu__hamburger',
  MAIN_MENU__HAMBURGER_ICON_ID: 'utds-main-menu__hamburger-icon',
  MAIN_MENU__MENU_TOP: 'main-menu__menu-top',
  MAIN_MENU__NAV: 'main-menu__nav',
  MAIN_MENU__OUTER: 'main-menu__outer',
  MAIN_MENU__REMOVED: 'main-menu-is-removed',
  MAIN_MENU__SEARCH: 'main-menu__search',

  MENU_ITEM: 'menu-item',
  MENU_ITEM__ARROW: 'menu-item__menu-arrow',
  MENU_ITEM__BUTTON_TITLE: 'menu-item__button-title',
  MENU_ITEM__LINK_TITLE: 'menu-item__link-title',
  MENU_ITEM__LINK_TITLE_SPAN: 'menu-item__link-title-span',
  MENU_ITEM__SELECTED: 'menu-item--selected',
  MENU_ITEM__SELECTED_PARENT: 'menu-item--selected_parent',
  MENU_ITEM__TITLE: 'menu-item__title',
  MENU_ITEM__FLY_OUT: 'menu-item--fly_out',
  MENU_ITEM__INLINE: 'menu-item--inline',
  MENU_ITEM__MEGA_MENU: 'menu-item--mega-menu',

  DESKTOP__HIDDEN: 'utds-header-desktop--hidden',
  MOBILE__HIDDEN: 'utds-header-mobile--hidden',
  MOBILE__UTAH_ID: 'utds-header-mobile__utah-id-wrapper',
  MOBILE__VIP_ACTION_ITEMS__LEFT: 'utds-header-mobile__vip-action-items--left',
  MOBILE__VIP_ACTION_ITEMS__RIGHT: 'utds-header-mobile__vip-action-items--right',

  ACTION_ITEM__SELECTED: 'utds-header-mobile-menu__action-item--selected',
  MOBILE_MENU: 'utds-header-mobile-menu',
  MOBILE_MENU__ACTION_BAR: 'utds-header-mobile-menu__action-bar',
  MOBILE_MENU__BACKDROP: 'utds-header-mobile-menu__backdrop',
  MOBILE_MENU__CONTENT: 'utds-header-mobile-menu__content',
  MOBILE_MENU__CONTENT_ITEM: 'utds-header-mobile-menu__content-item',
  MOBILE_MENU__LAST_FOCUSABLE: 'utds-header-mobile-menu__hidden-last-focusable',
  MOBILE_MENU__WRAPPER: 'utds-header-mobile-menu__wrapper',

  MOBILE_MENU_ACTON_BAR__HOME_ID: 'utds-header-mobile-menu_action-bar__home',
  MOBILE_MENU_ACTON_BAR__PROFILE_ID: 'utds-header-mobile-menu_action-bar__profile',
  MOBILE_MENU_ACTION_BAR__ACTION_ITEM_WRAPPER: 'utds-header-mobile-menu__action-item',

  OFFICIAL_BANNER: 'utds-official-website__wrapper',
  OFFICIAL_BUTTON: 'utds-official-website__button',
  OFFICIAL_WRAPPER: 'utds-official-website-popup__wrapper',

  VERTICAL_MENU: 'vertical-menu',
  VERTICAL_MENU__BUTTON_TITLE: 'vertical-menu__button-title',
  VERTICAL_MENU__CHEVRON: 'vertical-menu__chevron',
  VERTICAL_MENU__DIVIDER: 'vertical-menu__divider',
  VERTICAL_MENU__LINK_TEXT: 'vertical-menu__link-text',
  VERTICAL_MENU__LINK_TITLE: 'vertical-menu__link-title',
  VERTICAL_MENU__PLAIN_TITLE: 'vertical-menu__plain-title',
  VERTICAL_MENU__TITLE: 'vertical-menu__title',

  VERTICAL_MENU_WRAPPER__WRAPPER: 'vertical-menu__wrapper',
  VERTICAL_MENU_WRAPPER__WRAPPER_TITLE: 'vertical-menu__wrapper-title',

  POPUP__HIDDEN: 'popup__wrapper--hidden',
  POPUP__VISIBLE: 'popup__wrapper--visible',
  POPUP__WRAPPER: 'popup__wrapper',

  EXTERNAL_LINK: 'utds-icon-after-external-link',
  EXTERNAL_LINK__NEW_TAB: 'utds-new-tab-link-a11y',

  POPUP_ARROW: 'popup__arrow',
  POPUP_CONTENT_WRAPPER: 'popup__content',
  POPUP_WRAPPER: 'popup__wrapper',

  SEARCH__SEARCH_BACKDROP: 'search-backdrop',
  SEARCH__SEARCH_CLOSE_BUTTON: 'search-modal__close-button',
  SEARCH__SEARCH_BUTTON: 'search-modal__button',
  SEARCH__SEARCH_BUTTON_WRAPPER: 'search-modal__button-wrapper',
  SEARCH__SEARCH_INPUT: 'search-modal__input',
  SEARCH__SEARCH_MODAL: 'search-modal',

  SIZE__LARGE: 'large',
  SIZE__MEDIUM: 'medium',

  SKIP_LINK_LINK: 'skip-link__link',
  SKIP_LINK_WRAPPER: 'skip-link__wrapper',

  TITLE: 'utds-title-wrapper',
  TITLE__LOGO: 'utds-title-wrapper__logo',
  TITLE__TITLE: 'utds-title-wrapper__title',

  TOOLTIP: 'utds-tooltip',
  TOOLTIP__ARROW: 'tooltip__arrow',
  TOOLTIP__CONTENT: 'tooltip__content',
  TOOLTIP__WRAPPER: 'tooltip__wrapper',
  TOOLTIP__WRAPPER__HIDDEN: 'tooltip__wrapper--hidden',
  TOOLTIP__WRAPPER__VISIBLE: 'tooltip__wrapper--visible',

  UTAH_ID: 'utds-utah-id-wrapper',
  UTAH_ID__BUTTON: 'utds-utah-id__button',

  NOTIFICATIONS__IFRAME: 'utds-notifications-iframe',
  NOTIFICATIONS__CACHE_KEY: 'utds-notifications-cache',

  NOTIFICATIONS__DRAWER_ID: 'utds-notifications__drawer',
  NOTIFICATIONS__DRAWER_HEADER_BUTTONS: 'utds-notifications-drawer__header-buttons',
  NOTIFICATIONS__DRAWER_MARK_ALL_READ_ID: 'utds-notifications__mark-all-read',
  NOTIFICATIONS__DRAWER_VIEW_ALL_ID: 'utds-notifications__view-all',

  NOTIFICATIONS__DRAWER_CLOSE_BUTTON: 'drawer__close-button',
  NOTIFICATIONS__DRAWER_BACKDROP: 'drawer__backdrop',
  NOTIFICATIONS__DRAWER_INNER: 'drawer__inner',
  NOTIFICATIONS__DRAWER_TITLE: 'drawer__title',
  NOTIFICATIONS__DRAWER_END_FOCUS: 'drawer__end-focus',

  NOTIFICATIONS__LIST: 'utds-notifications__list',
  NOTIFICATIONS__LOAD_MORE: 'load-more-notifications',

  NOTIFY__LIST_ITEM: 'utds-notify-list-item',
  NOTIFY__LIST_ITEM_IS_READ: 'utds-notify-list-item--is-read',
  NOTIFY__LIST_ITEM_STATUS: 'utds-notify-list-item__status',
  NOTIFY__LIST_ITEM_STATUS_IS_READ: 'utds-notify-list-item__status--is-read',
  NOTIFY__LIST_ITEM_ICON: 'utds-notify-list-item__icon',
  NOTIFY__LIST_ITEM_TITLE: 'utds-notify-list-item__title',
  NOTIFY__LIST_ITEM_TIME: 'utds-notify-list-item__time',
  NOTIFY__LIST_ITEM_BRAND: 'utds-notify-list-item__brand',
  NOTIFY__LIST_ITEM_MESSAGE: 'utds-notify-list-item__message',
  NOTIFY__LIST_ITEM_LINK: 'utds-notify-list-item__link',
  NOTIFY__LIST_ITEM_LINK_TEXT: 'utds-notify-list-item__link-text',
  NOTIFY__BUSY_CARD: 'utds-notify-list-item--busy-card',

  NOTIFICATIONS__ACTION_ITEM: 'utds-header-action-item--notifications',
  NOTIFICATIONS__ACTION_ITEM_BADGE: 'utds-badge--notifications',

  SPINNER__ANIMATION: 'spinner__animation',
  SPINNER__VALUE: 'spinner__value',

};
