import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowLeft, Edit, Trash2, Building2, MapPin, Calendar, Clock, DollarSign, ExternalLink } from 'lucide-react';
import { useJob, useDeleteJob } from '../hooks/useJobs';
import { useAnalyzeResume } from '../hooks/useAI';
import { formatDate, getCompanyLogo } from '../utils/helpers';
import Badge, { TypeBadge } from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { ResumeUploader, AISuggestions } from '../components/ai/ResumeAnalyzer';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = useJob(id);
  const deleteJob = useDeleteJob();
  const analyzeResume = useAnalyzeResume();

  const job = data?.job;

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      await deleteJob.mutateAsync(id);
      navigate('/kanban');
    }
  };

  const handleResumeUpload = async (file) => {
    if (!job?.jobDescription) {
      alert('Please add a job description first so the AI can analyze your resume against it.');
      return;
    }

    const formData = new FormData();
    formData.append('resume', file);
    formData.append('jobDescription', job.jobDescription);
    formData.append('jobId', job._id);

    await analyzeResume.mutateAsync(formData);
  };

  if (isLoading) {
    return <div className="h-full flex items-center justify-center text-slate-400">Loading...</div>;
  }

  if (!job) return <div>Job not found</div>;

  return (
    <div className="max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <div className="flex items-center gap-3">
          <Button variant="ghost" icon={Edit} size="sm">Edit</Button>
          <Button variant="danger" icon={Trash2} size="sm" onClick={handleDelete}>Delete</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left Column - Details (60%) */}
        <div className="lg:col-span-3 space-y-6">
          <Card hover={false} className="p-8">
            <div className="flex items-start gap-6 mb-8">
              <div className="w-20 h-20 rounded-xl bg-surface-raised border border-surface-border flex items-center justify-center overflow-hidden shrink-0">
                {getCompanyLogo(job.company) ? (
                  <img src={getCompanyLogo(job.company)} alt={job.company} className="w-full h-full object-cover" />
                ) : (
                  <Building2 className="w-8 h-8 text-slate-500" />
                )}
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-display font-bold text-white mb-2">{job.role}</h1>
                <p className="text-xl text-slate-300">{job.company}</p>
                <div className="flex flex-wrap gap-3 mt-4">
                  <Badge status={job.status} className="px-3 py-1.5 text-sm" />
                  <TypeBadge type={job.jobType} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 py-6 border-y border-surface-border mb-6">
              {job.location && (
                <div className="flex items-center gap-3 text-slate-300">
                  <MapPin className="w-5 h-5 text-slate-500" />
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Location</p>
                    <p className="font-medium">{job.location}</p>
                  </div>
                </div>
              )}
              {job.salary && (
                <div className="flex items-center gap-3 text-slate-300">
                  <DollarSign className="w-5 h-5 text-slate-500" />
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Salary</p>
                    <p className="font-medium">{job.salary}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3 text-slate-300">
                <Calendar className="w-5 h-5 text-slate-500" />
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">Applied</p>
                  <p className="font-medium">{formatDate(job.appliedDate)}</p>
                </div>
              </div>
              {job.deadline && (
                <div className="flex items-center gap-3 text-slate-300">
                  <Clock className="w-5 h-5 text-amber-400/70" />
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Deadline</p>
                    <p className="font-medium text-amber-400">{formatDate(job.deadline)}</p>
                  </div>
                </div>
              )}
            </div>

            {job.jobUrl && (
              <a href={job.jobUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary-light hover:text-primary transition-colors mb-8 font-medium">
                View original posting <ExternalLink className="w-4 h-4" />
              </a>
            )}

            {job.jobDescription && (
              <div className="mb-8">
                <h3 className="text-lg font-display font-semibold text-white mb-4">Job Description</h3>
                <div className="prose prose-invert max-w-none text-slate-300 whitespace-pre-wrap text-sm leading-relaxed">
                  {job.jobDescription}
                </div>
              </div>
            )}

            {job.notes && (
              <div>
                <h3 className="text-lg font-display font-semibold text-white mb-4">Personal Notes</h3>
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-slate-300 whitespace-pre-wrap">
                  {job.notes}
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Right Column - AI Panel (40%) */}
        <div className="lg:col-span-2 space-y-6">
          <Card hover={false} className="border-primary/20 bg-primary/5">
            <h3 className="text-xl font-display font-semibold text-white mb-2 flex items-center gap-2">
              🤖 AI Resume Analyzer
            </h3>
            <p className="text-sm text-slate-400 mb-6">
              Upload your resume and we'll tell you exactly how to tailor it for this role.
            </p>

            {!analyzeResume.isPending && (!job.aiSuggestions || job.aiSuggestions.length === 0) && (
              <ResumeUploader onUpload={handleResumeUpload} isAnalyzing={analyzeResume.isPending} />
            )}

            {analyzeResume.isPending && (
              <div className="p-8 text-center bg-surface rounded-xl border border-primary/20">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-white font-medium animate-pulse">Analyzing resume against job description...</p>
                <p className="text-sm text-slate-400 mt-2">This usually takes about 10 seconds.</p>
              </div>
            )}

            {(job.aiSuggestions?.length > 0 || analyzeResume.isSuccess) && !analyzeResume.isPending && (
              <div className="mt-6 pt-6 border-t border-primary/20">
                <AISuggestions 
                  suggestions={job.aiSuggestions}
                  matchScore={job.matchScore}
                  keywords={job.keywords}
                />
                
                <div className="mt-8">
                  <Button variant="ghost" className="w-full text-sm" onClick={() => document.getElementById('reupload')?.click()}>
                    Analyze a different resume
                  </Button>
                  <input type="file" id="reupload" className="hidden" accept="application/pdf" onChange={(e) => e.target.files?.[0] && handleResumeUpload(e.target.files[0])} />
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
