const express = require('express');
const Application = require('../models/Application');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All routes below require the user to be logged in
router.use(protect);

// @route   GET /api/applications
// @desc    Get all applications for the logged-in user (supports search + status filter)
router.get('/', async (req, res) => {
  try {
    const { search, status } = req.query;

    const query = { user: req.user._id };

    if (status && status !== 'All') {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { company: { $regex: search, $options: 'i' } },
        { position: { $regex: search, $options: 'i' } },
      ];
    }

    const applications = await Application.find(query).sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/applications/stats
// @desc    Get dashboard stats for the logged-in user
router.get('/stats', async (req, res) => {
  try {
    const userId = req.user._id;

    const total = await Application.countDocuments({ user: userId });
    const interviews = await Application.countDocuments({ user: userId, status: 'Interview' });
    const offers = await Application.countDocuments({ user: userId, status: 'Offer' });
    const rejections = await Application.countDocuments({ user: userId, status: 'Rejected' });
    const applied = await Application.countDocuments({ user: userId, status: 'Applied' });
    const assessment = await Application.countDocuments({ user: userId, status: 'Assessment' });

    // Find applications with a deadline within the next 3 days (and not yet passed)
    const now = new Date();
    const threeDaysFromNow = new Date();
    threeDaysFromNow.setDate(now.getDate() + 3);

    const upcomingDeadlines = await Application.find({
      user: userId,
      deadline: { $gte: now, $lte: threeDaysFromNow },
      status: { $nin: ['Rejected', 'Offer'] },
    }).sort({ deadline: 1 });

    res.json({
      total,
      applied,
      assessment,
      interviews,
      offers,
      rejections,
      upcomingDeadlines,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/applications/:id
// @desc    Get a single application
router.get('/:id', async (req, res) => {
  try {
    const application = await Application.findOne({ _id: req.params.id, user: req.user._id });

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/applications
// @desc    Create a new application
router.post('/', async (req, res) => {
  try {
    const { company, position, jobLink, applicationDate, deadline, salary, status, notes } = req.body;

    if (!company || !position || !applicationDate) {
      return res.status(400).json({ message: 'Company, position and application date are required' });
    }

    const application = await Application.create({
      user: req.user._id,
      company,
      position,
      jobLink,
      applicationDate,
      deadline: deadline || null,
      salary,
      status: status || 'Applied',
      notes,
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/applications/:id
// @desc    Update an application (details or status)
router.put('/:id', async (req, res) => {
  try {
    const application = await Application.findOne({ _id: req.params.id, user: req.user._id });

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    const fields = ['company', 'position', 'jobLink', 'applicationDate', 'deadline', 'salary', 'status', 'notes'];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        application[field] = req.body[field];
      }
    });

    const updated = await application.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/applications/:id
// @desc    Delete an application
router.delete('/:id', async (req, res) => {
  try {
    const application = await Application.findOne({ _id: req.params.id, user: req.user._id });

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    await application.deleteOne();
    res.json({ message: 'Application removed', id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
