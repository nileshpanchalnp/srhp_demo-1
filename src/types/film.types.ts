/**
 * Core Film Interface
 * This matches the Mongoose model on the backend.
 */
export interface IFilm {    
  id:string;           // MongoDB ObjectId as string
  title: string;
  year: number;
  genre: string[];
  status: 'Released' | 'Upcoming' | 'Post Production' | 'In Production';
  rating: number;
  /** CBFC / MPAA content rating: 'U' | 'UA' | 'A' | 'S' */
  contentRating?: 'U' | 'UA' | 'A' | 'S';
  synopsis: string;
  /** Poster image. Empty string = no artwork yet (a typographic placeholder is drawn instead). */
  posterUrl: string;
  heroPosterUrl?: string;
  platform: string[];
  trailerUrl: string;
  /** 'Film' or 'Web Series' */
  type?: 'Film' | 'Web Series';
  releaseDate?: string;

  /* ── Website-copy fields (from the SRHP content document) ── */
  /** Status headline shown on the site, e.g. "Festival Award Winner", "Now Streaming". */
  statusLabel?: string;
  /** Secondary status line, e.g. "Upcoming Streaming Release". */
  statusNote?: string;
  /** Genre as written in the copy, e.g. "Supernatural Crime Thriller". */
  genreLabel?: string;
  /** Shown instead of `year` when the year is not announced yet. */
  yearLabel?: string;
  /** Credit lines in display order, e.g. { label: 'Starring', value: 'Eric Roberts, ...' }. */
  credits?: { label: string; value: string }[];
  /** External links (official site, etc.). Trailers are played from `trailerUrl`. */
  links?: { label: string; url: string }[];
  /** Hidden films stay in the data file but are not shown on the site. */
  hidden?: boolean;
}

/**
 * Union Type for Film Status
 * Used to restrict tabs and form selections
 */
export type FilmStatus = 'Released' | 'Upcoming' | 'In Production';

/**
 * API Response Interface
 * Useful for handling paginated or wrapped responses from Express
 */
export interface IFilmResponse {
  success: boolean;
  count: number;
  data: IFilm[];
}

/**
 * Form Data Interface
 * Used specifically for the Admin FilmForm state before conversion to FormData
 */
export interface IFilmFormData {
  title: string;
  year: number;
  genre: string;            // Handled as a string in the form for easy typing
  status: FilmStatus;
  rating: number;
  synopsis: string;
  platform: string[];
 heroPosterUrl?: string; 
  trailerUrl?: string;
  poster?: File | null;      // The actual file object for Multer
}

/**
 * News/Press Interface
 * For the magazine-style NewsSection
 */
export interface INewsItem {
  id: number;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
}

/**
 * Award/Milestone Interface
 * For the vertical timeline AwardsSection
 */
export interface IAward {
  year: string;
  title: string;
  event: string;
  work: string;
  icon: string;
}