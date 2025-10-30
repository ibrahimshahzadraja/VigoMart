'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <nav className="bg-white border-b-2 border-gray-200">
      <div className="flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-black">VigoMart</h1>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className={`text-black hover:text-gray-600 ${pathname === '/' ? 'font-semibold' : ''}`}
          >
            Home
          </Link>
          <Link
            href="/contact"
            className={`text-black hover:text-gray-600 ${pathname === '/contact' ? 'font-semibold' : ''}`}
          >
            Contact
          </Link>
          <Link
            href="/about"
            className={`text-black hover:text-gray-600 ${pathname === '/about' ? 'font-semibold' : ''}`}
          >
            About
          </Link>
          <Link
            href="/signup"
            className={`text-black hover:text-gray-600 ${pathname === '/signup' ? 'font-semibold' : ''}`}
          >
            Sign Up
          </Link>
        </div>

        {/* Desktop Search */}
        <div className="hidden md:flex items-center">
          <div className="relative">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="pl-4 pr-10 py-2 bg-gray-100 rounded-md text-sm text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-300"
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className="md:hidden flex items-center"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-6 py-4 space-y-4">
            {/* Mobile Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="What are you looking for?"
                className="w-full pl-4 pr-10 py-2 bg-gray-100 rounded-md text-sm text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-300"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
            
            {/* Mobile Navigation Links */}
            <div className="space-y-2">
              <Link
                href="/"
                className={`block py-2 text-black hover:text-gray-600 ${pathname === '/' ? 'font-semibold' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/contact"
                className={`block py-2 text-black hover:text-gray-600 ${pathname === '/contact' ? 'font-semibold' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/about"
                className={`block py-2 text-black hover:text-gray-600 ${pathname === '/about' ? 'font-semibold' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/signup"
                className={`block py-2 text-black hover:text-gray-600 ${pathname === '/signup' ? 'font-semibold' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
