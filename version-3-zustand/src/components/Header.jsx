import useMoviesStore from '../store/useMoviesStore';

function Header() {
    const likedIds = useMoviesStore(state => state.likedIds);

    return (
        <header className="header">
            <h1>🎬 Movies Gallery (Zustand)</h1>
            <div className="likes-badge">
                ⭐ {likedIds.length} favoris
            </div>
        </header>
    );
}

export default Header;