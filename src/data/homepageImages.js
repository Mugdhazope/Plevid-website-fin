const base = '/optimized/home';

/** Optimized WebP homepage assets (originals kept under Revised Home Page Images). */
function img(name) {
  return `${base}/${name}`;
}

const leftHeights = ['h-sm', 'h-lg', 'h-md', 'h-sm', 'h-xl', 'h-md'];
const rightHeights = ['h-md', 'h-sm', 'h-lg', 'h-sm', 'h-md', 'h-xl'];

/**
 * Homepage assets — paired left↔right to match Home Page REFERENCES.pdf.
 */
export const homepageImages = {
  hero: {
    columnLeft: [
      img('dji-0869.webp'),
      img('dji-0889.webp'),
      img('mict-4.webp'),
      img('grand-hyatt.webp'),
      img('dsc09404.webp'),
      img('dsc09461.webp'),
    ],
    columnRight: [
      img('dahilas.webp'),
      img('img-9225.webp'),
      img('dji-0851.webp'),
      img('hp13.webp'),
      img('dsc04381.webp'),
      img('dsc09646.webp'),
    ],
  },
  page2: img('amari-raya.webp'),
  page3: {
    residential: img('img-9775.webp'),
    commercial: img('img-8899.webp'),
  },
  page5: {
    collection1: img('panorama.webp'),
    collection2: img('monte-south.webp'),
    collection3: img('img-8872.webp'),
  },
  page9: {
    one: img('hp14.webp'),
    two: img('amari-raya.webp'),
    three: img('grand-hyatt.webp'),
  },
};

export const homepageHeroLeft = homepageImages.hero.columnLeft.map((src, i) => ({
  src,
  h: leftHeights[i],
}));

export const homepageHeroRight = homepageImages.hero.columnRight.map((src, i) => ({
  src,
  h: rightHeights[i],
}));
