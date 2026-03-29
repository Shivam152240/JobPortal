import React from 'react';
import './JobCard.css';

const JobCard = ({ job }) => {
    return (
        <div className="job-card mb-4 p-4 shadow-sm border-0 rounded-4 bg-white transition-hover">
            <div className="d-flex justify-content-between align-items-start">
                <div className="flex-grow-1">
                    <h3 className="job-title text-primary fw-bold mb-1">{job.title}</h3>
                    <p className="company-name text-muted mb-3 fw-medium">
                        <i className="bi bi-building me-2"></i>{job.company}
                    </p>
                    
                    <div className="job-meta d-flex flex-wrap gap-3 mb-3">
                        <span className="badge bg-light text-dark rounded-pill px-3 py-2 border">
                            <i className="bi bi-geo-alt me-2 text-danger"></i>{job.location}
                        </span>
                        <span className="badge bg-light text-dark rounded-pill px-3 py-2 border">
                            <i className="bi bi-briefcase me-2 text-info"></i>{job.jobType}
                        </span>
                        <span className="badge bg-light text-dark rounded-pill px-3 py-2 border">
                            <i className="bi bi-calendar3 me-2 text-success"></i>{job.experience}
                        </span>
                    </div>
                </div>
                <div className="text-end">
                    <div className="salary-info mb-2 text-success fw-bold fs-5">
                        ₹{job.salary.toLocaleString()}
                    </div>
                    <button className="btn btn-outline-primary rounded-pill px-4 btn-sm">
                        View Details
                    </button>
                </div>
            </div>
            <div className="job-description-preview mt-3">
                <p className="text-secondary small mb-0">
                    {job.description.length > 150 ? `${job.description.substring(0, 150)}...` : job.description}
                </p>
            </div>
            <div className="mt-3 text-end">
                <span className="text-muted extra-small">Posted on: {new Date(job.createdAt).toLocaleDateString()}</span>
            </div>
        </div>
    );
};

export default JobCard;
