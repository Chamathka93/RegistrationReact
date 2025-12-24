import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-logo">
                    <Link to="/">JobPortal</Link>
                </div>

                <div className="footer-links">
                    <Link to="/jobs" className="footer-link">Browse Jobs</Link>
                    <Link to="/dashboard" className="footer-link">Dashboard</Link>
                    <Link to="/login" className="footer-link">Login</Link>
                    <Link to="/register" className="footer-link">Register</Link>
                </div>

                <div className="footer-social">
                    <a href="#" className="social-link">Facebook</a>
                    <a href="#" className="social-link">Twitter</a>
                    <a href="#" className="social-link">LinkedIn</a>
                </div>

                <div className="footer-copy">
                    &copy; {new Date().getFullYear()} JobPortal. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
