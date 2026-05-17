import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useJobs, useUpdateJobStatus, useCreateJob } from '../hooks/useJobs';
import KanbanBoard from '../components/jobs/KanbanBoard';
import Modal from '../components/ui/Modal';
import JobForm from '../components/jobs/JobForm';
import Button from '../components/ui/Button';

const KanbanView = () => {
  const { data, isLoading } = useJobs();
  const updateStatus = useUpdateJobStatus();
  const createJob = useCreateJob();
  
  const [activeId, setActiveId] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [initialStatus, setInitialStatus] = useState('Saved');

  // Optimistic UI updates handled by dnd-kit visually, 
  // backend sync happens onDragEnd
  const handleDragStart = useCallback((event) => {
    setActiveId(event.active.id);
  }, []);

  const handleDragEnd = useCallback(
    async (event) => {
      const { active, over } = event;
      setActiveId(null);

      if (!over) return;

      const activeId = active.id;
      const overId = over.id;

      // Find the dragged job and target column
      const activeData = active.data.current;
      const overData = over.data.current;

      const targetStatus = overData?.type === 'Column' 
        ? overData.status 
        : overData?.job?.status;

      if (targetStatus && activeData?.job?.status !== targetStatus) {
        await updateStatus.mutateAsync({ id: activeId, status: targetStatus });
      }
    },
    [updateStatus]
  );

  const openAddModal = (status = 'Saved') => {
    setInitialStatus(status);
    setIsAddModalOpen(true);
  };

  const handleAddJob = async (formData) => {
    await createJob.mutateAsync(formData);
    setIsAddModalOpen(false);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center justify-between mb-6 shrink-0">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">Kanban Board</h1>
          <p className="text-sm text-slate-400">Drag and drop to update application status.</p>
        </div>
        <Button onClick={() => openAddModal()} icon={Plus}>
          Add Job
        </Button>
      </div>

      <div className="flex-1 min-h-0">
        {isLoading ? (
          <div className="h-full flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <KanbanBoard
            jobs={data?.jobs || []}
            activeId={activeId}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onAddClick={openAddModal}
            onJobClick={(job) => {
              // Usually we'd navigate to detail page or open a drawer
              window.location.href = `/jobs/${job._id}`;
            }}
          />
        )}
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Job Application"
      >
        <JobForm
          initialData={{ status: initialStatus }}
          onSubmit={handleAddJob}
          onCancel={() => setIsAddModalOpen(false)}
          isLoading={createJob.isPending}
        />
      </Modal>
    </div>
  );
};

export default KanbanView;
