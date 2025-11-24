import useMoviesStore from '../store/useMoviesStore';

function FavoritesSidebar() {
    const getLikedMovies = useMoviesStore(state => state.getLikedMovies);
    const toggleLike = useMoviesStore(state => state.toggleLike);
    const likedMovies = getLikedMovies();

    return (
        <div className="favorites-sidebar">
            <h2>⭐ Mes Favoris ({likedMovies.length})</h2>

            {likedMovies.length === 0 ? (
                <p style={{ color: '#95a5a6' }}>Aucun favori</p>
            ) : (
                likedMovies.map(movie => (
                    <div key={movie.id} className="favorite-item">
                        <img src={movie.poster_path || 'https://via.placeholder.com/40x60?text=No+Image'} alt={movie.title} />
                        <span className="favorite-title">{movie.title}</span>
                        <button
                            onClick={() => toggleLike(movie.id)}
                            style={{
                                marginLeft: 'auto',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '20px'
                            }}
                        >
                            ❌
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

export default FavoritesSidebar;