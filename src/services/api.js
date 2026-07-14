const API_BASE = 'https://api.themoviedb.org/3';
const BEARER_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlM2U5NjUzOTA2YmViMWZkYjJlZmMxNWQ4NGZkYjVkMCIsIm5iZiI6MTczNDA5NzAyNS45NjgsInN1YiI6IjY3NWMzODgxNGI1MjgwZmYwYzFjMDJkMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.U5yk5euBreAV-lTz-TDxrJpfqnF0YeufaoMJaGHCx-Q';

const request = async (path) => {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      Authorization: `Bearer ${BEARER_TOKEN}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.status_message || 'Failed to load data from TMDB');
  }

  return response.json();
};

export const fetchPopularMovies = async (page = 1) => {
  return request(`/movie/popular?page=${page}`);
};

export const searchMovies = async (query, page = 1) => {
  return request(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`);
};

export const getMovieDetails = async (movieId) => {
  return request(`/movie/${movieId}`);
};

export const getMovieVideos = async (movieId) => {
  return request(`/movie/${movieId}/videos`);
};
