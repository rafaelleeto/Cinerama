export interface TMDbMovie {
    id: number;
    title: string;
    overview: string;
    poster_path: string | null;
    release_date: string;
    vote_average: number;
    genre_ids: number[];
}

export interface TMDbPopularMoviesResponse {
  page: number;
  results: TMDbMovie[];
  total_pages: number;
  total_results: number;
}