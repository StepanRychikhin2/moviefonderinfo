import { useEffect, useState } from 'react';
import { fetchPopularMovies } from '../services/api';
import { useFavorites } from '../hooks/useFavorites';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import MovieList from '../components/MovieList';
import SearchBar from '../components/SearchBar';
import './PageStyles.css';

const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { toggleFavorite, isFavorite } = useFavorites();
  const hasMore = page < totalPages;
  const loaderRef = useInfiniteScroll({
    loading,
    hasMore,
    onLoadMore: () => setPage((value) => value + 1),
  });

  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      setError('');

      try {
        const result = await fetchPopularMovies(page);
        setMovies((current) => (page === 1 ? result.results : [...current, ...result.results]));
        setTotalPages(result.total_pages);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, [page]);

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div>
          <span className="eyebrow">Welcome to MovieFonder</span>
          <h1>Discover popular films with cinematic glow.</h1>
          <p>Scroll down to load more movies automatically, or search for your favorites.</p>
        </div>
        <SearchBar />
      </section>

      <section className="section-block">
        <div className="section-header">
          <h2>Popular Movies</h2>
          <span>Page {page} of {totalPages}</span>
        </div>

        {error ? <div className="error-text">{error}</div> : null}
        <MovieList movies={movies} isFavorite={isFavorite} toggleFavorite={toggleFavorite} />

        <div className="loader-area">
          {loading ? <div className="spinner" /> : null}
          {!loading && !hasMore ? <p className="end-text">End of the list.</p> : null}
          <div ref={loaderRef} className="loader-sentinel" />
        </div>
      </section>
    </main>
  );
};

export default HomePage;
