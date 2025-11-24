import { useSelector, useDispatch } from 'react-redux';
import { selectLikedIds, toggleLike } from '../store/moviesSlice';

function MovieCard({ movie }) {
    const likedIds = useSelector(selectLikedIds);
    const dispatch = useDispatch();
    const isLiked = likedIds.includes(movie.id);

    return (
        <div className="movie-card">
            <button
                className={`like-btn ${isLiked ? 'liked' : ''}`}
                onClick={() => dispatch(toggleLike(movie.id))}
            >
                {isLiked ? '⭐' : '☆'}
            </button>

            <img
                src={movie.poster_path || 'https://via.placeholder.com/500x750?text=No+Image'}
                alt={movie.title}
            />

            <div className="movie-info">
                <div className="movie-title">{movie.title}</div>
                <div className="movie-rating">
                    ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'} / 10
                </div>
                <div className="movie-year">
                    {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
                </div>
            </div>
        </div>
    );
}

export default MovieCard;