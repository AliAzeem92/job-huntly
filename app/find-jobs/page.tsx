"use client";
import React, { useState } from "react";
import { ChevronDown, Grid, List } from "lucide-react";
import nomad from "@/public/jobs/latest/nomad.png";
import maze from "@/public/jobs/latest/maze.png";
import netlify from "@/public/jobs/latest/netlify.png";
import packer from "@/public/jobs/latest/packer.png";
import terraformEnterprise from "@/public/jobs/latest/terraform-enterprise.png";
import udacity from "@/public/jobs/latest/udacity.png";
import webflow from "@/public/jobs/latest/webflow.png";
import Image, { StaticImageData } from "next/image";
import SearchBar from "@/components/SearchBar";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  tags: string[];
  applied: number;
  capacity: number;
  logo: StaticImageData | string;
  alt: string;
}

const jobs: Job[] = [
  {
    id: 1,
    title: "Social Media Assistant",
    company: "Nomad",
    location: "Paris, France",
    type: "Full-Time",
    tags: ["Marketing", "Design"],
    applied: 5,
    capacity: 10,
    logo: nomad,
    alt: "nomad",
  },
  {
    id: 2,
    title: "Brand Designer",
    company: "Dropbox",
    location: "San Francisco, USA",
    type: "Full-Time",
    tags: ["Marketing", "Design"],
    applied: 2,
    capacity: 10,
    logo: maze,
    alt: "maze",
  },
  {
    id: 3,
    title: "Interactive Developer",
    company: "Terraform",
    location: "Hamburg, Germany",
    type: "Full-Time",
    tags: ["Marketing", "Design"],
    applied: 8,
    capacity: 12,
    logo: netlify,
    alt: "netlify",
  },
  {
    id: 4,
    title: "Email Marketing",
    company: "Revolut",
    location: "Madrid, Spain",
    type: "Full-Time",
    tags: ["Marketing", "Design"],
    applied: 0,
    capacity: 10,
    logo: packer,
    alt: "packer",
  },
  {
    id: 5,
    title: "Lead Engineer",
    company: "Canva",
    location: "Ankara, Turkey",
    type: "Full-Time",
    tags: ["Marketing", "Design"],
    applied: 5,
    capacity: 10,
    logo: terraformEnterprise,
    alt: "terraformEnterprise",
  },
  {
    id: 6,
    title: "Product Designer",
    company: "ClassPass",
    location: "Berlin, Germany",
    type: "Full-Time",
    tags: ["Marketing", "Design"],
    applied: 5,
    capacity: 10,
    logo: udacity,
    alt: "udacity",
  },
  {
    id: 7,
    title: "Customer Manager",
    company: "Pitch",
    location: "Berlin, Germany",
    type: "Full-Time",
    tags: ["Marketing", "Design"],
    applied: 5,
    capacity: 10,
    logo: webflow,
    alt: "webflow",
  },
];

const locationOptions = [
  { id: "1", label: "Florence, Italy", value: "florence-italy" },
  { id: "2", label: "New York, USA", value: "new-york-usa" },
  { id: "3", label: "Berlin, Germany", value: "berlin-germany" },
  { id: "4", label: "Tokyo, Japan", value: "tokyo-japan" },
  { id: "5", label: "Paris, France", value: "paris-france" },
];

export default function FindJobs() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [currentPage, setCurrentPage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    employment: ["Full-time"],
    categories: ["Business", "Technology"],
    jobLevel: ["Director"],
    salaryRange: ["$3000 or above"],
  });

  const jobsPerPage = 5;
  const totalPages = Math.ceil(jobs.length / jobsPerPage);
  const currentJobs = jobs.slice(
    currentPage * jobsPerPage,
    (currentPage + 1) * jobsPerPage,
  );

  const handlePageChange = (page: number) => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentPage(page);
      setIsAnimating(false);
    }, 150);
  };

  const toggleFilter = (
    category: keyof typeof selectedFilters,
    value: string,
  ) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter((item) => item !== value)
        : [...prev[category], value],
    }));
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-center mx-auto mb-10 text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            <span className="text-brand-black">Find your</span>{" "}
            <span className="text-skyBlue">dream job</span>
          </h1>
          <p className="text-slate-500 mb-8">
            Find your next career at companies like HubSpot, Nike, and Dropbox
          </p>
          <div className="flex justify-center">
            <SearchBar
              locationOptions={locationOptions}
              onLocationSelect={(option) => console.log(option)}
              onSearch={() => console.log("Search clicked")}
              className="w-4xl"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="w-full lg:w-80 bg-white rounded-lg p-6 h-fit">
            {/* Type of Employment */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">
                  Type of Employment
                </h3>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              <div className="space-y-3">
                {[
                  "Full-time (3)",
                  "Part-Time (5)",
                  "Remote (2)",
                  "Internship (24)",
                  "Contract (3)",
                ].map((item) => {
                  const [type, count] = item.split(" (");
                  const isSelected = selectedFilters.employment.includes(type);
                  return (
                    <label
                      key={item}
                      className="flex items-center cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleFilter("employment", type)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="ml-3 text-sm text-gray-700">
                        {type} ({count.replace(")", "")})
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Categories */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Categories</h3>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              <div className="space-y-3">
                {[
                  "Design (24)",
                  "Sales (3)",
                  "Marketing (3)",
                  "Business (3)",
                  "Human Resource (6)",
                  "Finance (4)",
                  "Engineering (4)",
                  "Technology (5)",
                ].map((item) => {
                  const [category, count] = item.split(" (");
                  const isSelected =
                    selectedFilters.categories.includes(category);
                  return (
                    <label
                      key={item}
                      className="flex items-center cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleFilter("categories", category)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="ml-3 text-sm text-gray-700">
                        {category} ({count.replace(")", "")})
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Job Level */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Job Level</h3>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              <div className="space-y-3">
                {[
                  "Entry Level (57)",
                  "Mid Level (3)",
                  "Senior Level (5)",
                  "Director (12)",
                  "VP or Above (8)",
                ].map((item) => {
                  const [level, count] = item.split(" (");
                  const isSelected = selectedFilters.jobLevel.includes(level);
                  return (
                    <label
                      key={item}
                      className="flex items-center cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleFilter("jobLevel", level)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="ml-3 text-sm text-gray-700">
                        {level} ({count.replace(")", "")})
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Salary Range */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Salary Range</h3>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              <div className="space-y-3">
                {[
                  "$700 - $1000 (4)",
                  "$100 - $1500 (6)",
                  "$1500 - $2000 (10)",
                  "$3000 or above (4)",
                ].map((item) => {
                  const [range, count] = item.split(" (");
                  const isSelected =
                    selectedFilters.salaryRange.includes(range);
                  return (
                    <label
                      key={item}
                      className="flex items-center cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleFilter("salaryRange", range)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="ml-3 text-sm text-gray-700">
                        {range} ({count.replace(")", "")})
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 lg:ml-0">
            {/* Header */}
            <div className="mb-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">All Jobs</h2>
                  <p className="text-gray-500">Showing {jobs.length} results</p>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">Sort by:</span>
                    <select className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Most relevant</option>
                      <option>Newest</option>
                      <option>Salary</option>
                    </select>
                  </div>
                  <div className="flex border border-gray-300 rounded-md">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 ${viewMode === "grid" ? "bg-blue-50 text-blue-600" : "text-gray-400"}`}
                    >
                      <Grid className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 ${viewMode === "list" ? "bg-blue-50 text-blue-600" : "text-gray-400"}`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Job Cards */}
            <div className="space-y-4 min-h-[600px]">
              {!isAnimating &&
                currentJobs.map((job, index) => (
                  <div
                    key={`${job.id}-${currentPage}`}
                    className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-md transition-all duration-300 opacity-0  animate-slideIn ml-0"
                    style={{
                      animationDelay: `${index * 100}ms`,
                      animationFillMode: "forwards",
                    }}
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-shrink-0">
                          <Image
                            src={job.logo}
                            alt={job.alt}
                            width={48}
                            height={48}
                            className="rounded-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {job.title}
                          </h3>
                          <p className="text-gray-600 mb-2">
                            {job.company} • {job.location}
                          </p>
                          <div className="flex flex-wrap gap-2 mb-3">
                            <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                              {job.type}
                            </span>
                            {job.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 bg-yellow-100 text-yellow-700 text-sm rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <p className="text-sm text-gray-500">
                          <span className="font-medium">
                            {job.applied} applied
                          </span>{" "}
                          of {job.capacity} capacity
                        </p>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition-colors w-full sm:w-auto">
                          Apply
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-8">
              <button
                onClick={() => handlePageChange(Math.max(0, currentPage - 1))}
                disabled={currentPage === 0}
                className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50"
              >
                <ChevronDown className="w-4 h-4 rotate-90" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => handlePageChange(i)}
                  className={`px-3 py-2 rounded-md text-sm ${
                    i === currentPage
                      ? "bg-blue-600 text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() =>
                  handlePageChange(Math.min(totalPages - 1, currentPage + 1))
                }
                disabled={currentPage === totalPages - 1}
                className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50"
              >
                <ChevronDown className="w-4 h-4 -rotate-90" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
