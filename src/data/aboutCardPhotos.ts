import { aboutPhoto } from './aboutPhotographs';
import { trustMedia, type TrustMedia } from './trustMedia';

type AboutCardPhoto = Pick<TrustMedia, 'src' | 'srcset' | 'width' | 'height' | 'alt'>;

const reception = aboutPhoto('reception');
const exhibition = trustMedia('mexico-original');

export const aboutCardPhotos: Record<string, AboutCardPhoto> = {
  '/about/company-profile/': {
    ...reception,
    srcset: `/images/company/keeyak-reception-welcome-480.webp 480w, ${reception.src} ${reception.width}w`,
  },
  '/about/news/': {
    ...exhibition,
    srcset: `/images/company/about-selected/mexico-exhibition-01-480.webp 480w, ${exhibition.src} ${exhibition.width}w`,
  },
};
