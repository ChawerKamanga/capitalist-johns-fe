"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronDown, X, Menu } from 'lucide-react';

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-sm relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="https://res.cloudinary.com/dejkd5he6/image/upload/v1762335485/capitalist_johns_landscape-02_1_ofvpm2.png"
              alt="Capitalist Johns Logo"
              width={32}
              height={32}
              className="w-8 h-8 rounded-full"
              priority
            />
            <span className="nav-logo-text text-brand-primary">
              Capitalist <span className="nav-logo-text-bold">Johns</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/about" className={`nav-link text-gray-700 hover:text-gray-900 hover:underline transition-colors ${pathname === '/about' ? 'underline text-gray-900' : ''}`}>
              About
            </Link>
            <Link href="/services" className={`nav-link text-gray-700 hover:text-gray-900 hover:underline transition-colors ${pathname === '/services' ? 'underline text-gray-900' : ''}`}>
              Services
            </Link>
            <Link href="/biz-wizard" className={`nav-link text-gray-700 hover:text-gray-900 hover:underline transition-colors ${pathname === '/biz-wizard' ? 'underline text-gray-900' : ''}`}>
              Biz Wizard
            </Link>
            <Link href="/case-studies" className={`nav-link text-gray-700 hover:text-gray-900 hover:underline transition-colors ${pathname === '/case-studies' ? 'underline text-gray-900' : ''}`}>
              Case Studies
            </Link>
            <Link href="/resources" className={`nav-link text-gray-700 hover:text-gray-900 hover:underline transition-colors ${pathname === '/resources' ? 'underline text-gray-900' : ''}`}>
              Resources
            </Link>
            <Link href="/contact" className={`nav-link text-gray-700 hover:text-gray-900 hover:underline transition-colors ${pathname === '/contact' ? 'underline text-gray-900' : ''}`}>
              Contact
            </Link>
            <Link href="/faq" className={`nav-link text-gray-700 hover:text-gray-900 hover:underline transition-colors ${pathname === '/faq' ? 'underline text-gray-900' : ''}`}>
              FAQ
            </Link>
            <button className="nav-btn-call bg-brand-primary text-white hover:bg-brand-primary-hover transition-colors border-brand-primary">
              Book a Discovery Call
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 text-gray-700 hover:text-gray-900 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div 
          className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg transition-all duration-300 ease-in-out z-50 ${
            isMobileMenuOpen 
              ? 'max-h-screen opacity-100 visible' 
              : 'max-h-0 opacity-0 invisible overflow-hidden'
          }`}
        >
          <div className="px-4 py-6 space-y-4">
            <Link 
              href="/about" 
              className={`block nav-link text-gray-700 hover:text-gray-900 hover:underline py-2 transition-colors ${pathname === '/about' ? 'underline text-gray-900' : ''}`}
              onClick={closeMobileMenu}
            >
              About
            </Link>
            <Link 
              href="/services" 
              className={`block nav-link text-gray-700 hover:text-gray-900 hover:underline py-2 transition-colors ${pathname === '/services' ? 'underline text-gray-900' : ''}`}
              onClick={closeMobileMenu}
            >
              Services
            </Link>
            <Link 
              href="/biz-wizard" 
              className={`block nav-link text-gray-700 hover:text-gray-900 hover:underline py-2 transition-colors ${pathname === '/biz-wizard' ? 'underline text-gray-900' : ''}`}
              onClick={closeMobileMenu}
            >
              Biz Wizard
            </Link>
            <Link 
              href="/case-studies" 
              className={`block nav-link text-gray-700 hover:text-gray-900 hover:underline py-2 transition-colors ${pathname === '/case-studies' ? 'underline text-gray-900' : ''}`}
              onClick={closeMobileMenu}
            >
              Case Studies
            </Link>
            <Link 
              href="/resources" 
              className={`block nav-link text-gray-700 hover:text-gray-900 hover:underline py-2 transition-colors ${pathname === '/resources' ? 'underline text-gray-900' : ''}`}
              onClick={closeMobileMenu}
            >
              Resources
            </Link>

            <Link 
              href="/contact" 
              className={`block nav-link text-gray-700 hover:text-gray-900 hover:underline py-2 transition-colors ${pathname === '/contact' ? 'underline text-gray-900' : ''}`}
              onClick={closeMobileMenu}
            >
              Contact
            </Link>
            <Link 
              href="/faq" 
              className={`block nav-link text-gray-700 hover:text-gray-900 hover:underline py-2 transition-colors ${pathname === '/faq' ? 'underline text-gray-900' : ''}`}
              onClick={closeMobileMenu}
            >
              FAQ
            </Link>
            
            {/* Mobile CTA Button */}
            <button 
              className="w-full nav-btn-call bg-brand-primary text-white hover:bg-brand-primary-hover transition-colors border-brand-primary mt-4"
              onClick={closeMobileMenu}
            >
              Book a Discovery Call
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
