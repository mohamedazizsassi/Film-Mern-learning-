import { useSelector } from 'react-redux';
import { selectLikedIds } from '../store/moviesSlice';

function Header() {
    const likedIds = useSelector(selectLikedIds);

    return (
        <header className="header">
            <h1>🎬 Movies Gallery (Redux)</h1>
            <div className="likes-badge">
                ⭐ {likedIds.length} favoris
            </div>
        </header>
    );
}

export default Header;