import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import JobCard from './JobCard';

const SortableJobCard = ({ job, onClick }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: job._id, data: { type: 'Job', job } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="touch-none">
      <div className={isDragging ? 'rotate-2 scale-105 shadow-2xl' : ''}>
        <JobCard job={job} onClick={() => onClick(job)} hover={!isDragging} />
      </div>
    </div>
  );
};

export default SortableJobCard;
