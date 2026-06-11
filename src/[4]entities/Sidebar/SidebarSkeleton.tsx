const Skeleton: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div
    className={`animate-pulse bg-gray-200 dark:bg-gray-700 rounded ${className}`}
  ></div>
);

export const SidebarSkeleton = () => {
  return (
    <aside className="w-[400px] max-h-screen overflow-y-auto border border-divider rounded-lg text-black dark:text-white flex flex-col px-4 py-6">
      <h2 className="text-xl mb-4">Фильтры</h2>
      {Array.from({ length: 10 }).map((_, index) => (
        <div key={index} className="mb-4">
          <Skeleton className="h-4 w-24 mb-2" />
          <Skeleton className="h-10 w-full" />
        </div>
      ))}
    </aside>
  );
};
