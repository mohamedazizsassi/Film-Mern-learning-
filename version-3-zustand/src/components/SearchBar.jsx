import { useState } from 'react';
import useMoviesStore from '../store/useMoviesStore';

function SearchBar() {
    const searchMovies = useMoviesStore(state => state.searchMovies);
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        searchMovies(query);
    };

    return (
        <form className="search-bar" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Rechercher un film..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="search-input"
            />
            <button type="submit" className="search-btn">
                🔍 Rechercher
            </button>
        </form>
    );
}

export default SearchBar;
