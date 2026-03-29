const express = require('express');
const router = express.Router();
const { 
    getJobs, 
    getJobById, 
    createJob, 
    getRecruiterJobs, 
    deleteJob 
} = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getJobs);
router.get('/my-jobs', protect, authorize('employer', 'admin'), getRecruiterJobs);
router.get('/:id', getJobById);
router.post('/', protect, authorize('employer', 'admin'), createJob);
router.delete('/:id', protect, authorize('employer', 'admin'), deleteJob);

module.exports = router;
