import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
  },
  role: {
    type: String,
    required: [true, 'Role is required'],
    trim: true,
  },
  location: {
    type: String,
    default: '',
  },
  jobType: {
    type: String,
    enum: ['Remote', 'Hybrid', 'Onsite', 'On-site'],
    default: 'Onsite',
  },
  status: {
    type: String,
    enum: ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected'],
    default: 'Saved',
  },
  appliedDate: {
    type: Date,
    default: Date.now,
  },
  deadline: {
    type: Date,
    default: null,
  },
  jobUrl: {
    type: String,
    default: '',
  },
  jobDescription: {
    type: String,
    default: '',
  },
  notes: {
    type: String,
    default: '',
  },
  salary: {
    type: String,
    default: '',
  },
  aiSuggestions: [{
    type: {
      type: String,
      enum: ['add', 'improve', 'missing'],
    },
    text: String,
  }],
  matchScore: {
    type: Number,
    default: null,
  },
  keywords: [String],
  statusHistory: [{
    status: String,
    changedAt: {
      type: Date,
      default: Date.now,
    },
  }],
}, { timestamps: true });

// Add initial status to history on creation
jobSchema.pre('save', function (next) {
  if (this.isNew) {
    this.statusHistory.push({ status: this.status, changedAt: new Date() });
  }
  next();
});

const Job = mongoose.model('Job', jobSchema);
export default Job;
