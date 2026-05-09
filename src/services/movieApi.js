import axios from "axios";

const API_TOKEN = import.meta.env.VITE_TMDB_TOKEN;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

const tmdbApi = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${API_TOKEN}`,
  },
  params: {
    language: "en-US",
  },
});

function checkToken() {
  if (!API_TOKEN) {
    throw new Error("TMDB token was not found. Check your .env file.");
  }
}

export async function getTrendingMovies(timeWindow = "day") {
  checkToken();

  const { data } = await tmdbApi.get(`/trending/movie/${timeWindow}`);
  return data.results;
}

export async function searchMovies(query, page = 1) {
  checkToken();

  const { data } = await tmdbApi.get("/search/movie", {
    params: {
      query,
      page,
    },
  });

  return data;
}

export async function getMovieDetails(movieId) {
  checkToken();

  const { data } = await tmdbApi.get(`/movie/${movieId}`);
  return data;
}

export async function getMovieCredits(movieId) {
  checkToken();

  const { data } = await tmdbApi.get(`/movie/${movieId}/credits`);
  return data.cast;
}

export async function getMovieReviews(movieId, page = 1) {
  checkToken();

  const { data } = await tmdbApi.get(`/movie/${movieId}/reviews`, {
    params: {
      page,
    },
  });

  return data.results;
}

export function getMovieImageUrl(path, size = "w500") {
  if (!path) {
    return null;
  }

  return `${IMAGE_BASE_URL}/${size}${path}`;
}
