import { Suspense } from "react";
import CreateSocietyDialog from "@/app/components/CreateSocietyDialog";
import SocietyList from "@/app/components/SocietyList";
import SocietyListSkeleton from "@/app/components/SocietyListSkeleton";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 selection:bg-blue-200 dark:selection:bg-blue-900">
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-20">
        {/* Header Section */}
        <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-zinc-900 to-zinc-500 dark:from-white dark:to-zinc-500 bg-clip-text text-transparent">
              Society Management
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl text-balance">
              Streamline your residential community management with our next-gen
              platform.
            </p>
          </div>
          <div>
            <CreateSocietyDialog />
          </div>
        </header>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-200">
              Registered Societies
            </h2>
            {/* Optional: Add sort/filter controls here in future */}
          </div>

          <Suspense fallback={<SocietyListSkeleton />}>
            <SocietyList />
          </Suspense>
        </section>
      </div>
    </div>
  );
}
