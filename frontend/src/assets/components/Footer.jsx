import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-container">
            <div className="footer-content">
                <div className="footer-section about">
                    <Link to="/" className="footer-logo">
                        <span className="footer-logo-icon">J</span>
                        <span className="footer-logo-text">Jobify</span>
                    </Link>
                    <p>
                        Empowering careers and businesses globally. 
                        Join thousands of experts and companies in building the future of work.
                    </p>
                    <div className="social-links">
                        <a href="#" className="social-icon">fb</a>
                        <a href="#" className="social-icon">tw</a>
                        <a href="#" className="social-icon">ln</a>
                        <a href="#" className="social-icon">ig</a>
                    </div>
                </div>

                <div className="footer-section links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/find-work">Find Work</Link></li>
                        <li><Link to="/employers">For Employers</Link></li>
                        <li><Link to="/dashboard">Dashboard</Link></li>
                    </ul>
                </div>

                <div className="footer-section categories">
                    <h3>Categories</h3>
                    <ul>
                        <li><a href="#">Web Development</a></li>
                        <li><a href="#">Data Science</a></li>
                        <li><a href="#">Digital Marketing</a></li>
                        <li><a href="#">Design & Creative</a></li>
                    </ul>
                </div>

                <div className="footer-section newsletter">
                    <h3>Stay Updated</h3>
                    <p>Subscribe to our newsletter for the latest job openings.</p>
                    <div className="subscribe-box">
                        <input type="email" placeholder="Enter your email" />
                        <button className="subscribe-btn">Subscribe</button>
                    </div>
                </div>
            </div>
            
            <div className="footer-bottom">
                <p>&copy; 2026 Jobify Job Portal. All Rights Reserved.</p>
                <div className="footer-bottom-links">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
