import { Link } from "react-router-dom";

function Header({ darkMode, setDarkMode }) {
    return (
        <header className="header">
            <Link to="/" className="logo">
                ⚛ ReactLearn
            </Link>

            <button
                className="theme-btn"
                onClick={() => setDarkMode(!darkMode)}
            >
                {darkMode ? "🌙 Dark" : "☀ Light" }
            </button>
        </header>
    );
}

export default Header;