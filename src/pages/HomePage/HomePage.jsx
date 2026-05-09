import css from './HomePage.module.css';
import { getTrendingMovies } from '../../services/movieApi.js';
import MovieList from '../../components/MovieList/MovieList';
import { useEffect, useState } from 'react';
import PuffLoader from '../../components/PuffLoader/PuffLoader.jsx';

const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const trendingMovies = await getTrendingMovies();
        setMovies(trendingMovies);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTrendingMovies();
  }, []);
  return (
    <main className={css.page}>
      <h1>Trending Today</h1>
      {isLoading && <PuffLoader />}
      {error && <p>{error}</p>}
      {movies.length > 0 && <MovieList movies={movies} />}
    </main>
  );
};

export default HomePage;
