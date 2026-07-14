import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';
import './SearchBar.css';

const debounce = (fn, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

const SearchBar = ({ initialValue = '' }) => {
  const [query, setQuery] = useState(initialValue);
  const [isMounted, setIsMounted] = useState(false);
  const navigate = useNavigate();

  const debouncedNavigate = useMemo(
    () =>
      debounce((searchQuery) => {
        if (searchQuery.trim().length > 0) {
          navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
        }
      }, 400),
    [navigate]
  );

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  useEffect(() => {
    if (!isMounted) {
      setIsMounted(true);
      return;
    }

    if (query.trim().length === 0) return;
    debouncedNavigate(query);
  }, [query, debouncedNavigate, isMounted]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (query.trim().length === 0) return;
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const handleClear = () => {
    setQuery('');
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-field">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search movies..."
          aria-label="Search movies"
        />
        {query && (
          <button
            type="button"
            className="clear-btn"
            aria-label="Clear search"
            onClick={handleClear}
          >
            <span className="clear-icon">×</span>
          </button>
        )}
      </div>
      <Button type="submit">Search</Button>
    </form>
  );
};

export default SearchBar;
