const User = require('../models/User');

// @desc    Get current user profile
// @route   GET /api/users/profile
// @access  Private
exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
exports.updateProfile = async (req, res) => {
    try {
        const {
            bio,
            skills,
            experience,
            education,
            location,
            contactNumber,
            resume,
            profilePic,
            targetRole
        } = req.body;

        const profileFields = {};
        if (bio !== undefined) profileFields.bio = bio;
        if (skills !== undefined) profileFields.skills = Array.isArray(skills) ? skills : skills.split(',').map(s => s.trim());
        if (experience !== undefined) profileFields.experience = experience;
        if (education !== undefined) profileFields.education = education;
        if (location !== undefined) profileFields.location = location;
        if (contactNumber !== undefined) profileFields.contactNumber = contactNumber;
        if (resume !== undefined) profileFields.resume = resume;
        if (profilePic !== undefined) profileFields.profilePic = profilePic;
        if (targetRole !== undefined) profileFields.targetRole = targetRole;

        // Calculate profile completion
        let completedFields = 0;
        const totalFields = 8; // name, email, bio, skills, experience, education, location, contactNumber

        const user = await User.findById(req.user.id);
        
        if (user.name) completedFields++;
        if (user.email) completedFields++;
        if (profileFields.bio || user.bio) completedFields++;
        if (profileFields.skills?.length > 0 || user.skills?.length > 0) completedFields++;
        if (profileFields.experience?.length > 0 || user.experience?.length > 0) completedFields++;
        if (profileFields.education?.length > 0 || user.education?.length > 0) completedFields++;
        if (profileFields.location || user.location) completedFields++;
        if (profileFields.contactNumber || user.contactNumber) completedFields++;

        profileFields.profileCompletion = Math.round((completedFields / totalFields) * 100);

        let updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            { $set: profileFields },
            { new: true }
        ).select('-password');

        res.json(updatedUser);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
