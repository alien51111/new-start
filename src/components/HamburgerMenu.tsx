'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    setIsOpen(false);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={toggleMenu}
        className="md:hidden flex flex-col justify-center items-center w-10 h-10 space-y-1.5 group backdrop-blur-sm bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-all duration-300"
        aria-label="Toggle menu"
      >
        <div className={`w-6 h-0.5 bg-gradient-to-r from-white to-purple-200 transition-all duration-300 ${mounted && isOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
        <div className={`w-6 h-0.5 bg-gradient-to-r from-white to-purple-200 transition-all duration-300 ${mounted && isOpen ? 'opacity-0' : ''}`}></div>
        <div className={`w-6 h-0.5 bg-gradient-to-r from-white to-purple-200 transition-all duration-300 ${mounted && isOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
      </button>

      {/* Desktop Menu Button */}
      <button
        onClick={toggleMenu}
        className="hidden md:flex flex-col justify-center items-center w-10 h-10 space-y-1.5 group cursor-pointer backdrop-blur-sm bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 hover:border-purple-300/50 transition-all duration-300"
        aria-label="Toggle menu"
      >
        <div className="w-6 h-0.5 bg-gradient-to-r from-white to-purple-200 group-hover:from-purple-300 group-hover:to-blue-300 transition-all duration-300"></div>
        <div className="w-6 h-0.5 bg-gradient-to-r from-white to-purple-200 group-hover:from-purple-300 group-hover:to-blue-300 transition-all duration-300"></div>
        <div className="w-6 h-0.5 bg-gradient-to-r from-white to-purple-200 group-hover:from-purple-300 group-hover:to-blue-300 transition-all duration-300"></div>
      </button>

      {/* Overlay */}
      {mounted && (
        <div 
          className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={closeMenu}
        ></div>
      )}

      {/* Menu Panel */}
      {mounted && (
        <div className={`fixed top-0 left-0 w-96 lg:w-[28rem] xl:w-[32rem] h-screen bg-gradient-to-b from-black/95 to-purple-900/95 backdrop-blur-xl border-r border-purple-500/20 z-50 transform transition-all duration-300 ease-out ${
          isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}>
        
          {/* Menu Header */}
          <div className="flex items-center justify-between p-6 border-b border-purple-500/20">
            <h2 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Menu
            </h2>
            <button
              onClick={closeMenu}
              className="text-white hover:text-purple-300 transition-colors duration-300 text-2xl"
            >
              ×
            </button>
          </div>

          {/* Menu Content */}
          <div className="p-8 space-y-10 overflow-y-auto h-full pb-20">
            
            {/* Section 1: Trending */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-6 border-l-4 border-purple-500 pl-6 bg-gradient-to-r from-purple-500/10 to-transparent py-3 rounded-r-lg">
                Trending
              </h3>
              <ul className="space-y-4">
                <li>
                  <Link href="/trending/best-sellers" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-3 px-6 rounded-xl hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-purple-500/30">
                    <span className="text-lg font-medium">Best Sellers</span>
                    <p className="text-sm text-gray-400 mt-1">Top-rated cosmic products</p>
                  </Link>
                </li>
                <li>
                  <Link href="/trending/new-releases" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-3 px-6 rounded-xl hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-purple-500/30">
                    <span className="text-lg font-medium">New Releases</span>
                    <p className="text-sm text-gray-400 mt-1">Latest cosmic innovations</p>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Section 2: Digital Content & Devices */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-6 border-l-4 border-blue-500 pl-6 bg-gradient-to-r from-blue-500/10 to-transparent py-3 rounded-r-lg">
                Digital Content & Devices
              </h3>
              <ul className="space-y-4">
                <li>
                  <Link href="/digital/ebooks" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-3 px-6 rounded-xl hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-blue-500/30">
                    <span className="text-lg font-medium">E-books & Digital Books</span>
                    <p className="text-sm text-gray-400 mt-1">Digital reading experiences</p>
                  </Link>
                </li>
                <li>
                  <Link href="/digital/tablets" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-3 px-6 rounded-xl hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-blue-500/30">
                    <span className="text-lg font-medium">Tablets & E-readers</span>
                    <p className="text-sm text-gray-400 mt-1">Portable cosmic devices</p>
                  </Link>
                </li>
                <li>
                  <Link href="/digital/software" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-3 px-6 rounded-xl hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-blue-500/30">
                    <span className="text-lg font-medium">Software & Apps</span>
                    <p className="text-sm text-gray-400 mt-1">Cosmic applications</p>
                  </Link>
                </li>
                <li>
                  <Link href="/digital/gaming" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-3 px-6 rounded-xl hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-blue-500/30">
                    <span className="text-lg font-medium">Gaming Accessories</span>
                    <p className="text-sm text-gray-400 mt-1">Interstellar gaming gear</p>
                  </Link>
                </li>
                <li>
                  <Link href="/digital/audio" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-3 px-6 rounded-xl hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-blue-500/30">
                    <span className="text-lg font-medium">Audio Devices</span>
                    <p className="text-sm text-gray-400 mt-1">Cosmic sound systems</p>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Section 3: Shop By Department */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 border-l-4 border-green-500 pl-4 bg-gradient-to-r from-green-500/10 to-transparent py-2 rounded-r-lg">
                Shop By Department
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/category/clothing" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-2 px-4 rounded-lg hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-green-500/30">
                    <span className="text-base font-medium">Clothing & Fashion</span>
                    <p className="text-sm text-gray-400">Cosmic style & apparel</p>
                  </Link>
                </li>
                <li>
                  <Link href="/category/shoes" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-2 px-4 rounded-lg hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-green-500/30">
                    <span className="text-base font-medium">Shoes & Footwear</span>
                    <p className="text-sm text-gray-400">Interstellar footwear</p>
                  </Link>
                </li>
                <li>
                  <Link href="/category/jewelry" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-2 px-4 rounded-lg hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-green-500/30">
                    <span className="text-base font-medium">Jewelry & Accessories</span>
                    <p className="text-sm text-gray-400">Stellar accessories</p>
                  </Link>
                </li>
                <li>
                  <Link href="/category/home" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-2 px-4 rounded-lg hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-green-500/30">
                    <span className="text-base font-medium">Home & Kitchen</span>
                    <p className="text-sm text-gray-400">Cosmic home essentials</p>
                  </Link>
                </li>
                <li>
                  <Link href="/category/beauty" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-2 px-4 rounded-lg hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-green-500/30">
                    <span className="text-base font-medium">Beauty & Personal Care</span>
                    <p className="text-sm text-gray-400">Galactic beauty products</p>
                  </Link>
                </li>
                <li>
                  <Link href="/category/electronics" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-2 px-4 rounded-lg hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-green-500/30">
                    <span className="text-base font-medium">Electronics & Gadgets</span>
                    <p className="text-sm text-gray-400">Advanced cosmic tech</p>
                  </Link>
                </li>
                <li>
                  <Link href="/category/books" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-2 px-4 rounded-lg hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-green-500/30">
                    <span className="text-base font-medium">Books & Media</span>
                    <p className="text-sm text-gray-400">Knowledge from the stars</p>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Section 4: Help & Settings */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 border-l-4 border-yellow-500 pl-4 bg-gradient-to-r from-yellow-500/10 to-transparent py-2 rounded-r-lg">
                Help & Settings
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/account" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-2 px-4 rounded-lg hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-yellow-500/30">
                    <span className="text-base font-medium">Your Account</span>
                    <p className="text-sm text-gray-400">Manage your cosmic profile</p>
                  </Link>
                </li>
                <li>
                  <div className="text-gray-300 py-2 px-4 rounded-lg cursor-pointer hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-yellow-500/30 transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-base font-medium">Language</span>
                        <p className="text-sm text-gray-400">English (US)</p>
                      </div>
                      <span className="text-sm text-gray-400">↓</span>
                    </div>
                  </div>
                </li>
                <li>
                  <Link href="/login" onClick={closeMenu} className="text-gray-300 hover:text-purple-300 transition-all duration-300 block py-2 px-4 rounded-lg hover:bg-white/10 hover:backdrop-blur-sm border border-transparent hover:border-yellow-500/30">
                    <span className="text-base font-medium">Sign In</span>
                    <p className="text-sm text-gray-400">Access your cosmic account</p>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
}