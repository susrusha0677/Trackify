import { motion } from 'framer-motion';
import { getCompanyLogo, formatRelativeDate, getDaysUntilDeadline, statusColors } from '../../utils/helpers';
import Badge, { TypeBadge } from '../ui/Badge';
import { MapPin, Calendar, Clock } from 'lucide-react';
import Card from '../ui/Card';

const JobCard = ({ job, onClick, onEdit, onDelete }) => {
  const isUrgent = getDaysUntilDeadline(job.deadline) !== null && getDaysUntilDeadline(job.deadline) <= 3;
  
  return (
    <Card onClick={onClick} className="p-4 group">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          {/* Company Logo / Initial */}
          <div className="w-10 h-10 rounded-lg bg-surface-raised border border-surface-border flex items-center justify-center overflow-hidden shrink-0">
            {getCompanyLogo(job.company) ? (
              <img 
                src={getCompanyLogo(job.company)} 
                alt={job.company} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            ) : null}
            <div className={`w-full h-full flex items-center justify-center font-display font-bold text-slate-400 ${getCompanyLogo(job.company) ? 'hidden' : ''}`}>
              {job.company.charAt(0).toUpperCase()}
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-white leading-tight line-clamp-1" title={job.role}>
              {job.role}
            </h3>
            <p className="text-sm text-slate-400 line-clamp-1">{job.company}</p>
          </div>
        </div>
      </div>

      <div className="space-y-2.5 mb-4">
        {job.location && (
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{job.location}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Calendar className="w-3.5 h-3.5 shrink-0" />
          <span>Applied {formatRelativeDate(job.appliedDate)}</span>
        </div>
        {job.deadline && (
          <div className={`flex items-center gap-2 text-xs ${isUrgent ? 'text-rose-400 font-medium' : 'text-slate-400'}`}>
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>Deadline: {formatRelativeDate(job.deadline)}</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-auto pt-3 border-t border-surface-border">
        <div className="flex gap-2">
          <TypeBadge type={job.jobType} />
        </div>
        
        {/* Quick actions (visible on hover in kanban) */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
          {/* Action buttons can be passed in as children or props if needed */}
        </div>
      </div>
    </Card>
  );
};

export default JobCard;
