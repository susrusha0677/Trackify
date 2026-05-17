import { useMemo } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import KanbanColumn from './KanbanColumn';
import JobCard from './JobCard';
import { statusOrder } from '../../utils/helpers';

const KanbanBoard = ({ jobs, onDragEnd, onDragStart, activeId, onJobClick, onAddClick }) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // Require 5px movement before dragging starts
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const columns = useMemo(() => {
    const cols = statusOrder.reduce((acc, status) => {
      acc[status] = [];
      return acc;
    }, {});

    jobs.forEach((job) => {
      if (cols[job.status]) {
        cols[job.status].push(job);
      }
    });

    return cols;
  }, [jobs]);

  const activeJob = useMemo(
    () => jobs.find((j) => j._id === activeId),
    [jobs, activeId]
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      <div className="flex gap-6 h-full overflow-x-auto pb-4 custom-scrollbar">
        {statusOrder.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            jobs={columns[status]}
            onJobClick={onJobClick}
            onAddClick={onAddClick}
          />
        ))}
      </div>

      <DragOverlay>
        {activeJob ? (
          <div className="rotate-3 scale-105 shadow-2xl cursor-grabbing">
            <JobCard job={activeJob} hover={false} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

export default KanbanBoard;
