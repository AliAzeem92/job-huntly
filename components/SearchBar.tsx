"use client";
import React from "react";
import { Dropdown } from "@/components/ui/Dropdown";

interface SearchBarProps {
  locationOptions: Array<{ id: string; label: string; value: string }>;
  onLocationSelect?: (option: { id: string; label: string; value: string }) => void;
  onSearch?: () => void;
  className?: string;
}

export default function SearchBar({ locationOptions, onLocationSelect, onSearch, className }: SearchBarProps) {
  return (
    <div className={`bg-white p-3 sm:p-4 shadow-xl rounded-lg border border-gray-100 flex flex-col sm:flex-row gap-3 sm:gap-4 ${className || 'max-w-3xl'}`}>
      <div className="flex-1 relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg
            className="h-5 w-5 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-2 sm:py-3 border border-gray-200 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm"
          placeholder="Job title or keyword"
        />
      </div>
      <div className="flex-1 relative">
        <Dropdown
          options={locationOptions}
          placeholder="Florence, Italy"
          onSelect={onLocationSelect || ((option) => console.log(option))}
        />
      </div>
      <button 
        onClick={onSearch}
        className="bg-blue text-white font-bold py-2 sm:py-3 px-6 sm:px-8 rounded-md hover:bg-hoverBlue transition-colors text-sm sm:text-base whitespace-nowrap"
      >
        Search my job
      </button>
    </div>
  );
}