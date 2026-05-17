import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import SortableJobCard from './SortableJobCard';
import { statusColors } from '../../utils/helpers';
import { Plus } from 'lucide-react';
import Button from '../ui/Button';

const KanbanColumn = ({ status, jobs, onJobClick, onAddClick }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
    data: { type: 'Column', status },
  });

  const colors = statusColors[status] || statusColors.Saved;

  return (
    <div className="flex flex-col w-[320px] shrink-0 h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${colors.dot}`} />
          <h2 className="font-display font-semibold text-white">{status}</h2>
          <span className="bg-surface-raised px-2 py-0.5 rounded-md text-xs font-medium text-slate-400">
            {jobs.length}
          </span>
        </div>
      </div>

      {/* Droppable Area */}
      <div
        ref={setNodeRef}
        className={`
          flex-1 p-2 rounded-xl border-2 transition-colors duration-200 overflow-y-auto custom-scrollbar
          ${isOver ? `border-dashed ${colors.border} bg-surface-raised` : 'border-transparent bg-surface'}
        `}
      >
        <SortableContext items={jobs.map((j) => j._id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-3">
            {jobs.map((job) => (
              <SortableJobCard key={job._id} job={job} onClick={onJobClick} />
            ))}
          </div>
        </SortableContext>
        
        {/* Empty state or Add Button */}
        <div className="mt-3">
           <Button
            variant="ghost"
            className="w-full border-dashed py-3 text-slate-500 hover:text-white"
            onClick={() => onAddClick(status)}
            icon={Plus}
          >
            Add Job
          </Button>
        </div>
      </div>
    </div>
  );
};

export default KanbanColumn;
