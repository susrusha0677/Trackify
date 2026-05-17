import { formatRelativeDate, statusColors } from '../../utils/helpers';
import { Briefcase, ArrowRight } from 'lucide-react';
import Card from '../ui/Card';

const ActivityFeed = ({ activities = [] }) => {
  if (activities.length === 0) {
    return (
      <Card hover={false} className="h-full flex flex-col items-center justify-center text-center p-8">
        <div className="w-12 h-12 rounded-full bg-surface-raised flex items-center justify-center mb-4">
          <Briefcase className="w-6 h-6 text-slate-500" />
        </div>
        <p className="text-white font-medium mb-1">No recent activity</p>
        <p className="text-sm text-slate-500">
          Your application updates will appear here.
        </p>
      </Card>
    );
  }

  return (
    <Card hover={false} className="h-full">
      <h3 className="text-lg font-display font-semibold text-white mb-6">Recent Activity</h3>
      
      <div className="space-y-6 relative before:absolute before:inset-y-0 before:left-[11px] before:w-px before:bg-surface-border">
        {activities.map((activity, index) => {
          const colors = statusColors[activity.status] || statusColors.Saved;
          
          return (
            <div key={index} className="relative pl-8">
              {/* Timeline dot */}
              <div className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center bg-bg border-2 ${colors.border}`}>
                <div className={`w-2 h-2 rounded-full ${colors.dot}`} />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                <div>
                  <p className="text-sm text-slate-300">
                    Moved <span className="font-medium text-white">{activity.role}</span> at <span className="font-medium text-white">{activity.company}</span>
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-500">to</span>
                    <span className={`text-xs font-medium ${colors.text}`}>
                      {activity.status}
                    </span>
                  </div>
                </div>
                <span className="text-xs text-slate-500 whitespace-nowrap">
                  {formatRelativeDate(activity.changedAt)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default ActivityFeed;
