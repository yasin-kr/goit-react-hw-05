import { useEffect, useRef, useState } from 'react';
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useParams,
} from 'react-router-dom';
import { RiArrowGoBackFill } from 'react-icons/ri';
import { MdOutlineReviews, MdPeopleAlt } from 'react-icons/md';
import PuffLoader from '../../components/PuffLoader/PuffLoader.jsx';
import css from './MovieDetailsPage.module.css';
import { getMovieDetails, getMovieImageUrl } from '../../services/movieApi';

const MovieDetailsPage = () => {
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const { movieId } = useParams();
  const location = useLocation();
  const backLinkHref = useRef(location.state ?? '/movies');
  const outletRef = useRef(null);
  const releaseYear = movie?.release_date
    ? new Date(movie.release_date).getFullYear()
    : null;

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const movieDetails = await getMovieDetails(movieId);
        setMovie(movieDetails);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMovieDetails();
  }, [movieId]);

  const scrollToDetails = () => {
    setTimeout(() => {
      outletRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 50);
  };

  return (
    <main className={css.page}>
      {/* eslint-disable-next-line react-hooks/refs */}
      <Link to={backLinkHref.current} className={css.backLink}>
        <RiArrowGoBackFill />
        <span>Go back</span>
      </Link>

      {isLoading && <PuffLoader />}
      {error && <p>{error}</p>}

      {movie && (
        <>
          <section className={css.movieInfo}>
            {movie.poster_path && (
              <img
                src={getMovieImageUrl(movie.poster_path)}
                alt={movie.title}
                className={css.poster}
              />
            )}

            <div className={css.description}>
              <h1>
                {movie.title}
                {releaseYear && ` (${releaseYear})`}
              </h1>

              <p className={css.score}>
                User Score: {Math.round(movie.vote_average * 10)}%
              </p>

              <h2>Overview</h2>
              <p>{movie.overview}</p>

              {movie.genres?.length > 0 && (
                <>
                  <h3>Genres</h3>
                  <p>{movie.genres.map((genre) => genre.name).join(' ')}</p>
                </>
              )}
            </div>
          </section>

          <section className={css.additionalInfo}>
            <h2 className={css.additionalTitle}>Additional information</h2>
            <nav>
              <ul className={css.nav}>
                <li>
                  <NavLink
                    to="cast"
                    className={css.link}
                    onClick={scrollToDetails}
                  >
                    <MdPeopleAlt />
                    Cast
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="reviews"
                    className={css.link}
                    onClick={scrollToDetails}
                  >
                    <MdOutlineReviews />
                    Reviews
                  </NavLink>
                </li>
              </ul>
            </nav>
          </section>

          <div ref={outletRef} className={css.outlet}>
            <Outlet />
          </div>
        </>
      )}
    </main>
  );
};

export default MovieDetailsPage;
