const Skeleton = ({ className = '', count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`bg-surface-raised rounded-lg animate-shimmer ${className}`}
        />
      ))}
    </>
  );
};

export const CardSkeleton = () => (
  <div className="glass rounded-xl p-5 space-y-3">
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-3 w-1/2" />
    <Skeleton className="h-3 w-2/3" />
    <div className="flex gap-2 mt-4">
      <Skeleton className="h-6 w-16 rounded-md" />
      <Skeleton className="h-6 w-20 rounded-md" />
    </div>
  </div>
);

export const StatSkeleton = () => (
  <div className="glass rounded-xl p-5 space-y-2">
    <Skeleton className="h-3 w-24" />
    <Skeleton className="h-8 w-16" />
  </div>
);

export default Skeleton;
