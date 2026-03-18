import Image from 'next/image';
import Link from 'next/link';
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 border-t border-gray-300">
      
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-5 gap-10">
        {/* Company Info */}
        <div className="md:col-span-1">
          <Link href="/" className="flex items-center mb-4">
            <Image
              src="https://res.cloudinary.com/dejkd5he6/image/upload/v1762335485/capitalist_johns_landscape-02_1_ofvpm2.png"
              alt="Capitalist Johns Logo"
              width={32}
              height={32}
              className="w-8 h-8 rounded-full"
            />
            <span className="nav-logo-text text-brand-primary ml-2">
              Capitalist <span className="nav-logo-text-bold">Johns</span>
            </span>
          </Link>

          <ul className="space-y-1 text-sm">
            <li className="footer-list-item">info@capitalistjohns.com</li>
            <li className="footer-list-item">+265 889 99 55 88</li>
            <li className="footer-list-item mt-3">
              ESCOM House <br />
              9 Haile Selassie Road <br />
              BLANTYRE <br />
              MALAWI
            </li>
          </ul>
        </div>

        {/* Company - Aligned with Nav */}
        <div>
          <h3 className="footer-section-heading mb-4">COMPANY</h3>
          <ul className="space-y-3">
            <li className="footer-list-item"><Link href="/about" className="hover:text-brand-primary transition-colors">About Us</Link></li>
            <li className="footer-list-item"><Link href="/case-studies" className="hover:text-brand-primary transition-colors">Case Studies</Link></li>
            <li className="footer-list-item"><Link href="/contact" className="hover:text-brand-primary transition-colors">Contact</Link></li>
            <li className="footer-list-item"><Link href="/faq" className="hover:text-brand-primary transition-colors">FAQ</Link></li>
          </ul>
        </div>

        {/* Services - Aligned with Nav */}
        <div>
          <h3 className="footer-section-heading mb-4">SERVICES</h3>
          <ul className="space-y-3">
            <li className="footer-list-item"><Link href="/services" className="hover:text-brand-primary transition-colors">All Services</Link></li>
            <li className="footer-list-item"><Link href="/services#startup" className="hover:text-brand-primary transition-colors">Startup Capital Strategy</Link></li>
            <li className="footer-list-item"><Link href="/services#growth" className="hover:text-brand-primary transition-colors">Growth & Scale</Link></li>
            <li className="footer-list-item"><Link href="/services#design" className="hover:text-brand-primary transition-colors">Human-Centered Design</Link></li>
          </ul>
        </div>

        {/* Platform - Aligned with Nav */}
        <div>
          <h3 className="footer-section-heading mb-4">PLATFORM</h3>
          <ul className="space-y-3">
            <li className="footer-list-item"><Link href="/biz-wizard" className="hover:text-brand-primary transition-colors">Biz Wizard Overview</Link></li>
            <li className="footer-list-item"><Link href="/biz-wizard#features" className="hover:text-brand-primary transition-colors">Platform Features</Link></li>
          </ul>
        </div>

        {/* Resources - Aligned with Nav */}
        <div>
          <h3 className="footer-section-heading mb-4">RESOURCES</h3>
          <ul className="space-y-3">
            <li className="footer-list-item"><Link href="/resources" className="hover:text-brand-primary transition-colors">Blog & Articles</Link></li>
           
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-300"></div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
          <p>© 2026 Capitalist Johns Limited. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="underline hover:text-gray-900">Privacy Policy</Link>
            <Link href="/terms" className="underline hover:text-gray-900">Terms of Service</Link>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex gap-6 mt-6 md:mt-0 text-gray-700">
          <Link href="https://linkedin.com" target="_blank" className="hover:text-blue-700 transition-colors">
            <FaLinkedinIn size={20} />
          </Link>
          <Link href="https://twitter.com" target="_blank" className="hover:text-gray-900 transition-colors">
            <RxCross2 size={20} />
          </Link>
          <Link href="https://facebook.com" target="_blank" className="hover:text-blue-600 transition-colors">
            <FaFacebookF size={20} />
          </Link>
        </div>
      </div>
    </footer>
  );
}