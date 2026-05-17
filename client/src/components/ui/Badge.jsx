import { statusColors } from '../../utils/helpers';

const Badge = ({ status, className = '' }) => {
  const colors = statusColors[status] || statusColors.Saved;

  return (
    <span className={`
      inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium
      border ${colors.bg} ${colors.text} ${colors.border}
      ${className}
    `}>
      <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
      {status}
    </span>
  );
};

export const TypeBadge = ({ type }) => {
  const colors = {
    Remote: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
    Hybrid: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
    Onsite: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
    'On-site': 'bg-orange-500/15 text-orange-400 border-orange-500/30',
  };

  return (
    <span className={`
      inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border
      ${colors[type] || colors.Onsite}
    `}>
      {type}
    </span>
  );
};

export default Badge;
