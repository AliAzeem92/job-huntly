import Image, { StaticImageData } from "next/image";
import React from "react";

interface LatestJobCardProps {
  src: StaticImageData | string;
  alt: string;
  title: string;
  company: string;
  location: string;
  status: string;
  tags: string[];
}

export default function LatestJobCard({
  src,
  alt,
  title,
  company,
  location,
  status,
  tags,
}: LatestJobCardProps) {
  const getTagColor = (tag: string) => {
    switch (tag.toLowerCase()) {
      case "marketing":
        return "bg-orange-100 text-orange-600";
      case "design":
        return "bg-blue-100 text-blue-600";
      case "technology":
        return "bg-red-100 text-red-600";
      case "business":
        return "bg-purple-100 text-purple-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getStatusColor = () => {
    return "bg-green-100 text-green-600";
  };

  return (
    <div className="bg-white border border-gray-200 rounded p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg flex items-center justify-center overflow-hidden">
          <Image src={src} alt={alt} className="w-full h-full object-contain" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg text-brand-black mb-1">{title}</h3>
          <p className="text-sm text-gray-500 mb-3">
            {company} • {location}
          </p>
          <div className="flex flex-wrap gap-2">
            <span
              className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm ${getStatusColor()}`}
            >
              {status}
            </span>
            {tags.map((tag, index) => (
              <span
                key={index}
                className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm ${getTagColor(tag)}`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
