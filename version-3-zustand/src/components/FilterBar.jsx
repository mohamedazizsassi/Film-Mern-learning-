import useMoviesStore from '../store/useMoviesStore';

function FilterBar() {
    const filter = useMoviesStore(state => state.filter);
    const setFilter = useMoviesStore(state => state.setFilter);
    const genres = useMoviesStore(state => state.genres);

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