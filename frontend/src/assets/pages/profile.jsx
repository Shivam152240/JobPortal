import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import './profile.css';

const Profile = () => {
    const token = localStorage.getItem('token');
    const initialUser = JSON.parse(localStorage.getItem('user')) || {};

    const [formData, setFormData] = useState({
        name: initialUser.name || '',
        email: initialUser.email || '',
        bio: initialUser.bio || '',
        skills: initialUser.skills || [],
        experience: initialUser.experience || [],
        education: initialUser.education || [],
        location: initialUser.location || '',
        contactNumber: initialUser.contactNumber || '',
        targetRole: initialUser.targetRole || '',
    });

    const [skillInput, setSkillInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    // Job specific skill suggestions
    const roleSuggestions = {
        'Frontend Developer': ['React', 'JavaScript', 'CSS3', 'HTML5', 'Redux', 'TypeScript', 'Tailwind'],
        'Backend Developer': ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Python', 'Docker', 'Redis'],
        'Full Stack Developer': ['MERN', 'Next.js', 'PostgreSQL', 'GraphQL', 'AWS', 'System Design'],
        'Data Scientist': ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'SQL', 'Data Vision'],
        'UI/UX Designer': ['Figma', 'Adobe XD', 'User Research', 'Prototyping', 'Wireframing', 'Typography'],
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSkillAdd = (skill) => {
        const normalizedSkill = skill.trim();
        if (normalizedSkill && !formData.skills.includes(normalizedSkill)) {
            setFormData(prev => ({ ...prev, skills: [...prev.skills, normalizedSkill] }));
        }
        setSkillInput('');
    };

    const removeSkill = (skillToRemove) => {
        setFormData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skillToRemove) }));
    };

    // Experience handlers
    const addExperience = () => {
        setFormData(prev => ({
            ...prev,
            experience: [...prev.experience, { title: '', company: '', location: '', startDate: '', endDate: '', current: false, description: '' }]
        }));
    };

    const handleExperienceChange = (index, field, value) => {
        const newExp = [...formData.experience];
        newExp[index][field] = value;
        setFormData(prev => ({ ...prev, experience: newExp }));
    };

    const removeExperience = (index) => {
        setFormData(prev => ({ ...prev, experience: formData.experience.filter((_, i) => i !== index) }));
    };

    // Education handlers
    const addEducation = () => {
        setFormData(prev => ({
            ...prev,
            education: [...prev.education, { school: '', degree: '', fieldOfStudy: '', from: '', to: '', current: false, description: '' }]
        }));
    };

    const handleEducationChange = (index, field, value) => {
        const newEdu = [...formData.education];
        newEdu[index][field] = value;
        setFormData(prev => ({ ...prev, education: newEdu }));
    };

    const removeEducation = (index) => {
        setFormData(prev => ({ ...prev, education: formData.education.filter((_, i) => i !== index) }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await fetch('http://localhost:5000/api/users/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('user', JSON.stringify(data));
                setMessage({ type: 'success', text: 'Profile updated successfully!' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                setMessage({ type: 'error', text: data.message || 'Update failed' });
            }
        } catch (err) {
            setMessage({ type: 'error', text: 'Network error, please try again.' });
        } finally {
            setLoading(false);
        }
    };

    const completionPercent = initialUser.profileCompletion || 0;

    return (
        <div className="profile-page">
            <Navbar />
            <div className="profile-spacer" />

            <div className="profile-container">
                {/* Sidebar */}
                <aside className="profile-sidebar">
                    <div className="profile-summary-card">
                        <div className="profile-pic-container">
                            <div className="profile-pic-large">
                                {initialUser.profilePic ? (
                                    <img src={initialUser.profilePic} alt="Profile" className="profile-pic-large" />
                                ) : (
                                    initialUser.name?.charAt(0)
                                )}
                            </div>
                            <button className="btn-upload-pic" title="Change Photo">📷</button>
                        </div>
                        <div className="profile-summary-header">
                            <h2>{formData.name}</h2>
                            <p>{formData.targetRole || initialUser.role}</p>
                        </div>

                        <div className="profile-completion-widget">
                            <div className="completion-label">
                                <span>Profile Completeness</span>
                                <span>{completionPercent}%</span>
                            </div>
                            <div className="completion-track">
                                <div className="completion-fill" style={{ width: `${completionPercent}%` }} />
                            </div>
                            <p style={{ fontSize: '12px', color: '#64748b', marginTop: '10px' }}>
                                {completionPercent < 100 ? "Complete your profile to get better job matches." : "Your profile is looking great!"}
                            </p>
                        </div>

                        <div className="profile-stats-mini">
                            <div className="stat-item">
                                <span className="stat-val">{formData.skills.length}</span>
                                <span className="stat-lbl">Skills</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-val">{formData.experience.length}</span>
                                <span className="stat-lbl">Jobs</span>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="profile-main-content">
                    {message.text && (
                        <div className={`alert alert-${message.type}`} style={{ 
                            padding: '15px', 
                            borderRadius: '10px', 
                            marginBottom: '20px',
                            background: message.type === 'success' ? '#dcfce7' : '#fee2e2',
                            color: message.type === 'success' ? '#166534' : '#991b1b',
                            border: `1px solid ${message.type === 'success' ? '#bbf7d0' : '#fecaca'}`
                        }}>
                            {message.text}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {/* Personal Information */}
                        <section className="form-section">
                            <h3 className="section-title"><span>👤</span> Personal Information</h3>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input type="email" name="email" value={formData.email} disabled />
                                </div>
                                <div className="form-group">
                                    <label>Contact Number</label>
                                    <input type="text" name="contactNumber" value={formData.contactNumber} onChange={handleInputChange} placeholder="+91 9876543210" />
                                </div>
                                <div className="form-group">
                                    <label>Location</label>
                                    <input type="text" name="location" value={formData.location} onChange={handleInputChange} placeholder="e.g. Bangalore, India" />
                                </div>
                                <div className="form-group full-width">
                                    <label>Short Bio</label>
                                    <textarea name="bio" value={formData.bio} onChange={handleInputChange} placeholder="Tell us about yourself and your professional background..." />
                                </div>
                            </div>
                        </section>

                        {/* Professional Target */}
                        <section className="form-section">
                            <h3 className="section-title"><span>🎯</span> Professional Target</h3>
                            <div className="form-grid">
                                <div className="form-group full-width">
                                    <label>Target Job Role</label>
                                    <select name="targetRole" value={formData.targetRole} onChange={handleInputChange}>
                                        <option value="">Select your dream role</option>
                                        {Object.keys(roleSuggestions).map(role => (
                                            <option key={role} value={role}>{role}</option>
                                        ))}
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group full-width" style={{ marginTop: '20px' }}>
                                <label>Skills</label>
                                <div className="skills-input-wrapper">
                                    {formData.skills.map(skill => (
                                        <div key={skill} className="skill-pill">
                                            {skill}
                                            <button type="button" onClick={() => removeSkill(skill)}>&times;</button>
                                        </div>
                                    ))}
                                    <input 
                                        type="text" 
                                        className="skills-field" 
                                        placeholder="Add a skill..." 
                                        value={skillInput}
                                        onChange={(e) => setSkillInput(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                e.preventDefault();
                                                handleSkillAdd(skillInput);
                                            }
                                        }}
                                    />
                                </div>
                                
                                {formData.targetRole && roleSuggestions[formData.targetRole] && (
                                    <div className="suggestions-box">
                                        <div className="suggestions-title"><span>💡</span> Recommended for {formData.targetRole}</div>
                                        <div className="suggestion-chips">
                                            {roleSuggestions[formData.targetRole]
                                                .filter(s => !formData.skills.includes(s))
                                                .map(skill => (
                                                <div key={skill} className="suggestion-chip" onClick={() => handleSkillAdd(skill)}>
                                                    + {skill}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </section>

                        {/* Experience */}
                        <section className="form-section">
                            <h3 className="section-title"><span>💼</span> Work Experience</h3>
                            <div className="multi-entry-list">
                                {formData.experience.map((exp, index) => (
                                    <div key={index} className="entry-card">
                                        <button type="button" className="btn-remove-entry" onClick={() => removeExperience(index)}>&times;</button>
                                        <div className="form-grid">
                                            <div className="form-group">
                                                <label>Job Title</label>
                                                <input type="text" value={exp.title} onChange={(e) => handleExperienceChange(index, 'title', e.target.value)} placeholder="e.g. Senior Developer" />
                                            </div>
                                            <div className="form-group">
                                                <label>Company</label>
                                                <input type="text" value={exp.company} onChange={(e) => handleExperienceChange(index, 'company', e.target.value)} placeholder="e.g. Google" />
                                            </div>
                                            <div className="form-group">
                                                <label>Start Date</label>
                                                <input type="date" value={exp.startDate ? exp.startDate.split('T')[0] : ''} onChange={(e) => handleExperienceChange(index, 'startDate', e.target.value)} />
                                            </div>
                                            <div className="form-group">
                                                <label>End Date</label>
                                                <input type="date" value={exp.endDate ? exp.endDate.split('T')[0] : ''} onChange={(e) => handleExperienceChange(index, 'endDate', e.target.value)} disabled={exp.current} />
                                            </div>
                                            <div className="form-group full-width" style={{ flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                                                <input type="checkbox" checked={exp.current} onChange={(e) => handleExperienceChange(index, 'current', e.target.checked)} />
                                                <label style={{ marginBottom: 0 }}>I am currently working here</label>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <button type="button" className="btn-add-entry" onClick={addExperience}>+ Add Experience</button>
                            </div>
                        </section>

                        {/* Education */}
                        <section className="form-section">
                            <h3 className="section-title"><span>🎓</span> Education</h3>
                            <div className="multi-entry-list">
                                {formData.education.map((edu, index) => (
                                    <div key={index} className="entry-card">
                                        <button type="button" className="btn-remove-entry" onClick={() => removeEducation(index)}>&times;</button>
                                        <div className="form-grid">
                                            <div className="form-group">
                                                <label>School / University</label>
                                                <input type="text" value={edu.school} onChange={(e) => handleEducationChange(index, 'school', e.target.value)} placeholder="e.g. IIT Delhi" />
                                            </div>
                                            <div className="form-group">
                                                <label>Degree</label>
                                                <input type="text" value={edu.degree} onChange={(e) => handleEducationChange(index, 'degree', e.target.value)} placeholder="e.g. B.Tech" />
                                            </div>
                                            <div className="form-group">
                                                <label>Field of Study</label>
                                                <input type="text" value={edu.fieldOfStudy} onChange={(e) => handleEducationChange(index, 'fieldOfStudy', e.target.value)} placeholder="e.g. Computer Science" />
                                            </div>
                                            <div className="form-group">
                                                <label>Year of Passing</label>
                                                <input type="date" value={edu.to ? edu.to.split('T')[0] : ''} onChange={(e) => handleEducationChange(index, 'to', e.target.value)} />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <button type="button" className="btn-add-entry" onClick={addEducation}>+ Add Education</button>
                            </div>
                        </section>

                        <div className="profile-actions">
                            <button type="button" className="btn-cancel" onClick={() => window.location.href = '/dashboard'}>Cancel</button>
                            <button type="submit" className="btn-save-profile" disabled={loading}>
                                {loading ? 'Saving...' : 'Save Profile Changes'}
                            </button>
                        </div>
                    </form>
                </main>
            </div>
        </div>
    );
};

export default Profile;
