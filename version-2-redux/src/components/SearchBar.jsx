import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { searchMovies, setSearchQuery } from '../store/moviesSlice';

function SearchBar() {
    const dispatch = useDispatch();
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(setSearchQuery(query));
        dispatch(searchMovies(query));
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
