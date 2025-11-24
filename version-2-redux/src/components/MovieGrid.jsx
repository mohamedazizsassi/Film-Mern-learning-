import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
    selectFilteredMovies,
    selectLoading,
    fetchMovies,
    fetchGenres
} from '../store/moviesSlice';
import MovieCard from './MovieCard';

function MovieGrid() {
    const movies = useSelector(selectFilteredMovies);
    const loading = useSelector(selectLoading);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchMovies());
        dispatch(fetchGenres());
    }, [dispatch]);

    if (loading) {
        return <div className="loading">Chargement...</div>;
    }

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