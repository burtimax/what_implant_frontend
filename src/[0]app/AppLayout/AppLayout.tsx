import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "widgets/Sidebar";

export const AppLayout = () => {
  return (
    <>
      <div className="relative flex gap-2 px-[120px] bg-background dark:bg-black pt-5">
        <Sidebar />
        <Suspense>
          <main className="flex justify-center overflow-auto w-full max-h-screen ">
            <Outlet />
          </main>
        </Suspense>
      </div>
    </>
  );
};
