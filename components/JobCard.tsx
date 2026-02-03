import Image, { StaticImageData } from "next/image";
import React from "react";

interface JobCardProps {
  src: StaticImageData | string;
  alt: string;
  title: string;
  company: string;
  location: string;
  description: string;
  tags: string[];
  status: string;
}

export default function JobCard({
  src,
  alt,
  title,
  company,
  location,
  description,
  tags,
  status,
}: JobCardProps) {
  const getTagColor = (tag: string) => {
    switch (tag.toLowerCase()) {
      case "marketing":
        return "bg-orange-100 text-orange-600";
      case "design":
        return "bg-blue-100 text-blue-600";
      case "business":
        return "bg-purple-100 text-purple-600";
      case "technology":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div>
          <Image src={src} alt={alt} />
        </div>
        <div className="text-blue border px-3 py-1 rounded text-sm font-medium">
          {status}
        </div>
      </div>
      <div>
        <h3 className="font-bold text-lg text-brand-black">{title}</h3>
        <p className="text-sm text-gray-500">
          {company} • {location}
        </p>
      </div>
      <p className="text-[#7C8493] text-md my-4 ">{description}</p>
      <div className="flex gap-2">
        {tags.map((tag, index) => (
          <span
            key={index}
            className={`px-3 py-1 rounded-full text-sm ${getTagColor(tag)}`}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
