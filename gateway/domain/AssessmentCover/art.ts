import coverViolet from './art/covers-svg/cover-violet.svg';
import bannerViolet from './art/banners-svg/header-banner-violet.svg';
import coverIndigo from './art/covers-svg/cover-indigo.svg';
import bannerIndigo from './art/banners-svg/header-banner-indigo.svg';
import coverBlue from './art/covers-svg/cover-blue.svg';
import bannerBlue from './art/banners-svg/header-banner-blue.svg';
import coverTeal from './art/covers-svg/cover-teal.svg';
import bannerTeal from './art/banners-svg/header-banner-teal.svg';
import coverGreen from './art/covers-svg/cover-green.svg';
import bannerGreen from './art/banners-svg/header-banner-green.svg';
import coverYellow from './art/covers-svg/cover-yellow.svg';
import bannerYellow from './art/banners-svg/header-banner-yellow.svg';
import coverOrange from './art/covers-svg/cover-orange.svg';
import bannerOrange from './art/banners-svg/header-banner-orange.svg';
import coverPink from './art/covers-svg/cover-pink.svg';
import bannerPink from './art/banners-svg/header-banner-pink.svg';

export type CoverColor = 'violet' | 'indigo' | 'blue' | 'teal' | 'green' | 'yellow' | 'orange' | 'pink';
export const coverColors: CoverColor[] = ['violet', 'indigo', 'blue', 'teal', 'green', 'yellow', 'orange', 'pink'];

/* The illustration comes from the artwork files, unchanged. */
export const coverArt: Record<CoverColor, string> = { violet: coverViolet, indigo: coverIndigo, blue: coverBlue, teal: coverTeal, green: coverGreen, yellow: coverYellow, orange: coverOrange, pink: coverPink };
export const bannerArt: Record<CoverColor, string> = { violet: bannerViolet, indigo: bannerIndigo, blue: bannerBlue, teal: bannerTeal, green: bannerGreen, yellow: bannerYellow, orange: bannerOrange, pink: bannerPink };
