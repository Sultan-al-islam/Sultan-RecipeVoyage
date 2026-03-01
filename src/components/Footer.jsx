import { Heart } from 'lucide-react';

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container footer-content">
                <p>
                    &copy; {currentYear} Sultan RecipeVoyage. All rights reserved.
                </p>
                <p className="developer-info">
                    Developed with <Heart size={16} fill="var(--accent-color)" color="var(--accent-color)" className="heart-icon" /> by <span>sultan al islam</span>
                </p>
            </div>
        </footer>
    );
}

export default Footer;
