// The gallery's own photos (public/images/gallery), oldest first: [file, width, height]. File names start with the year
// each photo was taken; sm/ holds a small copy of every one for the grid. Picked from the family's shared album.
const FILES: [string, number, number][] = [
  ["2017-01.webp", 788, 1400],
  ["2017-02.webp", 1400, 788],
  ["2017-03.webp", 1400, 788],
  ["2017-04.webp", 1050, 1400],
  ["2017-05.webp", 840, 1400],
  ["2017-06.webp", 1400, 1050],
  ["2017-07.webp", 1400, 1050],
  ["2017-08.webp", 1050, 1400],
  ["2017-09.webp", 576, 960],
  ["2018-01.webp", 1050, 1400],
  ["2018-02.webp", 1050, 1400],
  ["2018-03.webp", 1400, 788],
  ["2018-04.webp", 1400, 840],
  ["2018-05.webp", 788, 1400],
  ["2018-06.webp", 682, 1024],
  ["2018-07.webp", 1024, 682],
  ["2018-08.webp", 1050, 1400],
  ["2018-09.webp", 1400, 788],
  ["2018-10.webp", 1400, 1050],
  ["2019-01.webp", 1400, 1050],
  ["2019-02.webp", 1400, 1050],
  ["2019-03.webp", 1050, 1400],
  ["2020-01.webp", 1400, 681],
  ["2020-02.webp", 1400, 1050],
  ["2020-03.webp", 1400, 1050],
  ["2021-01.webp", 662, 1400],
  ["2022-01.webp", 1400, 1050],
  ["2022-02.webp", 1050, 1400],
  ["2022-03.webp", 1400, 1050],
  ["2023-01.webp", 1050, 1400],
  ["2023-02.webp", 1050, 1400],
  ["2025-01.webp", 1050, 1400],
  ["2025-02.webp", 1400, 1050],
  ["2025-03.webp", 1050, 1400],
  ["2025-04.webp", 1050, 1400],
  ["2025-05.webp", 1050, 1400],
  ["2025-06.webp", 1050, 1400],
  ["2025-07.webp", 788, 1400],
  ["2026-01.webp", 1400, 788],
  ["2026-02.webp", 1400, 788],
];

const DIR = "/images/gallery/";
export type GalleryPhoto = { src: string; thumb: string; year?: string; w?: number; h?: number };

export const GALLERY = FILES.map(([f]) => DIR + f);

/** Small copy, year and size for the site's own photos; a photo added in the dashboard is used as it is. */
export function galleryPhoto(src: string): GalleryPhoto {
  const own = FILES.find(([f]) => DIR + f === src);
  return own ? { src, thumb: `${DIR}sm/${own[0]}`, year: own[0].slice(0, 4), w: own[1], h: own[2] } : { src, thumb: src };
}
