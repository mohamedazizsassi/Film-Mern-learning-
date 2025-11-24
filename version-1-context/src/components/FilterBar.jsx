import { useMovies } from '../context/MoviesContext';

function FilterBar() {
    const { filter, setFilter, genres } = useMovies();

    return (
        <div className="filter-bar">
            <button
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
            >
                Tous
            </button>
            {genres.slice(0, 5).map(genre => (
                <button
                    key={genre.id}
                    className={`filter-btn ${filter === genre.id.toString() ? 'active' : ''}`}
                    onClick={() => setFilter(genre.id.toString())}
                >
                    {genre.name}
                </button>
            ))}
        </div>
    );
}

export default FilterBar;