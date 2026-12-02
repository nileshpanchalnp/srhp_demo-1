// data/filmsData.ts
//
// Static film slate for srhpfilms.com. Edit this file directly to add, remove,
// reorder or update a film. The ORDER of FILMS is the order shown on the site
// (Hero reel, Films section, Films archive), taken from the SRHP content document.

import { IFilm } from '../types/film.types';

import sundownTownPoster from '../img/films/suntown.jpeg';
import sundownTownHero from '../img/films/sundown_hero.png';

import holyFatherPoster from '../img/films/holy-father-poster.jpeg';
import holyFatherHero from '../img/films/holy-father-hero.png';

import twoZeroOneFourPoster from '../img/films/two-zero-one-four-poster.jpeg';
import twoZeroOneFourHero from '../img/films/two-zero-one-four-hero.png';

import holyGhostPoster from '../img/films/holy-ghost-poster.jpg';
import holyGhostHero from '../img/films/holy-ghost-hero.png';

import murshidPoster from '../img/films/murshid-poster.webp';
import murshidHero from '../img/films/murshid-hero.png';

import sevenZeroSixPoster from '../img/films/706-poster.webp';
import sevenZeroSixHero from '../img/films/706-hero.png';

import aazamPoster from '../img/films/aazam-poster.png';
import aazamHero from '../img/films/aazam-hero.png';

/**
 * GRACE artwork: no poster was supplied yet. Drop the files into src/img/films/
 * named  grace-poster.(jpg|jpeg|png|webp)  and  grace-hero.(jpg|jpeg|png|webp)
 * and they are picked up automatically. Until then a typographic placeholder is shown.
 */
const graceImages = import.meta.glob('../img/films/grace-*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;
const graceImage = (kind: 'poster' | 'hero'): string =>
  Object.entries(graceImages).find(([path]) => path.includes(`grace-${kind}.`))?.[1] ?? '';

const SP_RP = 'Sandip Patel & Rita Patel';
const ST = 'Shravan Tiwari';

export const FILMS: IFilm[] = [
  {
    id: '8',
    title: 'Grace',
    year: 2026,
    yearLabel: 'TBA',
    genre: ['Supernatural', 'Thriller'],
    genreLabel: 'Supernatural Thriller',
    status: 'Upcoming',
    statusLabel: 'Production Complete',
    statusNote: 'Upcoming',
    rating: 0,
    synopsis:
      'An intimate supernatural thriller bringing together a family and a priest whose beliefs are put to the test, exploring human emotion, family tension, and spiritual uncertainty.',
    posterUrl: graceImage('poster'),
    heroPosterUrl: graceImage('hero') || undefined,
    platform: [],
    trailerUrl: '',
    type: 'Film',
    credits: [
      { label: 'Written & Directed by', value: ST },
      { label: 'Produced by', value: SP_RP },
    ],
  },
  {
    id: '1',
    title: 'Sundown Town',
    year: 2027,
    genre: ['Thriller'],
    genreLabel: 'Thriller',
    status: 'Upcoming',
    statusLabel: 'Upcoming Feature',
    rating: 0,
    synopsis:
      'Shot in the United States and showcased at Cannes 2026, this upcoming thriller is slated for release in 2027.',
    posterUrl: sundownTownPoster,
    heroPosterUrl: sundownTownHero,
    platform: [],
    trailerUrl: '',
    type: 'Film',
    credits: [
      { label: 'Directed by', value: ST },
      { label: 'Produced by', value: SP_RP },
      { label: 'Featuring', value: 'Michael Paré' },
    ],
  },
  {
    id: '2',
    title: 'Holy Father',
    year: 2026,
    genre: ['Supernatural', 'Crime', 'Thriller'],
    genreLabel: 'Supernatural Crime Thriller',
    status: 'Upcoming',
    statusLabel: 'Festival Award Winner',
    statusNote: 'Upcoming Streaming Release',
    rating: 0,
    contentRating: 'A',
    synopsis:
      'Battle-tested exorcist Father Isaac Wales investigates a string of disturbing, violent crimes where spiritual evil and criminal mystery collide. Winner of Best Director at the Toronto Alternative Film Festival.',
    posterUrl: holyFatherPoster,
    heroPosterUrl: holyFatherHero,
    platform: [],
    trailerUrl: 'https://www.youtube.com/watch?v=qZQBUop20QA',
    type: 'Film',
    credits: [
      { label: 'Written & Directed by', value: ST },
      { label: 'Produced by', value: SP_RP },
      { label: 'Starring', value: 'Eric Roberts, Mary Lirette, Robert Gunton' },
    ],
    links: [{ label: 'Official Site', url: 'https://holyfathermovie.com/' }],
  },
  {
    id: '4',
    title: 'Holy Ghost',
    year: 2025,
    genre: ['Supernatural', 'Horror', 'Mystery'],
    genreLabel: 'Supernatural Horror-Mystery',
    status: 'Released',
    statusLabel: 'Now Streaming',
    rating: 3.3,
    contentRating: 'A',
    synopsis:
      "Set in a quiet US town, a young girl rescued from a kidnapper's remote farm insists she was saved by a police officer who died a year earlier, pulling Detective Madison Wells into a dark mystery that blurs real-world crime and the supernatural.",
    posterUrl: holyGhostPoster,
    heroPosterUrl: holyGhostHero,
    platform: ['Prime Video'],
    trailerUrl: 'https://www.youtube.com/watch?v=7Fv7jBCgGXU',
    type: 'Film',
    credits: [
      { label: 'Written & Directed by', value: ST },
      { label: 'Produced by', value: 'Sandip Patel' },
      { label: 'Starring', value: 'Jenn Osborne, Cleve Langdale, Maya Adler' },
    ],
  },
  {
    id: '5',
    title: 'Murshid',
    year: 2024,
    genre: ['Crime', 'Thriller'],
    status: 'Released',
    statusLabel: 'Released',
    rating: 7.3,
    contentRating: 'A',
    synopsis:
      'Murshid is a Hindi crime thriller web series released on ZEE5 as an original series, following an informer caught between two worlds who must choose loyalty over survival.',
    posterUrl: murshidPoster,
    heroPosterUrl: murshidHero,
    platform: ['ZEE5'],
    trailerUrl: 'https://www.youtube.com/watch?v=Gc44u7ePbfg',
    type: 'Web Series',
  },
  {
    id: '3',
    title: 'Two Zero One Four',
    year: 2024,
    genre: ['Action', 'Thriller'],
    status: 'Upcoming',
    statusLabel: 'Coming Soon',
    rating: 0,
    contentRating: 'UA',
    synopsis:
      'Captain Khanna is a former army officer who has worked extensively in counter-intelligence. Forced out of retirement by a threat no one else believes, he races against time to expose a conspiracy buried deep within the establishment.',
    posterUrl: twoZeroOneFourPoster,
    heroPosterUrl: twoZeroOneFourHero,
    platform: [],
    trailerUrl: '',
    type: 'Film',
  },
  {
    id: '6',
    title: '706',
    year: 2019,
    genre: ['Thriller'],
    status: 'Released',
    statusLabel: 'Released',
    rating: 7.1,
    contentRating: 'A',
    synopsis:
      'A feature length film featuring Divya Dutta and Atul Kulkarni in lead roles. This supernatural crime thriller was shot entirely on location in Mumbai, Ahmedabad, and Benaras. The film was acquired by Netflix, later by Ultra Media, and is currently available on Ultra\u2019s YouTube channel. Initially, it was distributed across theaters in India by Panorama.',
    posterUrl: sevenZeroSixPoster,
    heroPosterUrl: sevenZeroSixHero,
    platform: ['Prime Video', 'Netflix'],
    trailerUrl: 'https://www.youtube.com/watch?v=Iz7cNvFY3w0&t=10s&pp=ygURNzA2IG1vdmllIHRyYWlsZXI%3D',
    type: 'Film',
  },
  {
    // Not part of the new website copy, so it is hidden. Remove `hidden: true` to show it again.
    id: '7',
    title: 'Aazam',
    year: 2023,
    genre: ['Drama', 'Suspense'],
    status: 'Released',
    statusLabel: 'Released',
    hidden: true,
    rating: 6.1,
    contentRating: 'UA',
    synopsis:
      'Starring Jimmy Shergill in the lead role, this crime thriller focuses on the succession battles within Mumbai underworld.',
    posterUrl: aazamPoster,
    heroPosterUrl: aazamHero,
    platform: ['Prime Video'],
    trailerUrl: 'https://www.youtube.com/watch?v=2Xr-0ZAFYNk',
    type: 'Film',
  },
];

const VISIBLE_FILMS = FILMS.filter((f) => !f.hidden);

/**
 * Drop-in replacement for the old `getFilms()` API call.
 * Returns the visible films in the order they appear in FILMS.
 */
export const getFilms = (): Promise<{ data: { success: boolean; count: number; data: IFilm[] } }> =>
  Promise.resolve({ data: { success: true, count: VISIBLE_FILMS.length, data: VISIBLE_FILMS } });

/** Drop-in replacement for the old `getFilm(id)` API call. */
export const getFilm = (id: string | number): Promise<{ data: { success: boolean; data?: IFilm } }> => {
  const film = VISIBLE_FILMS.find((f) => f.id === String(id));
  return Promise.resolve(
    film ? { data: { success: true, data: film } } : { data: { success: false } }
  );
};
