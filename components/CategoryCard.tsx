import React from "react";
import Link from "next/link";

interface CategoryCardProps {
  title: string;
  jobCount: number;
  icon: React.ReactNode;
}

export default function CategoryCard({
  title,
  jobCount,
  icon,
}: CategoryCardProps) {
  return (
    <Link
      href={`/find-jobs?category=${title}`}
      className="group block p-8 border rounded-lg transition-all duration-300 bg-white border-gray-200 hover:border-blue text-brand-black hover:shadow-lg"
    >
      <div className="mb-8 text-button">{icon}</div>
      <h3 className="text-2xl font-bold mb-3 text-brand-black">{title}</h3>
      <div className="flex items-center justify-between text-lg text-slate-400 group-hover:text-slate-900">
        <span>{jobCount} jobs available</span>
        <svg
          className="w-6 h-6 transform transition-transform group-hover:translate-x-1 text-brand-black"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>
      </div>
    </Link>
  );
}
