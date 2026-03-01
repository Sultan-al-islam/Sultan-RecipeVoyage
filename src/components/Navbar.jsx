import { Link, useLocation } from 'react-router-dom';
import { ChefHat, Heart } from 'lucide-react';

function Navbar() {
    const location = useLocation();

    return (
        <nav className="navbar">
            <div className="container">
                <Link to="/" className="navbar-brand">
                    <ChefHat size={32} />
                    <span>Sultan RecipeVoyage</span>
                </Link>
                <div className="navbar-links">
                    <Link
                        to="/"
                        className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                    >
                        Home
                    </Link>
                    <Link
                        to="/favorites"
                        className={`nav-link ${location.pathname === '/favorites' ? 'active' : ''}`}
                    >
                        <Heart size={20} fill={location.pathname === '/favorites' ? "currentColor" : "none"} />
                        Favorites
                    </Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
