import { useEffect, useState } from 'react';
import css from './MovieReviews.module.css';
import { useParams } from 'react-router-dom';
import { FaUserPen } from 'react-icons/fa6';
import PuffLoader from '../PuffLoader/PuffLoader.jsx';
import { getMovieReviews } from '../../services/movieApi';

const MovieReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const { movieId } = useParams();

  useEffect(() => {
    const fetchMovieReviews = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const movieReviews = await getMovieReviews(movieId);
        setReviews(movieReviews);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovieReviews();
  }, [movieId]);

  return (
    <div>
      {isLoading && <PuffLoader />}
      {error && <p>{error}</p>}
      {!isLoading && !error && reviews.length === 0 && (
        <p className={css.empty}>We don't have any reviews for this movie.</p>
      )}

      {reviews.length > 0 && (
        <ul className={css.list}>
          {reviews.map((review) => (
            <li key={review.id} className={css.item}>
              <h3 className={css.author}>
                <FaUserPen />
                <span>{review.author}</span>
              </h3>
              <p>{review.content}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MovieReviews;
