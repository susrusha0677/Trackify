import { motion } from 'framer-motion';
import { Plus, Briefcase, Mail, CheckCircle, TrendingUp, Clock } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useJobStats } from '../hooks/useJobs';
import { getGreeting, formatRelativeDate } from '../utils/helpers';
import StatsCard from '../components/dashboard/StatsCard';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import { StatSkeleton } from '../components/ui/Skeleton';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import JobForm from '../components/jobs/JobForm';
import { useCreateJob } from '../hooks/useJobs';
import Card from '../components/ui/Card';

const Dashboard = () => {
  const { user } = useAuth();
  const { data: stats, isLoading } = useJobStats();
  const createJob = useCreateJob();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleAddJob = async (data) => {
    await createJob.mutateAsync(data);
    setIsAddModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-2xl font-display font-bold text-white mb-1">
            {getGreeting(user?.name)}
          </h1>
          <p className="text-slate-400 text-sm">Here's what's happening with your job search.</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <Button onClick={() => setIsAddModalOpen(true)} icon={Plus}>
            Add Job
          </Button>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {isLoading ? (
          <>
            <StatSkeleton />
            <StatSkeleton />
            <StatSkeleton />
            <StatSkeleton />
          </>
        ) : (
          <>
            <StatsCard
              label="Total Applications"
              value={stats?.total || 0}
              icon={Briefcase}
              color="primary"
            />
            <StatsCard
              label="Interviews"
              value={stats?.interviews || 0}
              icon={Mail}
              color="amber"
              delay={0.1}
            />
            <StatsCard
              label="Offers"
              value={stats?.offers || 0}
              icon={CheckCircle}
              color="emerald"
              delay={0.2}
            />
            <StatsCard
              label="Response Rate"
              value={stats?.responseRate || 0}
              suffix="%"
              icon={TrendingUp}
              color="cyan"
              delay={0.3}
            />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - 2/3 */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upcoming Deadlines */}
          <Card hover={false} className="h-full">
            <h3 className="text-lg font-display font-semibold text-white mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-400" />
              Upcoming Deadlines
            </h3>
            
            {isLoading ? (
              <div className="space-y-4">
                 <div className="h-12 bg-surface-raised animate-shimmer rounded-lg" />
                 <div className="h-12 bg-surface-raised animate-shimmer rounded-lg" />
              </div>
            ) : stats?.upcomingDeadlines?.length > 0 ? (
              <div className="space-y-3">
                {stats.upcomingDeadlines.map((job) => (
                  <div key={job._id} className="flex items-center justify-between p-3 rounded-lg border border-surface-border bg-surface-raised">
                    <div>
                      <p className="font-medium text-white">{job.role}</p>
                      <p className="text-sm text-slate-400">{job.company}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-amber-400">{formatRelativeDate(job.deadline)}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-500">
                No upcoming deadlines in the next 7 days.
              </div>
            )}
          </Card>
        </div>

        {/* Right Column - 1/3 */}
        <div className="lg:col-span-1 h-[400px] lg:h-auto">
          {isLoading ? (
             <div className="h-full bg-surface-raised animate-shimmer rounded-xl" />
          ) : (
            <ActivityFeed activities={stats?.recentActivity} />
          )}
        </div>
      </div>

      {/* Add Job Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Job Application"
      >
        <JobForm
          onCancel={() => setIsAddModalOpen(false)}
          onSubmit={handleAddJob}
          isLoading={createJob.isPending}
        />
      </Modal>
    </div>
  );
};

export default Dashboard;
