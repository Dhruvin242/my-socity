import Link from "next/link";
import { getSocieties } from "@/app/services/societyService";

export default async function SocietyList() {
  const societies = await getSocieties();

  if (societies.length === 0) {
    return (
      <div className="text-center py-12 text-zinc-500 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700">
        <p>No societies found. Create one to get started!</p>
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      {societies.map((society) => (
        <Link
          key={society.id}
          href={`/societies/${society.id}`}
          className="group block bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 hover:border-blue-500/30 hover:shadow-lg dark:hover:shadow-blue-500/10 transition-all duration-300 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {society.name}
            </h3>
            <span className="text-xs font-mono text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded">
              #{society.id}
            </span>
          </div>

          <p className="flex items-center text-sm text-zinc-500 dark:text-zinc-400 mb-3">
            <svg
              className="w-4 h-4 mr-1.5 opacity-70"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              ></path>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              ></path>
            </svg>
            {society.address}
          </p>

          {society.description && (
            <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed mb-4">
              {society.description}
            </p>
          )}

          <div className="flex items-center justify-between text-xs text-zinc-400 pt-4 border-t border-zinc-100 dark:border-zinc-800 mt-2">
            <span>
              Created {new Date(society.createdAt).toLocaleDateString()}
            </span>
            <span className="text-blue-600 dark:text-blue-400 font-medium group-hover:underline">
              View Details &rarr;
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
