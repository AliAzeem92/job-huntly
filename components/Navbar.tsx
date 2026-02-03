"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/public/logo/Logo-Black.png";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white border-b border-gray-100 py-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-12">
          {/* Logo Section */}
          <Link href="/">
            <Image src={logo} alt="Logo" className="rounded-full" />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/find-jobs"
              className={`font-medium transition-colors relative ${
                pathname === "/find-jobs"
                  ? "text-blue border-b-4 border-blue pb-1"
                  : "text-slate-600 hover:text-blue"
              }`}
            >
              Find Jobs
            </Link>
            <Link
              href="/browse-companies"
              className={`font-medium transition-colors relative ${
                pathname === "/browse-companies"
                  ? "text-blue border-b-4 border-blue pb-1"
                  : "text-slate-600 hover:text-blue"
              }`}
            >
              Browse Companies
            </Link>
          </div>
        </div>

        {/* Auth Buttons & Mobile Menu */}
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-blue font-bold hover:text-hoverBlue transition-colors"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="hidden sm:block px-5 py-2.5 bg-blue text-white font-bold rounded-md hover:bg-hoverBlue transition-colors"
          >
            Sign Up
          </Link>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-blue transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
        isMenuOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="px-4 py-4 bg-gray-50 border-t border-gray-100">
          <div className="flex flex-col space-y-4">
            <Link
              href="/find-jobs"
              onClick={() => setIsMenuOpen(false)}
              className={`font-medium transition-colors ${
                pathname === "/find-jobs"
                  ? "text-blue"
                  : "text-slate-600 hover:text-blue"
              }`}
            >
              Find Jobs
            </Link>
            <Link
              href="/browse-companies"
              onClick={() => setIsMenuOpen(false)}
              className={`font-medium transition-colors ${
                pathname === "/browse-companies"
                  ? "text-blue"
                  : "text-slate-600 hover:text-blue"
              }`}
            >
              Browse Companies
            </Link>
            <Link
              href="/signup"
              onClick={() => setIsMenuOpen(false)}
              className="sm:hidden px-5 py-2.5 bg-blue text-white font-bold rounded-md hover:bg-hoverBlue transition-colors text-center"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
