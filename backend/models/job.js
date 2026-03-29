const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Job title is required'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Job description is required']
    },
    location: {
        type: String,
        required: [true, 'Job location is required']
    },
    salary: {
        type: Number,
        required: [true, 'Salary is required']
    },
    jobType: {
        type: String,
        required: [true, 'Job type is required'],
        enum: ['Full-time', 'Part-time', 'Internship', 'Freelance']
    },
    experience: {
        type: String,
        required: [true, 'Experience level is required']
    },
    company: {
        type: String,
        required: [true, 'Company name is required']
    },
    recruiter: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Job', JobSchema);
