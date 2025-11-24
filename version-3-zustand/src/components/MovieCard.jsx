import useMoviesStore from '../store/useMoviesStore';

function MovieCard({ movie }) {
    const likedIds = useMoviesStore(state => state.likedIds);
    const toggleLike = useMoviesStore(state => state.toggleLike);
    const isLiked = likedIds.includes(movie.id);

    return (
        <div className="movie-card">
            <button
                className={`like-btn ${isLiked ? 'liked' : ''}`}
                onClick={() => toggleLike(movie.id)}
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