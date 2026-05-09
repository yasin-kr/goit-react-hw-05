import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import css from './NotFoundPage.module.css';

const NotFoundPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timerId = setTimeout(() => {
      navigate('/', { replace: true });
    }, 2500);

    return () => {
      clearTimeout(timerId);
    };
  }, [navigate]);

  return (
    <main className={css.page}>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" replace>
        Go to home page
      </Link>
    </main>
  );
};

export default NotFoundPage;
