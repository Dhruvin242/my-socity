"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Sidebar() {
  const pathname = usePathname();

  // Helper to determine if link is active
  // For dashboard ('/'), matched only if exactly '/'
  // For others (like '/societies'), matched if pathname starts with it
  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    // Handle specific society detail pages highlighting "Societies" nav item
    if (path === "/societies") {
      return pathname.startsWith("/societies");
    }
    return pathname.startsWith(path);
  };

  const getLinkClasses = (path: string) => {
    const active = isActive(path);
    return `flex items-center rounded-lg p-2 group transition-colors ${
      active
        ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 font-semibold"
        : "text-zinc-900 hover:bg-zinc-100 dark:text-white dark:hover:bg-zinc-800"
    }`;
  };

  const getIconClasses = (path: string) => {
    const active = isActive(path);
    return `h-5 w-5 transition duration-75 ${
      active
        ? "text-blue-600 dark:text-blue-400"
        : "text-zinc-500 group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-white"
    }`;
  };

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 bg-white dark:bg-zinc-900 rounded-lg shadow-md border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
          />
        </svg>
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-40 h-screen w-64 border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex h-full flex-col px-3 py-4">
          <div className="mb-10 flex items-center gap-2 px-2 pt-1 md:pt-0 pl-12 md:pl-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">
              SM
            </div>
            <span className="text-xl font-bold text-zinc-900 dark:text-white">
              Society Mgr
            </span>
          </div>

          <ul className="space-y-2 font-medium">
            <li>
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className={getLinkClasses("/")}
              >
                <svg
                  className={getIconClasses("/")}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
                <span className="ml-3">Dashboard</span>
              </Link>
            </li>
            <li>
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className={getLinkClasses("/societies")}
              >
                <svg
                  className={getIconClasses("/societies")}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
                <span className="ml-3">Societies</span>
              </Link>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
}
