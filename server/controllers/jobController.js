import Job from '../models/Job.js';

// @desc    Get all jobs for user
// @route   GET /api/jobs
export const getJobs = async (req, res, next) => {
  try {
    const { status, sort = 'createdAt', order = 'desc', search, page = 1, limit = 50 } = req.query;

    const query = { userId: req.user._id };

    if (status) query.status = status;
    if (search) {
      query.$or = [
        { company: { $regex: search, $options: 'i' } },
        { role: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }

    const sortObj = { [sort]: order === 'desc' ? -1 : 1 };

    const total = await Job.countDocuments(query);
    const jobs = await Job.find(query)
      .sort(sortObj)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ jobs, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single job
// @route   GET /api/jobs/:id
export const getJob = async (req, res, next) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, userId: req.user._id });
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    res.json({ job });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a job
// @route   POST /api/jobs
export const createJob = async (req, res, next) => {
  try {
    const jobData = {
      ...req.body,
      userId: req.user._id,
    };

    const job = await Job.create(jobData);
    res.status(201).json({ job });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a job
// @route   PUT /api/jobs/:id
export const updateJob = async (req, res, next) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, userId: req.user._id });
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    // Track status changes
    if (req.body.status && req.body.status !== job.status) {
      job.statusHistory.push({ status: req.body.status, changedAt: new Date() });
    }

    Object.assign(job, req.body);
    await job.save();

    res.json({ job });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a job
// @route   DELETE /api/jobs/:id
export const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Update job status (for kanban drag-drop)
// @route   PATCH /api/jobs/:id/status
export const updateJobStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const job = await Job.findOne({ _id: req.params.id, userId: req.user._id });

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    if (job.status !== status) {
      job.statusHistory.push({ status, changedAt: new Date() });
      job.status = status;
      await job.save();
    }

    res.json({ job });
  } catch (error) {
    next(error);
  }
};

// @desc    Get job stats summary
// @route   GET /api/jobs/stats/summary
export const getJobStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const total = await Job.countDocuments({ userId });

    const byStatus = await Job.aggregate([
      { $match: { userId } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const statusCounts = {};
    byStatus.forEach(({ _id, count }) => {
      statusCounts[_id] = count;
    });

    const interviews = statusCounts['Interview'] || 0;
    const offers = statusCounts['Offer'] || 0;
    const applied = statusCounts['Applied'] || 0;
    const responseRate = total > 0 ? Math.round(((interviews + offers) / total) * 100) : 0;

    // Recent activity (last 10 status changes across all jobs)
    const recentActivity = await Job.aggregate([
      { $match: { userId } },
      { $unwind: '$statusHistory' },
      { $sort: { 'statusHistory.changedAt': -1 } },
      { $limit: 10 },
      {
        $project: {
          company: 1,
          role: 1,
          status: '$statusHistory.status',
          changedAt: '$statusHistory.changedAt',
        },
      },
    ]);

    // Upcoming deadlines
    const upcomingDeadlines = await Job.find({
      userId,
      deadline: { $gte: new Date() },
      status: { $nin: ['Offer', 'Rejected'] },
    })
      .sort({ deadline: 1 })
      .limit(5)
      .select('company role deadline status');

    res.json({
      total,
      byStatus: statusCounts,
      interviews,
      offers,
      responseRate,
      recentActivity,
      upcomingDeadlines,
    });
  } catch (error) {
    next(error);
  }
};
