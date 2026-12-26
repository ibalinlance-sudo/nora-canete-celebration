// The gallery's own photos, in the order they pass by: [number, caption]. Made from public/images/images/images (<n>).jpg:
// public/images/gallery/sm/<nn>.webp is the square print in the marquee; tapping it opens the same photo uncropped (gallery/<nn>.webp).
// The dashboard and the Google Sheet list the photos by their sm/ path.
const PHOTOS: [number, string][] = [
  [2, "A Feast to Share"], [14, "By the Merlion"],
  [6, "In Full Bloom"], [12, "A Feathered Friend"],
  [1, "By the Sea"], [8, "Cake & Company"],
  [19, "A Big Hello"], [15, "A Storybook Day"],
  [5, "A Table of Plenty"], [18, "Cozy in Red"],
  [20, "Among the Flowers"], [9, "A Furry Friend"],
  [7, "Peekaboo"], [10, "Good Food"],
  [13, "Garden Smiles"], [3, "A Quiet Moment"],
  [16, "Birthday Joy"], [11, "Dinner Smiles"],
  [21, "Time for Coffee"], [17, "Leafy Green"],
  [4, "So Many Memories"],
];

const DIR = "/images/gallery/";
const file = (n: number) => `${String(n).padStart(2, "0")}.webp`;
export type GalleryPhoto = { src: string; thumb: string; caption?: string };

export const GALLERY = PHOTOS.map(([n]) => `${DIR}sm/${file(n)}`);

/** Square print and caption for the site's own photos; a photo added in the dashboard is used as it is. */
export function galleryPhoto(src: string): GalleryPhoto {
  const own = PHOTOS.find(([n]) => `${DIR}sm/${file(n)}` === src);
  return own ? { src: DIR + file(own[0]), thumb: src, caption: own[1] } : { src, thumb: src };
}
