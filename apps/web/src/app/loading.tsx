import { SkeletonCard, SkeletonTable } from '@/components/ui/FeedbackSystem';

export default function Loading() {
  return (
    <div className="max-w-6xl mx-auto space-y-6" aria-label="Loading view">
      <SkeletonCard lines={2} />
      <SkeletonTable rows={5} />
    </div>
  );
}
