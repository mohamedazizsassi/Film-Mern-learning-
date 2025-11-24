import { useMovies } from '../context/MoviesContext';

function Header() {
    const { likedIds } = useMovies();

    return (
        <header className="header">
            <h1>🎬 Movies Gallery (Context)</h1>
            <div className="likes-badge">
                ⭐ {likedIds.length} favoris
            </div>
        </header>
    );
}

export default Header;