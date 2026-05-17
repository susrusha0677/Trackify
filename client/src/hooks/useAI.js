import { useMutation } from '@tanstack/react-query';
import { jobService } from '../services/jobService';
import toast from 'react-hot-toast';

export const useAnalyzeResume = () => {
  return useMutation({
    mutationFn: (formData) => jobService.analyzeResume(formData),
    onError: (error) => {
      toast.error(error.response?.data?.error || 'AI analysis failed');
    },
  });
};
