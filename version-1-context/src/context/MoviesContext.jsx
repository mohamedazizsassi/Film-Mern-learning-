import { createContext, useContext, useState, useEffect } from 'react';

const MoviesContext = createContext();

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const TMDB_BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;
const TMDB_IMAGE_BASE = import.meta.env.VITE_TMDB_IMAGE_BASE_URL;

export const useMovies = () => {
    const context = useContext(MoviesContext);
    if (!context) {
        throw new Error('useMovies must be used within MoviesProvider');
    }
    return context;
};

export const MoviesProvider = ({ children }) => {
    const [movies, setMovies] = useState([]);
    const [allMovies, setAllMovies] = useState([]);
    const [likedIds, setLikedIds] = useState([]);
    const [filter, setFilter] = useState('all');
    const [genres, setGenres] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    // Charger les genres
    useEffect(() => {
        fetch(`${TMDB_BASE_URL}/genre/movie/list?api_key=${TMDB_API_KEY}&language=fr`)
            .then(res => res.json())
            .then(data => setGenres(data.genres));
    }, []);

    // Charger les films populaires
    useEffect(() => {
        setLoading(true);
        fetch(`${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=fr&page=1`)
            .then(res => res.json())
            .then(data => {
                const moviesWithImages = data.results.map(movie => ({
                    ...movie,
                    poster_path: movie.poster_path ? `${TMDB_IMAGE_BASE}${movie.poster_path}` : null
                }));
                setMovies(moviesWithImages);
                setAllMovies(moviesWithImages);
                setLoading(false);
            });
    }, []);

    const toggleLike = (id) => {
        setLikedIds(prev =>
            prev.includes(id)
                ? prev.filter(likedId => likedId !== id)
                : [...prev, id]
        );
    };

    const getLikedMovies = () => {
        return movies.filter(movie => likedIds.includes(movie.id));
    };

    const searchMovies = (query) => {
        setSearchQuery(query);
        if (!query.trim()) {
            setMovies(allMovies);
            return;
        }
        setLoading(true);
        fetch(`${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&language=fr&query=${query}`)
            .then(res => res.json())
            .then(data => {
                const moviesWithImages = data.results.map(movie => ({
                    ...movie,
                    poster_path: movie.poster_path ? `${TMDB_IMAGE_BASE}${movie.poster_path}` : null
                }));
                setMovies(moviesWithImages);
                setLoading(false);
            });
    };

    const getFilteredMovies = () => {
        if (filter === 'all') return movies;
        return movies.filter(movie => movie.genre_ids && movie.genre_ids.includes(parseInt(filter)));
    };

    const value = {
        movies,
        likedIds,
        filter,
        loading,
        genres,
        searchQuery,
        toggleLike,
        setFilter,
        getLikedMovies,
        getFilteredMovies,
        searchMovies
    };

    return (
        <MoviesContext.Provider value={value}>
            {children}
        </MoviesContext.Provider>
    );
};
