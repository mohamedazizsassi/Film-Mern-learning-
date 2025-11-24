import { create } from 'zustand';

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const TMDB_BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;
const TMDB_IMAGE_BASE = import.meta.env.VITE_TMDB_IMAGE_BASE_URL;

const useMoviesStore = create((set, get) => ({
    movies: [],
    allMovies: [],
    genres: [],
    likedIds: [],
    filter: 'all',
    loading: true,
    searchQuery: '',

    // Charger les genres
    fetchGenres: async () => {
        const response = await fetch(`${TMDB_BASE_URL}/genre/movie/list?api_key=${TMDB_API_KEY}&language=fr`);
        const data = await response.json();
        set({ genres: data.genres });
    },

    // Charger les films populaires
    fetchMovies: async () => {
        set({ loading: true });
        const response = await fetch(`${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=fr&page=1`);
        const data = await response.json();
        const moviesWithImages = data.results.map(movie => ({
            ...movie,
            poster_path: movie.poster_path ? `${TMDB_IMAGE_BASE}${movie.poster_path}` : null
        }));
        set({ movies: moviesWithImages, allMovies: moviesWithImages, loading: false });
    },

    // Rechercher des films
    searchMovies: async (query) => {
        set({ searchQuery: query });
        if (!query.trim()) {
            const { allMovies } = get();
            set({ movies: allMovies });
            return;
        }
        set({ loading: true });
        const response = await fetch(`${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&language=fr&query=${query}`);
        const data = await response.json();
        const moviesWithImages = data.results.map(movie => ({
            ...movie,
            poster_path: movie.poster_path ? `${TMDB_IMAGE_BASE}${movie.poster_path}` : null
        }));
        set({ movies: moviesWithImages, loading: false });
    },

    // Toggle like
    toggleLike: (id) => set((state) => ({
        likedIds: state.likedIds.includes(id)
            ? state.likedIds.filter(likedId => likedId !== id)
            : [...state.likedIds, id]
    })),

    // Changer le filtre
    setFilter: (filter) => set({ filter }),

    // Selectors
    getLikedMovies: () => {
        const { movies, likedIds } = get();
        return movies.filter(movie => likedIds.includes(movie.id));
    },

    getFilteredMovies: () => {
        const { movies, filter } = get();
        if (filter === 'all') return movies;
        return movies.filter(movie => movie.genre_ids && movie.genre_ids.includes(parseInt(filter)));
    }
}));

export default useMoviesStore;
