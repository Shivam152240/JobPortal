import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import FilterSidebar from '../components/FilterSidebar';
import JobCard from '../components/JobCard';
import Loader from '../components/Loader';
import './Jobs.css';
import { useLocation } from 'react-router-dom';

const Jobs = () => {
    const location = useLocation();

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getInitialFilters = () => {
        const params = new URLSearchParams(location.search);
        return {
            search: params.get('search') || '',
            location: params.get('location') || '',
            jobType: params.get('jobType') || '',
            experience: params.get('experience') || '',
            minSalary: params.get('minSalary') || ''
        };
    };

    const [filters, setFilters] = useState(getInitialFilters());

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const queryParams = new URLSearchParams();
            Object.keys(filters).forEach(key => {
                if (filters[key]) queryParams.append(key, filters[key]);
            });

            const response = await fetch(`http://localhost:5000/api/jobs?${queryParams.toString()}`);
            const data = await response.json();

            if (data.success) {
                setJobs(data.jobs);
            } else {
                setError(data.message || 'Failed to fetch jobs');
            }
        } catch (err) {
            setError('Server connection failed');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const delay = setTimeout(fetchJobs, 400);
        return () => clearTimeout(delay);
    }, [filters]);

    return (
        <div className="jobs-page">
            <Navbar />

            {/* Spacer for fixed navbar */}
            <div className="nav-space"></div>

            <div className="jobs-container">

                {/* SEARCH BAR */}
                <div className="jobs-search-bar">
                    <input
                        type="text"
                        placeholder="🔍  Search by job title, company..."
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    />
                    <button onClick={fetchJobs}>Search</button>
                </div>

                {/* TWO COLUMN LAYOUT */}
                <div className="jobs-layout">

                    {/* LEFT: FILTER SIDEBAR */}
                    <aside className="jobs-sidebar">
                        <FilterSidebar filters={filters} setFilters={setFilters} />
                    </aside>

                    {/* RIGHT: JOB RESULTS */}
                    <section className="jobs-results">
                        <div className="jobs-results-header">
                            <h5>
                                {loading ? 'Searching...' : `${jobs.length} Jobs Found`}
                            </h5>
                        </div>

                        {loading ? (
                            <div className="jobs-loader-box">
                                <Loader />
                                <p>Finding the best jobs for you...</p>
                            </div>
                        ) : error ? (
                            <div className="jobs-error">
                                ⚠️ {error}
                            </div>
                        ) : jobs.length === 0 ? (
                            <div className="jobs-empty">
                                <span>🔍</span>
                                <h5>No jobs found</h5>
                                <p>Try changing your search or filters.</p>
                                <button onClick={() => setFilters({ search: '', location: '', jobType: '', experience: '', minSalary: '' })}>
                                    Reset Filters
                                </button>
                            </div>
                        ) : (
                            <div className="jobs-list">
                                {jobs.map(job => (
                                    <JobCard key={job._id} job={job} />
                                ))}
                            </div>
                        )}
                    </section>

                </div>
            </div>
        </div>
    );
};

export default Jobs;