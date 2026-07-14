import { Link } from 'react-router-dom';
import './MovieCard.css';

const MovieCard = ({ movie, isFavorite, toggleFavorite }) => {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <article className="movie-card">
      <div className="poster-wrap">
        <Link to={`/movie/${movie.id}`} className="movie-link" aria-label={movie.title}>
          <img src={posterUrl} alt={movie.title} />
        </Link>
        <button
          type="button"
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={() => toggleFavorite(movie)}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          ♥
        </button>
      </div>
      <div className="movie-info">
        <div>
          <h3>{movie.title}</h3>
          <p>{movie.release_date || 'No release date'}</p>
        </div>
        <span className="movie-rating">⭐ {movie.vote_average?.toFixed(1) ?? '—'}</span>
      </div>
    </article>
  );
};

export default MovieCard;
