import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [location, setLocation] = useState('');

    const handleSearch = () => {
        const queryParams = new URLSearchParams();
        if (search) queryParams.append('search', search);
        if (location) queryParams.append('location', location);
        navigate(`/jobs?${queryParams.toString()}`);
    };
    return (
        <div className="home-container">
            <Navbar />
            
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1>Hire experts or be hired for <span className="highlight">any job, any time.</span></h1>
                    <p>Thousands of small businesses use Hireo to turn their ideas into reality. Connect with the best talent globally.</p>
                    
                    <div className="search-container">
                        <div className="search-box">
                            <div className="input-group">
                                <span className="input-label">Where?</span>
                                <input 
                                    type="text" 
                                    placeholder="Online Job" 
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                />
                            </div>
                            <div className="divider"></div>
                            <div className="input-group">
                                <span className="input-label">What job you want?</span>
                                <input 
                                    type="text" 
                                    placeholder="Job Title or Keywords" 
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                            <button className="search-btn" onClick={handleSearch}>Search</button>
                        </div>
                    </div>

                    <div className="stats-container">
                        <div className="stat-item">
                            <span className="stat-value">1,586</span>
                            <span className="stat-label">Jobs Posted</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">3,543</span>
                            <span className="stat-label">Tasks Posted</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">1,232</span>
                            <span className="stat-label">Freelancers</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Popular Categories */}
            <section className="categories-section">
                <div className="section-header">
                    <h2>Popular Job Categories</h2>
                    <p>Explore most trending and specialized career fields</p>
                </div>
                
                <div className="categories-grid">
                    {[
                        { title: 'Web & Software Dev', count: 612, icon: '💻' },
                        { title: 'Data Science & Analytics', count: 113, icon: '📊' },
                        { title: 'Accounting & Consulting', count: 186, icon: '🏦' },
                        { title: 'Writing & Translations', count: 298, icon: '✍️' },
                        { title: 'Digital Marketing', count: 452, icon: '📢' },
                        { title: 'Education & Training', count: 124, icon: '🎓' },
                    ].map((cat, index) => (
                        <div className="category-card" key={index}>
                            <div className="category-icon">{cat.icon}</div>
                            <div className="category-info">
                                <h3>{cat.title}</h3>
                                <span>{cat.count} Jobs Available</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
};

export default Home;
