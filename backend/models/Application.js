const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    position: {
      type: String,
      required: [true, 'Position is required'],
      trim: true,
    },
    jobLink: {
      type: String,
      trim: true,
      default: '',
    },
    applicationDate: {
      type: Date,
      required: [true, 'Application date is required'],
    },
    deadline: {
      type: Date,
    },
    salary: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'],
      default: 'Applied',
    },
    notes: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
