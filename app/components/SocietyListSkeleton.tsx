export default function SocietyListSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="h-40 bg-zinc-200 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 animate-[shimmer_2s_infinite]"></div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between">
              <div className="h-6 w-1/3 bg-zinc-300 dark:bg-zinc-800 rounded"></div>
              <div className="h-5 w-16 bg-zinc-300 dark:bg-zinc-800 rounded"></div>
            </div>
            <div className="h-4 w-1/2 bg-zinc-300 dark:bg-zinc-800 rounded"></div>
            <div className="h-12 w-full bg-zinc-300 dark:bg-zinc-800 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
