import { formatDistanceToNow, format, differenceInDays, isAfter } from 'date-fns';

export const getGreeting = (name) => {
  const hour = new Date().getHours();
  let greeting;
  if (hour < 12) greeting = 'Good morning';
  else if (hour < 17) greeting = 'Good afternoon';
  else greeting = 'Good evening';
  return `${greeting}, ${name} 👋`;
};

export const formatRelativeDate = (date) => {
  if (!date) return '';
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

export const formatDate = (date, formatStr = 'MMM d, yyyy') => {
  if (!date) return '';
  return format(new Date(date), formatStr);
};

export const getDaysUntilDeadline = (deadline) => {
  if (!deadline) return null;
  return differenceInDays(new Date(deadline), new Date());
};

export const isDeadlinePassed = (deadline) => {
  if (!deadline) return false;
  return isAfter(new Date(), new Date(deadline));
};

export const getDeadlineUrgency = (deadline) => {
  const days = getDaysUntilDeadline(deadline);
  if (days === null) return 'none';
  if (days < 0) return 'passed';
  if (days <= 2) return 'critical';
  if (days <= 5) return 'warning';
  return 'ok';
};

export const statusColors = {
  Saved: { bg: 'bg-slate-500/15', text: 'text-slate-400', border: 'border-slate-500/30', dot: 'bg-slate-400' },
  Applied: { bg: 'bg-primary/15', text: 'text-primary-light', border: 'border-primary/30', dot: 'bg-primary' },
  Interview: { bg: 'bg-amber-500/15', text: 'text-amber-400', border: 'border-amber-500/30', dot: 'bg-amber-400' },
  Offer: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', border: 'border-emerald-500/30', dot: 'bg-emerald-400' },
  Rejected: { bg: 'bg-rose-500/15', text: 'text-rose-400', border: 'border-rose-500/30', dot: 'bg-rose-400' },
};

export const statusOrder = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected'];

export const getCompanyLogo = (company) => {
  if (!company) return null;
  const domain = company.toLowerCase().replace(/\s+/g, '') + '.com';
  return `https://logo.clearbit.com/${domain}`;
};

export const truncateText = (text, maxLength = 150) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const getInitials = (name) => {
  if (!name) return '?';
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
};
