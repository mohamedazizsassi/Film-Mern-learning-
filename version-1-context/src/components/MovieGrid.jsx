import { useMovies } from '../context/MoviesContext';
import MovieCard from './MovieCard';

function MovieGrid() {
  const { getFilteredMovies, loading } = useMovies();

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  const filteredMovies = getFilteredMovies();

  if (filteredMovies.length === 0) {
    return <div className="loading">Aucun film trouvé</div>;
  }

  return (
    <div className="movie-grid">
      {filteredMovies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieGrid;