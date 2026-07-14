import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { searchMovies } from '../services/api';
import { useFavorites } from '../hooks/useFavorites';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import MovieList from '../components/MovieList';
import SearchBar from '../components/SearchBar';
import './PageStyles.css';

const useQuery = () => {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
};

const SearchPage = () => {
  const queryParams = useQuery();
  const searchTerm = queryParams.get('q')?.trim() || '';
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { toggleFavorite, isFavorite } = useFavorites();

  const hasMore = searchTerm && page < totalPages;
  const loaderRef = useInfiniteScroll({
    loading,
    hasMore,
    onLoadMore: () => setPage((value) => value + 1),
  });

  useEffect(() => {
    if (!searchTerm) {
      setMovies([]);
      setPage(1);
      setTotalPages(1);
      setError('');
      return;
    }

    const loadSearch = async () => {
      setLoading(true);
      setError('');

      try {
        const result = await searchMovies(searchTerm, page);
        setMovies((current) => (page === 1 ? result.results : [...current, ...result.results]));
        setTotalPages(result.total_pages);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadSearch();
  }, [searchTerm, page]);

  useEffect(() => {
    setMovies([]);
    setPage(1);
    setTotalPages(1);
  }, [searchTerm]);

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div>
          <span className="eyebrow">Search the TMDB catalog</span>
          <h1>Find movies, actors, and trailers.</h1>
          <p>Type a film title and results will load automatically with infinite scrolling.</p>
        </div>
        <SearchBar initialValue={searchTerm} />
      </section>

      <section className="section-block">
        <div className="section-header">
          <h2>Search results</h2>
          <span>{searchTerm ? `for “${searchTerm}”` : 'Enter a movie name'}</span>
        </div>
        {error ? <div className="error-text">{error}</div> : null}
        {!searchTerm ? (
          <div className="empty-state">Start by searching for a movie above.</div>
        ) : (
          <>
            <MovieList movies={movies} isFavorite={isFavorite} toggleFavorite={toggleFavorite} />
            <div className="loader-area">
              {loading ? <div className="spinner" /> : null}
              {!loading && !hasMore && movies.length > 0 ? <p className="end-text">No more results.</p> : null}
              <div ref={loaderRef} className="loader-sentinel" />
            </div>
          </>
        )}
      </section>
    </main>
  );
};

export default SearchPage;
