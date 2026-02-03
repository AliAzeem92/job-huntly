import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Globe, Linkedin, Twitter } from "lucide-react";
import Image from "next/image";
import logo from "@/public/logo/Logo-White.png";

export default function Footer() {
  return (
    <footer className="bg-[#202430] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row w-full gap-8 lg:gap-0">
          {/* Logo and Description */}
          <div className="w-full lg:w-[50%]">
            <div className="mb-4">
              <Image src={logo} alt="logo" />
            </div>
            <p className="text-gray-300 text-base lg:text-lg leading-relaxed lg:w-[70%]">
              Great platform for the job seeker that passionate about startups.
              Find your dream job easier.
            </p>
          </div>

          <div className="w-full lg:w-[50%] flex flex-col sm:flex-row gap-8 sm:gap-0">
            {/* About */}
            <div className="flex-1">
              <h3 className="font-semibold mb-4">About</h3>
              <ul className="space-y-3 text-sm lg:text-md text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white">
                    Companies
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Advice
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div className="flex-1">
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-3 text-sm lg:text-md text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white">
                    Help Docs
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Guide
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Updates
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="flex-1">
              <h3 className="font-semibold mb-4">Get job notifications</h3>
              <p className="text-gray-400 text-sm lg:text-md mb-4">
                The latest job news, articles, sent to your inbox weekly.
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="flex-1 px-4 py-2 rounded bg-white border border-gray-600 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 text-sm"
                />
                <button className="px-4 sm:px-6 py-2 bg-button hover:bg-buttonHover rounded font-medium text-sm whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm lg:text-md text-center md:text-left">
            2021 © JobHuntly. All rights reserved.
          </p>
          <div className="flex gap-3 lg:gap-4">
            <Link
              href="#"
              className="bg-gray-400 hover:bg-gray-500 text-white p-2 rounded-full "
            >
              <Facebook className="w-4 h-4" />
            </Link>
            <Link
              href="#"
              className="bg-gray-400 hover:bg-gray-500 text-white p-2 rounded-full "
            >
              <Instagram className="w-4 h-4" />
            </Link>
            <Link
              href="#"
              className="bg-gray-400 hover:bg-gray-500 text-white p-2 rounded-full "
            >
              <Globe className="w-4 h-4" />
            </Link>
            <Link
              href="#"
              className="bg-gray-400 hover:bg-gray-500 text-white p-2 rounded-full "
            >
              <Linkedin className="w-4 h-4" />
            </Link>
            <Link
              href="#"
              className="bg-gray-400 hover:bg-gray-500 text-white p-2 rounded-full "
            >
              <Twitter className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
