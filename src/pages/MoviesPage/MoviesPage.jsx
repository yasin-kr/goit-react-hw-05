import css from './MoviesPage.module.css';
import MovieList from '../../components/MovieList/MovieList';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CiSearch } from 'react-icons/ci';
import PuffLoader from '../../components/PuffLoader/PuffLoader.jsx';
import { searchMovies } from '../../services/movieApi';

const MoviesPage = () => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const inputRef = useRef(null);

  const query = searchParams.get('query') ?? '';

  const handleSubmit = (evt) => {
    evt.preventDefault();

    const searchValue = inputRef.current.value.trim();

    if (!searchValue) {
      setSearchParams({});
      setMovies([]);
      return;
    }

    setSearchParams({ query: searchValue });
  };

  useEffect(() => {
    if (!query) return;

    const fetchMovies = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const data = await searchMovies(query);
        setMovies(data.results);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMovies();
  }, [query]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [query]);

  return (
    <main className={css.page}>
      <form onSubmit={handleSubmit} className={css.form}>
        <input
          type="text"
          name="query"
          placeholder="Search movies"
          key={query}
          defaultValue={query}
          ref={inputRef}
          className={css.input}
        />
        <button type="submit" className={css.button} aria-label="Search">
          <CiSearch />
        </button>
      </form>
      {isLoading && <PuffLoader />}
      {error && <p>{error}</p>}
      {movies.length > 0 && <MovieList movies={movies} />}
    </main>
  );
};

export default MoviesPage;
