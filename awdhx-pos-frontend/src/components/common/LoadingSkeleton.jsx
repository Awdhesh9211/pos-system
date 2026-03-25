import { Skeleton } from '@/components/ui/skeleton';

const LoadingSkeleton = ({ rows = 3, cols = 4 }) => {
  return (
    <div className="rounded-xl border border-border overflow-hidden bg-card">
      <div className="p-4 bg-muted/50 flex gap-4">
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={i} className="h-4 flex-1" />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="p-4 border-t border-border flex gap-4">
          {Array.from({ length: cols }).map((_, j) => (
            <Skeleton key={j} className="h-4 flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
