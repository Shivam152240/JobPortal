import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isAuthPage = location.pathname === '/login' || location.pathname === '/register';
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = '/login';
    };

    return (
        <nav className={`navbar-container ${scrolled ? 'scrolled' : ''} ${isAuthPage ? 'auth-navbar' : ''}`}>
            <div className="navbar-content">
                <Link to="/" className="navbar-logo">
                    <span className="logo-icon">J</span>
                    <span className="logo-text">Jobify</span>
                </Link>

                <div className="navbar-links">
                    <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
                    <Link to="/jobs" className={location.pathname === '/jobs' ? 'active' : ''}>Jobs</Link>
                    
                    {token && user?.role === 'jobseeker' && (
                        <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>My Dashboard</Link>
                    )}
                    
                    {token && user?.role === 'employer' && (
                        <Link to="/recruiter-dashboard" className={location.pathname === '/recruiter-dashboard' ? 'active' : ''}>Recruiter Dashboard</Link>
                    )}
                </div>

                <div className="navbar-actions">
                    {token ? (
                        <button className="btn" onClick={handleLogout}>Logout</button>
                    ) : (
                        <>
                            <Link to="/login" className="btn-secondary">Login</Link>
                            <Link to="/register" className="btn-primary">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
