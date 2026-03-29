import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const user = JSON.parse(localStorage.getItem('user'));

const mockAppliedJobs = [
    { id: 1, title: 'Frontend Developer', company: 'TechNova Pvt Ltd', location: 'Bangalore', date: '2026-03-18', status: 'Under Review' },
    { id: 2, title: 'Full Stack Engineer', company: 'CloudScale Systems', location: 'Remote', date: '2026-03-15', status: 'Shortlisted' },
    { id: 3, title: 'React Developer', company: 'InfoSys Digital', location: 'Hyderabad', date: '2026-03-10', status: 'Rejected' },
    { id: 4, title: 'Backend Engineer', company: 'DataBridge Inc', location: 'Pune', date: '2026-03-05', status: 'Applied' },
];

const mockSavedJobs = [
    { id: 1, title: 'UI/UX Designer', company: 'Creative Labs', location: 'Delhi', salary: '₹8,00,000' },
    { id: 2, title: 'DevOps Engineer', company: 'ScaleNet', location: 'Bangalore', salary: '₹14,00,000' },
    { id: 3, title: 'Data Scientist', company: 'AI Ventures', location: 'Remote', salary: '₹16,00,000' },
];

const statusColor = {
    'Applied': { bg: '#e0f0ff', color: '#1565c0' },
    'Under Review': { bg: '#fff3e0', color: '#e65100' },
    'Shortlisted': { bg: '#e8f5e9', color: '#2e7d32' },
    'Rejected': { bg: '#ffebee', color: '#c62828' },
};

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('applied');

    const stats = [
        { label: 'Jobs Applied', value: mockAppliedJobs.length, icon: '📨', color: '#496580' },
        { label: 'Shortlisted', value: mockAppliedJobs.filter(j => j.status === 'Shortlisted').length, icon: '✅', color: '#21c6ae' },
        { label: 'Under Review', value: mockAppliedJobs.filter(j => j.status === 'Under Review').length, icon: '🔍', color: '#f5a623' },
        { label: 'Saved Jobs', value: mockSavedJobs.length, icon: '🔖', color: '#9b59b6' },
    ];

    return (
        <div className="dashboard-page">
            <Navbar />
            <div className="dashboard-spacer" />

            <div className="dashboard-container">
                {/* Left Sidebar - Profile */}
                <aside className="dashboard-sidebar">
                    <div className="profile-card">
                        <div className="profile-avatar">{user?.name?.charAt(0)}</div>
                        <h2 className="profile-name">{user?.name}</h2>
                        <p className="profile-role">{user?.role}</p>
                        <p className="profile-location">📍 {user?.location}</p>

                        <div className="profile-completion">
                            <div className="completion-header">
                                <span>Profile Completion</span>
                                <span className="completion-percent">{user.profileCompletion}%</span>
                            </div>
                            <div className="completion-bar-bg">
                                <div
                                    className="completion-bar-fill"
                                    style={{ width: `${user.profileCompletion}%` }}
                                />
                            </div>
                        </div>

                        <div className="skills-section">
                            <h4>Skills</h4>
                            <div className="skills-tags">
                                {user?.skills?.map(skill => (
                                    <span key={skill} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>

                        <Link to="/profile" className="btn-edit-profile" style={{ textDecoration: 'none', display: 'block', textAlign: 'center' }}>
                            Edit Profile
                        </Link>
                    </div>

                    {/* Quick Links */}
                    <div className="quick-links-card">
                        <h4>Quick Actions</h4>
                        <Link to="/jobs" className="quick-link">
                            <span>🔍</span> Browse Jobs
                        </Link>
                        <a href="#" className="quick-link">
                            <span>📄</span> Upload Resume
                        </a>
                        <a href="#" className="quick-link">
                            <span>🔔</span> Job Alerts
                        </a>
                        <a href="#" className="quick-link">
                            <span>⚙️</span> Settings
                        </a>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="dashboard-main">
                    {/* Stats Row */}
                    <div className="stats-row">
                        {stats.map(stat => (
                            <div className="stat-card" key={stat.label}>
                                <div className="stat-icon" style={{ background: stat.color + '20' }}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <div className="stat-value" style={{ color: stat.color }}>{stat.value}</div>
                                    <div className="stat-label">{stat.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Tabs */}
                    <div className="dashboard-tabs">
                        <button
                            className={`tab-btn ${activeTab === 'applied' ? 'active' : ''}`}
                            onClick={() => setActiveTab('applied')}
                        >
                            Applied Jobs
                        </button>
                        <button
                            className={`tab-btn ${activeTab === 'saved' ? 'active' : ''}`}
                            onClick={() => setActiveTab('saved')}
                        >
                            Saved Jobs
                        </button>
                        <button
                            className={`tab-btn ${activeTab === 'recommendations' ? 'active' : ''}`}
                            onClick={() => setActiveTab('recommendations')}
                        >
                            Recommended
                        </button>
                    </div>

                    {/* Applied Jobs Tab */}
                    {activeTab === 'applied' && (
                        <div className="jobs-table-wrapper">
                            {mockAppliedJobs.length === 0 ? (
                                <div className="empty-state">
                                    <span>📭</span>
                                    <p>You haven't applied to any jobs yet.</p>
                                    <Link to="/jobs" className="btn-browse">Browse Jobs</Link>
                                </div>
                            ) : (
                                <table className="jobs-table">
                                    <thead>
                                        <tr>
                                            <th>Job Title</th>
                                            <th>Company</th>
                                            <th>Location</th>
                                            <th>Applied On</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {mockAppliedJobs.map(job => (
                                            <tr key={job.id}>
                                                <td className="job-title-cell">{job.title}</td>
                                                <td>{job.company}</td>
                                                <td>{job.location}</td>
                                                <td>{new Date(job.date).toLocaleDateString('en-IN')}</td>
                                                <td>
                                                    <span
                                                        className="status-badge"
                                                        style={{
                                                            background: statusColor[job.status]?.bg,
                                                            color: statusColor[job.status]?.color,
                                                        }}
                                                    >
                                                        {job.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}

                    {/* Saved Jobs Tab */}
                    {activeTab === 'saved' && (
                        <div className="saved-jobs-grid">
                            {mockSavedJobs.map(job => (
                                <div key={job.id} className="saved-job-card">
                                    <div className="saved-job-info">
                                        <h4>{job.title}</h4>
                                        <p className="saved-company">{job.company}</p>
                                        <div className="saved-meta">
                                            <span>📍 {job.location}</span>
                                            <span className="saved-salary">{job.salary}</span>
                                        </div>
                                    </div>
                                    <div className="saved-job-actions">
                                        <Link to="/jobs" className="btn-apply">Apply Now</Link>
                                        <button className="btn-remove">Remove</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Recommended Tab */}
                    {activeTab === 'recommendations' && (
                        <div className="recommendations-section">
                            <div className="recommendation-banner">
                                <span>🤖</span>
                                <div>
                                    <h4>Personalized Recommendations Coming Soon</h4>
                                    <p>Complete your profile to get AI-powered job recommendations tailored to your skills.</p>
                                </div>
                            </div>
                            <div style={{ textAlign: 'center', marginTop: '30px' }}>
                                <Link to="/jobs" className="btn-edit-profile" style={{ display: 'inline-block', textDecoration: 'none' }}>
                                    Browse All Jobs
                                </Link>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
