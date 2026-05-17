
import { useForm as useReactHookForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState, useEffect } from 'react';
import { Wand2, Loader2, Link as LinkIcon } from 'lucide-react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useScrapeJob } from '../../hooks/useJobs';

const jobSchema = z.object({
  company: z.string().min(1, 'Company is required'),
  role: z.string().min(1, 'Role is required'),
  jobUrl: z.string().url('Must be a valid URL').or(z.literal('')),
  location: z.string().optional(),
  jobType: z.enum(['Remote', 'Hybrid', 'Onsite', 'On-site']).default('Onsite'),
  status: z.enum(['Saved', 'Applied', 'Interview', 'Offer', 'Rejected']).default('Saved'),
  salary: z.string().optional(),
  appliedDate: z.string().min(1, 'Applied date is required'),
  deadline: z.string().optional(),
  jobDescription: z.string().optional(),
  notes: z.string().optional(),
});

const JobForm = ({ initialData, onSubmit, onCancel, isLoading }) => {
  const scrapeJob = useScrapeJob();
  const [urlToScrape, setUrlToScrape] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useReactHookForm({
    resolver: zodResolver(jobSchema),
    defaultValues: initialData || {
      company: '',
      role: '',
      jobUrl: '',
      location: '',
      jobType: 'Onsite',
      status: 'Saved',
      salary: '',
      appliedDate: new Date().toISOString().split('T')[0],
      deadline: '',
      jobDescription: '',
      notes: '',
    },
  });

  const handleScrape = async () => {
    if (!urlToScrape) return;
    
    try {
      const data = await scrapeJob.mutateAsync(urlToScrape);
      if (data.company) setValue('company', data.company);
      if (data.role) setValue('role', data.role);
      if (data.location) setValue('location', data.location);
      if (data.jobType) setValue('jobType', data.jobType);
      if (data.description) setValue('jobDescription', data.description);
      if (data.salary) setValue('salary', data.salary);
      setValue('jobUrl', urlToScrape);
    } catch (error) {
      // Error handled by hook
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Auto-fetch section */}
      <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <label className="text-xs font-medium text-primary-light mb-1 block">
            Auto-fetch details from URL (Optional)
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-light/50" />
              <input
                type="url"
                value={urlToScrape}
                onChange={(e) => setUrlToScrape(e.target.value)}
                placeholder="https://linkedin.com/jobs/..."
                className="w-full bg-surface border border-primary/20 rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <Button
              type="button"
              variant="solid"
              className="bg-primary hover:bg-primary-dark shrink-0"
              onClick={handleScrape}
              loading={scrapeJob.isPending}
              disabled={!urlToScrape}
              icon={Wand2}
            >
              Fetch
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Input
          label="Company Name *"
          {...register('company')}
          error={errors.company?.message}
        />
        <Input
          label="Role / Position *"
          {...register('role')}
          error={errors.role?.message}
        />
        <Input
          label="Location"
          {...register('location')}
        />
        
        <div className="input-group">
          <select
            {...register('jobType')}
            className="w-full bg-surface border border-surface-border rounded-lg px-4 pt-5 pb-2 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary appearance-none"
          >
            <option value="Onsite">Onsite</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Remote">Remote</option>
          </select>
          <label className="text-xs text-primary -translate-y-1.5 scale-85">Job Type</label>
        </div>

        <div className="input-group">
          <select
            {...register('status')}
            className="w-full bg-surface border border-surface-border rounded-lg px-4 pt-5 pb-2 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary appearance-none"
          >
            <option value="Saved">Saved</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
          <label className="text-xs text-primary -translate-y-1.5 scale-85">Status</label>
        </div>

        <Input
          label="Salary Range (Optional)"
          {...register('salary')}
        />

        <Input
          type="date"
          label="Applied Date *"
          {...register('appliedDate')}
          error={errors.appliedDate?.message}
        />
        <Input
          type="date"
          label="Deadline (Optional)"
          {...register('deadline')}
        />
      </div>

      <Input
        label="Job URL (Optional)"
        type="url"
        {...register('jobUrl')}
        error={errors.jobUrl?.message}
      />

      <div className="input-group">
        <textarea
          {...register('jobDescription')}
          placeholder=" "
          rows={6}
          className="w-full bg-surface border border-surface-border rounded-lg px-4 pt-5 pb-2 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none custom-scrollbar"
        />
        <label>Job Description</label>
      </div>

      <div className="input-group">
        <textarea
          {...register('notes')}
          placeholder=" "
          rows={3}
          className="w-full bg-surface border border-surface-border rounded-lg px-4 pt-5 pb-2 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none"
        />
        <label>Personal Notes</label>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-surface-border">
        <Button variant="ghost" onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button type="submit" loading={isLoading}>
          {initialData ? 'Update Job' : 'Save Job'}
        </Button>
      </div>
    </form>
  );
};

export default JobForm;
