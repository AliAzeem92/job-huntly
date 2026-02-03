"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import vodafone from "@/public/companies/vodafone.png";
import intel from "@/public/companies/intel.png";
import tesla from "@/public/companies/tesla.png";
import amd from "@/public/companies/amd.png";
import talkit from "@/public/companies/talkit.png";
import {
  Figma,
  ChartNoAxesCombined,
  Megaphone,
  Banknote,
  LaptopMinimal,
  Code,
  Building2,
  Users,
} from "lucide-react";
import JobCard from "@/components/JobCard";
import CategoryCard from "@/components/CategoryCard";
import LatestJobCard from "@/components/LatestJobCard";
import blinklist from "@/public/jobs/blinklist.png";
import canva from "@/public/jobs/canva.png";
import classpass from "@/public/jobs/classpass.png";
import dropbox from "@/public/jobs/dropbox.png";
import godaddy from "@/public/jobs/godaddy.png";
import pitch from "@/public/jobs/pitch.png";
import revolut from "@/public/jobs/revolut.png";
import twitter from "@/public/jobs/twitter.png";
import maze from "@/public/jobs/latest/maze.png";
import netlify from "@/public/jobs/latest/netlify.png";
import nomad from "@/public/jobs/latest/nomad.png";
import packer from "@/public/jobs/latest/packer.png";
import terraform from "@/public/jobs/latest/terraform-enterprise.png";
import udacity from "@/public/jobs/latest/udacity.png";
import webflow from "@/public/jobs/latest/webflow.png";
import PostingGraph from "@/components/PostingGraph";
import SearchBar from "@/components/SearchBar";

const locationOptions = [
  { id: "1", label: "Florence, Italy", value: "florence-italy" },
  { id: "2", label: "New York, USA", value: "new-york-usa" },
  { id: "3", label: "Berlin, Germany", value: "berlin-germany" },
  { id: "4", label: "Tokyo, Japan", value: "tokyo-japan" },
  { id: "5", label: "Paris, France", value: "paris-france" },
];

export default function Home() {
  return (
    <div className="">
      {/* Hero Section */}
      <section className="bg-[#F8F8FD] py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl max-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-brand-black leading-tight mb-6">
              Discover <br />
              more than <br />
              <span className="text-skyBlue">5000+ Jobs</span>
            </h1>
            <p className="text-xl text-brand-black mb-10 max-w-2xl opacity-50">
              Great platform for the job seeker that searching for new career
              heights and passionate about startups.
            </p>

            <SearchBar
              locationOptions={locationOptions}
              onLocationSelect={(option) => console.log(option)}
              onSearch={() => console.log("Search clicked")}
            />

            <div className="mt-8 text-brand-black text-sm">
              Popular:{" "}
              <span className="font-medium text-brand-black">
                UI Designer, UX Researcher, Android, Admin
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Companies Section (Placeholder) */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-gray-100">
        <h2 className="text-lg text-brand-black opacity-50 mb-8">
          Companies we helped grow
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6 lg:gap-8 items-center justify-items-center">
          {/* Logos Placeholders */}
          <Image src={vodafone} alt="Vodafone" />
          <Image src={intel} alt="Intel" />
          <Image src={tesla} alt="Tesla" />
          <Image src={amd} alt="AMD" />
          <Image src={talkit} alt="Talkit" />
        </div>
      </section>

      {/* Explore by category */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black">
            Explore by <span className="text-skyBlue">category</span>
          </h2>
          <Link
            href="/find-jobs"
            className="hidden md:flex items-center gap-2 text-blue font-medium hover:text-hoverBlue transition-colors"
          >
            Show all jobs
            <svg
              className="w-5 h-5"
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
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <CategoryCard
            title="Design"
            jobCount={235}
            icon={<Figma className="w-10 h-10" />}
          />
          <CategoryCard
            title="Sales"
            jobCount={756}
            icon={<ChartNoAxesCombined className="w-10 h-10" />}
          />
          <CategoryCard
            title="Marketing"
            jobCount={140}
            icon={<Megaphone className="w-10 h-10" />}
          />
          <CategoryCard
            title="Finance"
            jobCount={325}
            icon={<Banknote className="w-10 h-10" />}
          />
          <CategoryCard
            title="Technology"
            jobCount={436}
            icon={<LaptopMinimal className="w-10 h-10" />}
          />
          <CategoryCard
            title="Engineering"
            jobCount={542}
            icon={<Code className="w-10 h-10" />}
          />
          <CategoryCard
            title="Business"
            jobCount={211}
            icon={<Building2 className="w-10 h-10" />}
          />
          <CategoryCard
            title="Human Resource"
            jobCount={346}
            icon={<Users className="w-10 h-10" />}
          />
        </div>
      </section>

      {/* Featured jobs section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black">
            Featured <span className="text-skyBlue">jobs</span>
          </h2>
          <Link
            href="/find-jobs"
            className="hidden md:flex items-center gap-2 text-blue font-medium hover:text-hoverBlue transition-colors"
          >
            Show all jobs
            <svg
              className="w-5 h-5"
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
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <JobCard
            src={revolut}
            alt="revolut"
            title="Email Marketing"
            status="Full Time"
            company="Revolut"
            location="Madrid, Spain"
            description="Revolut is looking for Email Marketing to help team ma..."
            tags={["Marketing", "Design"]}
          />
          <JobCard
            src={dropbox}
            alt="dropbox"
            title="Brand Designer"
            status="Full Time"
            company="Dropbox"
            location="San Francisco, US"
            description="Dropbox is looking for Brand Designer to help the team t..."
            tags={["Design", "Business"]}
          />
          <JobCard
            src={pitch}
            alt="pitch"
            title="Email Marketing"
            status="Full Time"
            company="Pitch"
            location="Berlin, Germany"
            description="Pitch is looking for Customer Manager to join marketing t..."
            tags={["Marketing"]}
          />
          <JobCard
            src={blinklist}
            alt="blinklist"
            title="Visual Designer"
            status="Full Time"
            company="Blinkist"
            location="Granada, Spain"
            description="Blinkist is looking for Visual Designer to help team desi..."
            tags={["Design"]}
          />
          <JobCard
            src={classpass}
            alt="classpass"
            title="Product Designer"
            status="Full Time"
            company="ClassPass"
            location="Manchester, UK"
            description="ClassPass is looking for Product Designer to help us..."
            tags={["Marketing", "Design"]}
          />
          <JobCard
            src={canva}
            alt="canva"
            title="Lead Designer"
            status="Full Time"
            company="Canva"
            location="Ontario, Canada"
            description="Canva is looking for Lead Engineer to help develop n..."
            tags={["Design", "Business"]}
          />
          <JobCard
            src={godaddy}
            alt="godaddy"
            title="Brand Strategist"
            status="Full Time"
            company="GoDaddy"
            location="Marseille, France"
            description="GoDaddy is looking for Brand Strategist to join the team..."
            tags={["Marketing"]}
          />
          <JobCard
            src={twitter}
            alt="twitter"
            title="Data Analyst"
            status="Full Time"
            company="Twitter"
            location="San Diego, US"
            description="Twitter is looking for Data Analyst to help team desi..."
            tags={["Technology"]}
          />
        </div>

        {/* Start posting jobs section */}
        <PostingGraph />
      </section>

      {/* Latest jobs open section */}
      <section className="bg-[#F8F8FD] py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-black">
              Latest <span className="text-skyBlue">jobs open</span>
            </h2>
            <Link
              href="/find-jobs"
              className="hidden md:flex items-center gap-2 text-blue font-medium hover:text-hoverBlue transition-colors"
            >
              Show all jobs
              <svg
                className="w-5 h-5"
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
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <LatestJobCard
              src={nomad}
              alt="nomad"
              title="Social Media Assistant"
              company="Nomad"
              location="Paris, France"
              status="Full-Time"
              tags={["Marketing", "Design"]}
            />
            <LatestJobCard
              src={dropbox}
              alt="dropbox"
              title="Brand Designer"
              company="Dropbox"
              location="San Francisco, USA"
              status="Full-Time"
              tags={["Marketing", "Design"]}
            />
            <LatestJobCard
              src={terraform}
              alt="terraform"
              title="Interactive Developer"
              company="Terraform"
              location="Hamburg, Germany"
              status="Full-Time"
              tags={["Marketing", "Design"]}
            />
            <LatestJobCard
              src={packer}
              alt="packer"
              title="HR Manager"
              company="Packer"
              location="Lucern, Switzerland"
              status="Full-Time"
              tags={["Marketing", "Design"]}
            />
            <LatestJobCard
              src={netlify}
              alt="netlify"
              title="Social Media Assistant"
              company="Netlify"
              location="Paris, France"
              status="Full-Time"
              tags={["Marketing", "Design"]}
            />
            <LatestJobCard
              src={maze}
              alt="maze"
              title="Brand Designer"
              company="Maze"
              location="San Francisco, USA"
              status="Full-Time"
              tags={["Marketing", "Design"]}
            />
            <LatestJobCard
              src={udacity}
              alt="udacity"
              title="Interactive Developer"
              company="Udacity"
              location="Hamburg, Germany"
              status="Full-Time"
              tags={["Marketing", "Design"]}
            />
            <LatestJobCard
              src={webflow}
              alt="webflow"
              title="HR Manager"
              company="Webflow"
              location="Lucern, Switzerland"
              status="Full-Time"
              tags={["Marketing", "Design"]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
