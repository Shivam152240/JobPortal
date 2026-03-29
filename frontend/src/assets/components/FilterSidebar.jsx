import React from 'react';

const FilterSidebar = ({ filters, setFilters }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="filter-sidebar">
            <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
                <h6 className="mb-0 fw-bold">Filters</h6>
                <button 
                    className="btn btn-link btn-sm text-decoration-none  " 
                    style={{width: "100px"}}
                    onClick={() => setFilters({ search: '', location: '', jobType: '', experience: '', minSalary: '' })}
                >
                    Reset
                </button>
            </div>
            
            <div className="mb-4">
                <label className="form-label small fw-bold text-muted">LOCATION</label>
                <input 
                    type="text" 
                    name="location" 
                    className="form-control form-control-sm" 
                    placeholder="Remote, Bangalore..."
                    value={filters.location}
                    onChange={handleChange}
                />
            </div>

            <div className="mb-4">
                <label className="form-label small fw-bold text-muted">JOB TYPE</label>
                <select 
                    name="jobType" 
                    className="form-select form-select-sm"
                    value={filters.jobType}
                    onChange={handleChange}
                >
                    <option value="">All Types</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Internship">Internship</option>
                </select>
            </div>

            <div className="mb-4">
                <label className="form-label small fw-bold text-muted">EXPERIENCE</label>
                <select 
                    name="experience" 
                    className="form-select form-select-sm"
                    value={filters.experience}
                    onChange={handleChange}
                >
                    <option value="">Any Experience</option>
                    <option value="Fresher">Fresher</option>
                    <option value="1-2 years">1-2 years</option>
                    <option value="3-5 years">3-5 years</option>
                    <option value="5+ years">5+ years</option>
                </select>
            </div>

            <div className="mb-0">
                <label className="form-label small fw-bold text-muted">MIN SALARY (₹)</label>
                <input 
                    type="number" 
                    name="minSalary" 
                    className="form-control form-control-sm" 
                    placeholder="Per Annum"
                    value={filters.minSalary}
                    onChange={handleChange}
                />
            </div>
        </div>
    );
};

export default FilterSidebar;
