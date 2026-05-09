# CineGlow Movie Search

A responsive movie search application built with React and Vite. The app uses the TMDB API to list trending movies, search movies by keyword, and display detailed movie information with cast and reviews.

## Features

- Trending movies on the home page
- Movie search with URL query parameters
- Movie details page with poster, release year, score, overview, and genres
- Nested cast and reviews sections
- Go back navigation that keeps the previous page location
- Responsive layout for mobile, tablet, and desktop screens
- Loading, error, and empty states
- Route-based code splitting with `React.lazy` and `Suspense`
- TMDB token stored through a Vite environment variable

## Tech Stack

- React
- Vite
- React Router
- Axios
- React Icons
- React Spinners
- CSS Modules

## Getting Started

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root and add your TMDB read access token:

```env
VITE_TMDB_TOKEN=your_tmdb_api_read_access_token
```

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

## Project Structure

```txt
src/
  components/
    App/
    MovieCast/
    MovieList/
    MovieReviews/
    Navigation/
    PuffLoader/
  pages/
    HomePage/
    MovieDetailsPage/
    MoviesPage/
    NotFoundPage/
  services/
    movieApi.js
  index.css
  main.jsx
```

Each component and page has its own folder with a JSX file and a CSS module file.

## Environment Variables

The TMDB token is read from:

```txt
VITE_TMDB_TOKEN
```

When deploying to Vercel, add the same variable in the project environment settings. The local `.env` file is ignored by Git.

## API

The app uses the following TMDB endpoints:

- `/trending/movie/day`
- `/search/movie`
- `/movie/{movieId}`
- `/movie/{movieId}/credits`
- `/movie/{movieId}/reviews`

Movie images are built with the TMDB image base URL:

```txt
https://image.tmdb.org/t/p/w500
```
