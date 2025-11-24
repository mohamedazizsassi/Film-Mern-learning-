import { useEffect } from 'react';
import useMoviesStore from '../store/useMoviesStore';
import MovieCard from './MovieCard';

function MovieGrid() {
    const getFilteredMovies = useMoviesStore(state => state.getFilteredMovies);
    const loading = useMoviesStore(state => state.loading);
    const fetchMovies = useMoviesStore(state => state.fetchMovies);
    const fetchGenres = useMoviesStore(state => state.fetchGenres);

    useEffect(() => {
        fetchMovies();
        fetchGenres();
    }, [fetchMovies, fetchGenres]);

    if (loading) {
        return <div className="loading">Chargement...</div>;
    }

    const movies = getFilteredMovies();

    if (movies.length === 0) {
        return <div className="loading">Aucun film trouvé</div>;
    }

    return (
        <div className="movie-grid">
            {movies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    );
}

export default MovieGrid;