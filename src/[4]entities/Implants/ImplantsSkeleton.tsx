import { Skeleton } from "@heroui/react";

export const ImplantsSkeleton = () => {
  return (
    <div className="w-full max-w-64 h-[450px] rounded-lg overflow-hidden bg-white dark:bg-gray-900 shadow-sm max-h-[450px]">
      <Skeleton className="w-full max-h-64 h-full rounded-t-lg" />
      <div className="p-3">
        <Skeleton className="w-3/4 h-4 mb-2" />
        <Skeleton className="w-1/2 h-4 mb-2" />
        <Skeleton className="w-3/4 h-4 mb-2" />
        <Skeleton className="w-1/2 h-4 mb-2" />
        <Skeleton className="w-3/4 h-4 mb-2" />
        <Skeleton className="w-1/2 h-4 mb-2" />
      </div>
    </div>
  );
};
