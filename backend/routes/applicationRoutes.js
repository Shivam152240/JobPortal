const express = require('express');
const router = express.Router();
const { 
    applyToJob, 
    getApplicantsByJob, 
    updateApplicationStatus 
} = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('jobseeker'), applyToJob);
router.get('/job/:jobId', protect, authorize('employer', 'admin'), getApplicantsByJob);
router.put('/:id', protect, authorize('employer', 'admin'), updateApplicationStatus);

module.exports = router;
