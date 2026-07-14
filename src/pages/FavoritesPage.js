import MovieList from '../components/MovieList';
import { useFavorites } from '../hooks/useFavorites';
import './PageStyles.css';

const FavoritesPage = () => {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div>
          <span className="eyebrow">Your favorite films</span>
          <h1>Saved for later.</h1>
          <p>Open the list of films you loved and return to them anytime.</p>
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <h2>Favorites</h2>
          <span>{favorites.length} movies saved</span>
        </div>

        {favorites.length === 0 ? (
          <div className="empty-state">No favorites yet. Tap the heart on any movie.</div>
        ) : (
          <MovieList movies={favorites} isFavorite={isFavorite} toggleFavorite={toggleFavorite} />
        )}
      </section>
    </main>
  );
};

export default FavoritesPage;
