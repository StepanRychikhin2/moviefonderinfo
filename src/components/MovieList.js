import MovieCard from './MovieCard';
import './MovieList.css';

const MovieList = ({ movies, isFavorite, toggleFavorite }) => {
  if (!movies.length) {
    return <div className="empty-state">No movies found yet.</div>;
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isFavorite={isFavorite(movie.id)}
          toggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  );
};

export default MovieList;
