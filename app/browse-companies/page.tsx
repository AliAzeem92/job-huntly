"use client";
import React from "react";
import Image from "next/image";
import PostingGraph from "@/components/PostingGraph";
import SearchBar from "@/components/SearchBar";

interface Company {
  id: number;
  name: string;
  description: string;
  jobCount: number;
  logo: string;
  tags: string[];
}

const companies: Company[] = [
  {
    id: 1,
    name: "Nomad",
    description:
      "Nomad is located in Paris, France. Nomad has generated $728,000 in sales (USD).",
    jobCount: 3,
    logo: "/jobs/latest/nomad.png",
    tags: ["Business Service"],
  },
  {
    id: 2,
    name: "Discord",
    description:
      "We'd love to work with someone like you. We care about creating a delightful experience.",
    jobCount: 3,
    logo: "/icons/discord.png",
    tags: ["Business Service"],
  },
  {
    id: 3,
    name: "Maze",
    description:
      "We're a passionate bunch working from all over the world to build the future of rapid testing together.",
    jobCount: 3,
    logo: "/jobs/latest/maze.png",
    tags: ["Business Service"],
  },
  {
    id: 4,
    name: "Udacity",
    description:
      "Udacity is a new type of online university that teaches the actual programming skills.",
    jobCount: 3,
    logo: "/jobs/latest/udacity.png",
    tags: ["Business Service"],
  },
  {
    id: 5,
    name: "Webflow",
    description:
      "Webflow is the first design and hosting platform built from the ground up for the mobile age.",
    jobCount: 3,
    logo: "/jobs/latest/webflow.png",
    tags: ["Business Service", "Technology"],
  },
  {
    id: 6,
    name: "Foundation",
    description:
      "Foundation helps creators mint and auction their digital artworks as NFTs on the Ethereum blockchain.",
    jobCount: 3,
    logo: "/icons/foundation.png",
    tags: ["Business Service", "Crypto"],
  },
];

const locationOptions = [
  { id: "1", label: "Florence, Italy", value: "florence-italy" },
  { id: "2", label: "New York, USA", value: "new-york-usa" },
  { id: "3", label: "Berlin, Germany", value: "berlin-germany" },
  { id: "4", label: "Tokyo, Japan", value: "tokyo-japan" },
  { id: "5", label: "Paris, France", value: "paris-france" },
];

export default function BrowseCompanies() {
  return (
    <div className="bg-white min-h-screen py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            <span className="text-brand-black">Find your</span>{" "}
            <span className="text-skyBlue">dream companies</span>
          </h1>
          <p className="text-slate-500 mb-8">
            Find the dream companies you dream work for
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

        {/* Recommended Companies Section */}
        <div className="mb-16">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Recommended Companies
            </h2>
            <p className="text-gray-500">
              Based on your profile, company preferences, and recent activity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((company) => (
              <div
                key={company.id}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                    <Image
                      src={company.logo}
                      alt={company.name}
                      width={48}
                      height={48}
                      className="object-contain"
                    />
                  </div>
                  <span className="text-sm text-blue-600 font-medium">
                    {company.jobCount} Jobs
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">
                  {company.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">
                  {company.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {company.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 text-xs rounded-full ${
                        tag === "Technology"
                          ? "border-2 border-blue-100 text-blue-700"
                          : tag === "Crypto"
                            ? "border-2 border-purple-100 text-purple-700"
                            : "border-2 border-yellow-100 text-yellow-700"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Start posting jobs section */}
        <PostingGraph />
      </div>
    </div>
  );
}
