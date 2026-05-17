import api from './api';

export const jobService = {
  getJobs: async (params) => {
    const res = await api.get('/jobs', { params });
    return res.data;
  },

  getJob: async (id) => {
    const res = await api.get(`/jobs/${id}`);
    return res.data;
  },

  createJob: async (data) => {
    const res = await api.post('/jobs', data);
    return res.data;
  },

  updateJob: async (id, data) => {
    const res = await api.put(`/jobs/${id}`, data);
    return res.data;
  },

  deleteJob: async (id) => {
    const res = await api.delete(`/jobs/${id}`);
    return res.data;
  },

  updateJobStatus: async (id, status) => {
    const res = await api.patch(`/jobs/${id}/status`, { status });
    return res.data;
  },

  getStats: async () => {
    const res = await api.get('/jobs/stats/summary');
    return res.data;
  },

  scrapeJob: async (url) => {
    const res = await api.post('/scraper/fetch', { url });
    return res.data;
  },

  analyzeResume: async (formData) => {
    const res = await api.post('/ai/analyze', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },
};
