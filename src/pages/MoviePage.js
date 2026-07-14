import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieDetails, getMovieVideos } from '../services/api';
import TrailerModal from '../components/TrailerModal';
import Button from '../components/Button';
import { useFavorites } from '../hooks/useFavorites';
import { formatRuntime } from '../helpers/formatRuntime';
import './PageStyles.css';

const MoviePage = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [videoKey, setVideoKey] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showTrailer, setShowTrailer] = useState(false);
  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    const loadMovie = async () => {
      setLoading(true);
      setError('');

      try {
        const detail = await getMovieDetails(id);
        setMovie(detail);

        const videos = await getMovieVideos(id);
        const trailer = videos.results.find(
          (video) => video.type === 'Trailer' && video.site === 'YouTube'
        );
        setVideoKey(trailer?.key || '');
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  if (loading) {
    return <section className="page-shell"><div className="spinner" /></section>;
  }

  if (error) {
    return <section className="page-shell"><div className="error-text">{error}</div></section>;
  }

  if (!movie) {
    return <section className="page-shell"><div className="empty-state">Movie not found.</div></section>;
  }

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <main className="page-shell movie-detail-page">
      <section className="detail-panel">
        <div className="detail-poster">
          <img src={posterUrl} alt={movie.title} />
        </div>
        <div className="detail-content">
          <span className="eyebrow">Movie details</span>
          <h1>{movie.title}</h1>
          <p className="tagline">{movie.tagline}</p>
          <div className="detail-meta">
            <span>Release: {movie.release_date || 'N/A'}</span>
            <span>Rating: {movie.vote_average?.toFixed(1) ?? '—'}</span>
            <span>Runtime: {formatRuntime(movie.runtime)}</span>
          </div>
          <p className="overview">{movie.overview}</p>
          <div className="detail-actions">
            <Button type="button" className="primary" onClick={() => setShowTrailer(true)} disabled={!videoKey}>
              Watch Trailer
            </Button>
            <Button
              type="button"
              className={`secondary ${isFavorite(movie.id) ? 'active-favorite' : ''}`}
              onClick={() => toggleFavorite(movie)}
            >
              {isFavorite(movie.id) ? 'Remove Favorite' : 'Add to Favorites'}
            </Button>
          </div>
        </div>
      </section>

      {showTrailer && videoKey ? (
        <TrailerModal videoKey={videoKey} title={movie.title} onClose={() => setShowTrailer(false)} />
      ) : null}
    </main>
  );
};

export default MoviePage;
