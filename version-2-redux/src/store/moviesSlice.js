import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const TMDB_BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;
const TMDB_IMAGE_BASE = import.meta.env.VITE_TMDB_IMAGE_BASE_URL;

// Thunk pour charger les films populaires
export const fetchMovies = createAsyncThunk(
    'movies/fetchMovies',
    async () => {
        const response = await fetch(`${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=fr&page=1`);
        const data = await response.json();
        return data.results.map(movie => ({
            ...movie,
            poster_path: movie.poster_path ? `${TMDB_IMAGE_BASE}${movie.poster_path}` : null
        }));
    }
);

// Thunk pour charger les genres
export const fetchGenres = createAsyncThunk(
    'movies/fetchGenres',
    async () => {
        const response = await fetch(`${TMDB_BASE_URL}/genre/movie/list?api_key=${TMDB_API_KEY}&language=fr`);
        const data = await response.json();
        return data.genres;
    }
);

// Thunk pour rechercher des films
export const searchMovies = createAsyncThunk(
    'movies/searchMovies',
    async (query) => {
        if (!query.trim()) {
            return null;
        }
        const response = await fetch(`${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&language=fr&query=${query}`);
        const data = await response.json();
        return data.results.map(movie => ({
            ...movie,
            poster_path: movie.poster_path ? `${TMDB_IMAGE_BASE}${movie.poster_path}` : null
        }));
    }
);

const moviesSlice = createSlice({
    name: 'movies',
    initialState: {
        movies: [],
        allMovies: [],
        genres: [],
        likedIds: [],
        filter: 'all',
        loading: false,
        searchQuery: ''
    },
    reducers: {
        toggleLike: (state, action) => {
            const id = action.payload;
            if (state.likedIds.includes(id)) {
                state.likedIds = state.likedIds.filter(likedId => likedId !== id);
            } else {
                state.likedIds.push(id);
            }
        },
        setFilter: (state, action) => {
            state.filter = action.payload;
        },
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        },
        resetSearch: (state) => {
            state.movies = state.allMovies;
            state.searchQuery = '';
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMovies.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchMovies.fulfilled, (state, action) => {
                state.movies = action.payload;
                state.allMovies = action.payload;
                state.loading = false;
            })
            .addCase(fetchGenres.fulfilled, (state, action) => {
                state.genres = action.payload;
            })
            .addCase(searchMovies.pending, (state) => {
                state.loading = true;
            })
            .addCase(searchMovies.fulfilled, (state, action) => {
                if (action.payload) {
                    state.movies = action.payload;
                } else {
                    state.movies = state.allMovies;
                }
                state.loading = false;
            });
    }
});

export const { toggleLike, setFilter, setSearchQuery, resetSearch } = moviesSlice.actions;

// Selectors
export const selectMovies = (state) => state.movies.movies;
export const selectGenres = (state) => state.movies.genres;
export const selectLikedIds = (state) => state.movies.likedIds;
export const selectFilter = (state) => state.movies.filter;
export const selectLoading = (state) => state.movies.loading;
export const selectSearchQuery = (state) => state.movies.searchQuery;

export const selectLikedMovies = (state) => {
    return state.movies.movies.filter(movie =>
        state.movies.likedIds.includes(movie.id)
    );
};

export const selectFilteredMovies = (state) => {
    const { movies, filter } = state.movies;
    if (filter === 'all') return movies;
    return movies.filter(movie => movie.genre_ids && movie.genre_ids.includes(parseInt(filter)));
};

export default moviesSlice.reducer;
