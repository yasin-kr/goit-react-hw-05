import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PuffLoader from '../PuffLoader/PuffLoader.jsx';
import { getMovieCredits, getMovieImageUrl } from '../../services/movieApi';
import css from './MovieCast.module.css';

const MovieCast = () => {
  const [cast, setCast] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const { movieId } = useParams();

  useEffect(() => {
    const fetchMovieCast = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const movieCast = await getMovieCredits(movieId);
        setCast(movieCast);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovieCast();
  }, [movieId]);

  return (
    <div>
      {isLoading && <PuffLoader />}
      {error && <p>{error}</p>}
      {!isLoading && !error && cast.length === 0 && (
        <p className={css.empty}>
          We don't have cast information for this movie.
        </p>
      )}

      {cast.length > 0 && (
        <ul className={css.list}>
          {cast.map((actor) => (
            <li key={actor.id} className={css.item}>
              {actor.profile_path ? (
                <img
                  src={getMovieImageUrl(actor.profile_path, 'w200')}
                  alt={actor.name}
                  className={css.photo}
                />
              ) : (
                <div className={css.placeholder} aria-hidden="true">
                  {actor.name
                    .split(' ')
                    .map((namePart) => namePart[0])
                    .join('')
                    .slice(0, 2)}
                </div>
              )}
              <p className={css.name}>{actor.name}</p>
              <p className={css.character}>Character: {actor.character}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MovieCast;
