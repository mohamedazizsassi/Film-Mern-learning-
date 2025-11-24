import { useSelector, useDispatch } from 'react-redux';
import { selectFilter, selectGenres, setFilter } from '../store/moviesSlice';

function FilterBar() {
    const filter = useSelector(selectFilter);
    const genres = useSelector(selectGenres);
    const dispatch = useDispatch();

    return (
        <div className="filter-bar">
            <button
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => dispatch(setFilter('all'))}
            >
                Tous
            </button>
            {genres.slice(0, 5).map(genre => (
                <button
                    key={genre.id}
                    className={`filter-btn ${filter === genre.id.toString() ? 'active' : ''}`}
                    onClick={() => dispatch(setFilter(genre.id.toString()))}
                >
                    {genre.name}
                </button>
            ))}
        </div>
    );
}

export default FilterBar;