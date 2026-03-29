import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import axios from 'axios';
import './RecruiterDashboard.css';

const RecruiterDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [jobs, setJobs] = useState([]);
    const [applicants, setApplicants] = useState([]);
    const [selectedJob, setSelectedJob] = useState(null);
    const [loading, setLoading] = useState(false);
    const [stats, setStats] = useState({ totalJobs: 0, totalApplicants: 0 });

    const [newJob, setNewJob] = useState({
        title: '',
        company: '',
        location: '',
        salary: '',
        jobType: 'Full-time',
        experience: 'Fresher',
        description: ''
    });

    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };

    useEffect(() => {
        fetchMyJobs();
    }, []);

    const fetchMyJobs = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://localhost:5000/api/jobs/my-jobs', config);
            setJobs(res.data.jobs);
            setStats(prev => ({ ...prev, totalJobs: res.data.count }));
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handlePostJob = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/jobs', newJob, config);
            alert('Job posted successfully!');
            setNewJob({
                title: '',
                company: '',
                location: '',
                salary: '',
                jobType: 'Full-time',
                experience: 'Fresher',
                description: ''
            });
            fetchMyJobs();
            setActiveTab('manage');
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to post job');
        }
    };

    const handleDeleteJob = async (id) => {
        if (window.confirm('Are you sure you want to delete this job?')) {
            try {
                await axios.delete(`http://localhost:5000/api/jobs/${id}`, config);
                fetchMyJobs();
            } catch (err) {
                alert('Delete failed');
            }
        }
    };

    const viewApplicants = async (job) => {
        setSelectedJob(job);
        try {
            const res = await axios.get(`http://localhost:5000/api/applications/job/${job._id}`, config);
            setApplicants(res.data.applicants);
            setActiveTab('applicants');
        } catch (err) {
            alert('Failed to fetch applicants');
        }
    };

    const updateStatus = async (appId, status) => {
        try {
            await axios.put(`http://localhost:5000/api/applications/${appId}`, { status }, config);
            // Refresh applicants
            viewApplicants(selectedJob);
        } catch (err) {
            alert('Update failed');
        }
    };

    return (
        <div className="recruiter-dashboard">
            <Navbar />
            <div className="dashboard-spacer"></div>

            <div className="dashboard-container">
                {/* Sidebar */}
                <aside className="dashboard-nav">
                    <div className="user-info">
                        <div className="user-avatar">{user?.name?.charAt(0)}</div>
                        <h3>{user?.name}</h3>
                        <p>Recruiter</p>
                    </div>
                    <nav>
                        <button className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>
                            <span>📊</span> Overview
                        </button>
                        <button className={activeTab === 'manage' || activeTab === 'applicants' ? 'active' : ''} onClick={() => setActiveTab('manage')}>
                            <span>💼</span> Manage Jobs
                        </button>
                        <button className={activeTab === 'post' ? 'active' : ''} onClick={() => setActiveTab('post')}>
                            <span>➕</span> Post New Job
                        </button>
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="dashboard-content">
                    {activeTab === 'overview' && (
                        <div className="overview-section">
                            <h2 className="section-title">Dashboard Overview</h2>
                            <div className="stats-grid">
                                <div className="stat-card blue">
                                    <div className="stat-val">{stats.totalJobs}</div>
                                    <div className="stat-label">Jobs Posted</div>
                                </div>
                                <div className="stat-card green">
                                    <div className="stat-val">--</div>
                                    <div className="stat-label">Active Applicants</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'post' && (
                        <div className="post-job-section">
                            <h2 className="section-title">Post a New Job</h2>
                            <form className="job-form" onSubmit={handlePostJob}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Job Title</label>
                                        <input type="text" placeholder="e.g. Senior React Developer" required value={newJob.title} onChange={e => setNewJob({...newJob, title: e.target.value})} />
                                    </div>
                                    <div className="form-group">
                                        <label>Company Name</label>
                                        <input type="text" placeholder="Your Company" required value={newJob.company} onChange={e => setNewJob({...newJob, company: e.target.value})} />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Location</label>
                                        <input type="text" placeholder="e.g. Bangalore or Remote" required value={newJob.location} onChange={e => setNewJob({...newJob, location: e.target.value})} />
                                    </div>
                                    <div className="form-group">
                                        <label>Salary (Per Annum)</label>
                                        <input type="number" placeholder="e.g. 1200000" required value={newJob.salary} onChange={e => setNewJob({...newJob, salary: e.target.value})} />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Job Type</label>
                                        <select value={newJob.jobType} onChange={e => setNewJob({...newJob, jobType: e.target.value})}>
                                            <option>Full-time</option>
                                            <option>Part-time</option>
                                            <option>Internship</option>
                                            <option>Freelance</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Experience</label>
                                        <select value={newJob.experience} onChange={e => setNewJob({...newJob, experience: e.target.value})}>
                                            <option>Fresher</option>
                                            <option>1-2 years</option>
                                            <option>3-5 years</option>
                                            <option>5+ years</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Job Description</label>
                                    <textarea rows="5" required value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})}></textarea>
                                </div>
                                <button type="submit" className="submit-btn">Post Job Now</button>
                            </form>
                        </div>
                    )}

                    {activeTab === 'manage' && (
                        <div className="manage-jobs-section">
                            <h2 className="section-title">Manage Your Jobs</h2>
                            <div className="table-responsive">
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>Job Title</th>
                                            <th>Location</th>
                                            <th>Type</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {jobs.map(job => (
                                            <tr key={job._id}>
                                                <td className="job-name">{job.title}</td>
                                                <td>{job.location}</td>
                                                <td>{job.jobType}</td>
                                                <td className="actions">
                                                    <button className="btn-view" onClick={() => viewApplicants(job)}>Applicants</button>
                                                    <button className="btn-delete" onClick={() => handleDeleteJob(job._id)}>Delete</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'applicants' && (
                        <div className="applicants-section">
                            <div className="header-with-back">
                                <button className="back-btn" onClick={() => setActiveTab('manage')}>← Back</button>
                                <h2 className="section-title">Applicants for "{selectedJob?.title}"</h2>
                            </div>
                            
                            <div className="table-responsive">
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Resume</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {applicants.length === 0 ? (
                                            <tr><td colSpan="5" className="text-center">No applicants yet.</td></tr>
                                        ) : (
                                            applicants.map(app => (
                                                <tr key={app._id}>
                                                    <td>{app.applicant.name}</td>
                                                    <td>{app.applicant.email}</td>
                                                    <td><a href={app.resume} target="_blank" rel="noreferrer">View Link</a></td>
                                                    <td><span className={`status-badge ${app.status.toLowerCase()}`}>{app.status}</span></td>
                                                    <td className="actions">
                                                        <select 
                                                            className="status-select"
                                                            value={app.status} 
                                                            onChange={(e) => updateStatus(app._id, e.target.value)}
                                                        >
                                                            <option value="Pending">Pending</option>
                                                            <option value="Shortlisted">Shortlisted</option>
                                                            <option value="Rejected">Rejected</option>
                                                        </select>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default RecruiterDashboard;
