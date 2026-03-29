const Application = require('../models/application');
const Job = require('../models/job');

// @desc    Apply to a job
// @route   POST /api/applications
// @access  Private (Job Seeker)
exports.applyToJob = async (req, res) => {
    try {
        const { jobId, resume } = req.body;

        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }

        // Check if already applied
        const existingApplication = await Application.findOne({
            job: jobId,
            applicant: req.user.id
        });

        if (existingApplication) {
            return res.status(400).json({ success: false, message: 'You have already applied to this job' });
        }

        const application = await Application.create({
            job: jobId,
            applicant: req.user.id,
            resume
        });

        res.status(201).json({
            success: true,
            message: 'Application submitted successfully',
            application
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Get applicants for a job
// @route   GET /api/applications/job/:jobId
// @access  Private (Recruiter)
exports.getApplicantsByJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.jobId);

        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }

        // Check if the user is the recruiter of this job
        if (job.recruiter.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: 'Not authorized to view applicants for this job' });
        }

        const applicants = await Application.find({ job: req.params.jobId })
            .populate('applicant', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: applicants.length,
            applicants
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Update application status
// @route   PUT /api/applications/:id
// @access  Private (Recruiter)
exports.updateApplicationStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const application = await Application.findById(req.params.id).populate('job');

        if (!application) {
            return res.status(404).json({ success: false, message: 'Application not found' });
        }

        // Check recruiter authorization
        if (application.job.recruiter.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        application.status = status;
        await application.save();

        res.status(200).json({
            success: true,
            message: `Application status updated to ${status}`,
            application
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};
