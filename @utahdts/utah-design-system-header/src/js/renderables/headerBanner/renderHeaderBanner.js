import { renderDOMSingle } from '../../misc/renderDOMSingle';
import HeaderBanner from './html/HeaderBanner.html?raw';
import { notNull } from '../../misc/notNull';
import { domConstants, getCssClassSelector } from '../../enumerations/domConstants';

const BANNERS_READ = 'bannersRead';

const headerBannerPlacement = {
  ABOVE: 'above',
  BELOW: 'below',
};

const iconsBanner = {
  WARNING: 'warning',
  INFO: 'info',
  ALERT: 'alert',
  HELP: 'help',
};

const colorsBanner = {
  RED: {
    name: 'red',
    background: '#AA0200',
    color: '#FFFFFF',
  },
  ORANGE: {
    name: 'orange',
    background: '#FF8C03',
    color: '#1F1F1F',
  },
  YELLOW: {
    name: 'yellow',
    background: '#FFB81D',
    color: '#333333',
  },
  GREEN: {
    name: 'green',
    background: '#007000',
    color: '#FFFFFF',
  },
  BLUE: {
    name: 'blue',
    background: '#093692',
    color: '#F1F1F1',
  },
  NAVY: {
    name: 'navy',
    background: '#071D49',
    color: '#F1F1F1',
  },
  WHITE: {
    name: 'white',
    background: '#FFFFFF',
    color: '#333333',
  },
  BLACK: {
    name: 'black',
    background: '#000000',
    color: '#F1F1F1',
  },
};

/** @typedef {import('src/@types/jsDocTypes.d').HeaderBanner} HeaderBanner */

/**
 * @param {HeaderBanner} banner
 */
export function renderHeaderBanner(banner) {
  // Get localStorage
  const bannersRead = localStorage.getItem(BANNERS_READ) || '{}';
  const bannersInStorage = JSON.parse(bannersRead);

  // Check if a banner with the same id is already present
  if (document.getElementById(banner.id)) { return }

  // If banner was dismissed less than 48h ago we do not display it
  if (Object.keys(bannersInStorage).includes(banner.id)) {
    const timestamp = new Date(bannersInStorage[banner.id]).getTime();
    if (Date.now() - timestamp < (48 * 60 * 60 * 1000)) {
      return;
    }
  }

  // Render banner
  const headerBanner = renderDOMSingle(HeaderBanner);
  headerBanner.id = banner.id;

  const mobileMenu = notNull(
    document.querySelector(getCssClassSelector(domConstants.MOBILE_MENU)),
    'renderHeaderBanner: mobileMenu not found'
  );

  const skipLink = notNull(
    document.querySelector(getCssClassSelector(domConstants.SKIP_LINK_WRAPPER)),
    'renderHeaderBanner: skipLink not found'
  );

  /** @type {HTMLElement} */
  const titleBanner = notNull(
    headerBanner.querySelector(getCssClassSelector(domConstants.HEADER_BANNER_TITLE)),
    'renderHeaderBanner: titleBanner not found'
  );

  /** @type {HTMLElement} */
  const messageBanner = notNull(
    headerBanner.querySelector(getCssClassSelector(domConstants.HEADER_BANNER_MESSAGE)),
    'renderHeaderBanner: messageBanner not found'
  );

  /** @type {HTMLLinkElement} */
  const linkBanner = notNull(
    headerBanner.querySelector(getCssClassSelector(domConstants.HEADER_BANNER_LINK)),
    'renderHeaderBanner: linkBanner not found'
  );

  /** @type {HTMLLinkElement} */
  const iconBanner = notNull(
    headerBanner.querySelector(getCssClassSelector(domConstants.HEADER_BANNER_ICON)),
    'renderHeaderBanner: iconBanner not found'
  );

  /** @type {HTMLButtonElement} */
  const closeButton = notNull(
    headerBanner.querySelector(getCssClassSelector(domConstants.HEADER_BANNER_CLOSE_BUTTON)),
    'renderHeaderBanner: closeButton not found'
  );

  titleBanner.innerText = banner.title || '';
  messageBanner.innerText = banner.message;

  // Generate link
  if (banner.link) {
    linkBanner.innerHTML = `${banner.linkText || 'Learn more'} <span class="button--icon button--icon-right"><span class="utds-icon-before-arrow-right" aria-hidden="true"></span></span>`;
    linkBanner.href = banner.link;
  } else {
    linkBanner.remove();
  }

  // Use icon
  if (banner.icon && Object.values(iconsBanner).includes(banner.icon)) {
    iconBanner.innerHTML = '<div><span class="utds-icon-before-'+banner.icon+'" aria-hidden="true"></span><span' +
      ' class="visually-hidden">'+banner.icon+'</span></div>';
  } else {
    iconBanner.remove();
  }

  // Apply styling
  let color = colorsBanner.WHITE
  if (banner.backgroundColor && Object.values(colorsBanner).map(color => color.name).includes(banner.backgroundColor)) {
    color = Object.values(colorsBanner).find(color => color.name === banner.backgroundColor) || color;
  }
  headerBanner.style.backgroundColor = color.background;
  headerBanner.style.color = color.color;
  closeButton.style.color = color.color;

  // Add close function
  closeButton.onclick = () => {
    headerBanner.remove();
    // Store date in localStorage
    bannersInStorage[banner.id] = Date.now();
    localStorage.setItem(BANNERS_READ, JSON.stringify(bannersInStorage));
  };

  // Check placement
  if (banner.placement === headerBannerPlacement.BELOW) {
    const bottomBanners = document.querySelectorAll('div#utds-header-mobile-menu ~ .utds-header-banner__wrapper');
    // Stop if there are already 3 banners
    if (bottomBanners.length >= 3) { return }
    mobileMenu.after(headerBanner);
  } else {
    const topBanners = document.querySelectorAll('.utds-header-banner__wrapper:has( ~ .utds-official-website__wrapper)');
    // If there is more than one banner above, try again below
    if (topBanners.length) {
      renderHeaderBanner({...banner, placement: headerBannerPlacement.BELOW});
      return;
    }
    skipLink.before(headerBanner);
  }
}
