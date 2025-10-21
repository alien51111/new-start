"use client";

import Link from "next/link";
import Logo from "../components/Logo";
import SearchBar from "../components/SearchBar";
import HamburgerMenu from "../components/HamburgerMenu";

// Simple search handler for home page
const handleHomeSearch = (query: string) => {
  console.log('Home search:', query);
  // In a real app, this would navigate to search results or filter content
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="backdrop-blur-md bg-black/20 border-b border-purple-500/20 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-4">
              {/* Hamburger Menu */}
              <HamburgerMenu />
              <Link href="/">
                <Logo size="md" animated={true} />
              </Link>
            </div>
            <div className="hidden md:flex space-x-6">
              <Link href="/products" className="text-white hover:text-purple-300 transition-colors duration-300 font-medium">
                Products
              </Link>
              <Link href="/register" className="text-white hover:text-purple-300 transition-colors duration-300 font-medium">
                Sign Up
              </Link>
              <Link href="/login" className="text-white hover:text-purple-300 transition-colors duration-300 font-medium">
                Login
              </Link>
            </div>
          </div>

          {/* Departments Navigation */}
          <div className="hidden lg:flex justify-center space-x-8 py-4 border-t border-purple-500/10">
            <Link href="/category/clothing" className="text-gray-300 hover:text-purple-300 transition-colors duration-300 text-sm font-medium">
              Clothing
            </Link>
            <Link href="/category/electronics" className="text-gray-300 hover:text-purple-300 transition-colors duration-300 text-sm font-medium">
              Electronics
            </Link>
            <Link href="/category/home" className="text-gray-300 hover:text-purple-300 transition-colors duration-300 text-sm font-medium">
              Home & Kitchen
            </Link>
            <Link href="/category/beauty" className="text-gray-300 hover:text-purple-300 transition-colors duration-300 text-sm font-medium">
              Beauty
            </Link>
            <Link href="/category/books" className="text-gray-300 hover:text-purple-300 transition-colors duration-300 text-sm font-medium">
              Books
            </Link>
            <Link href="/category/sports" className="text-gray-300 hover:text-purple-300 transition-colors duration-300 text-sm font-medium">
              Sports
            </Link>
            <Link href="/category/automotive" className="text-gray-300 hover:text-purple-300 transition-colors duration-300 text-sm font-medium">
              Automotive
            </Link>
            <Link href="/category/toys" className="text-gray-300 hover:text-purple-300 transition-colors duration-300 text-sm font-medium">
              Toys
            </Link>
          </div>

          {/* Search Bar for Home Page */}
          <div className="max-w-md mx-auto">
            <SearchBar
              variant="hero"
              size="md"
              placeholder="Search cosmic products..."
              className="shadow-xl"
              onSearch={handleHomeSearch}
            />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
              COSMIC
            </span>
            <br />
            <span className="text-white text-4xl md:text-6xl">
              PRODUCTS
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover extraordinary products from across the galaxy.
            <br />
            <span className="text-purple-300">Premium quality</span> meets <span className="text-blue-300">cosmic innovation</span>.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/products"
              className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25"
            >
              <span className="relative z-10">Explore Products</span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>

            <Link
              href="/register"
              className="px-8 py-4 border-2 border-purple-400 text-purple-300 font-semibold rounded-full hover:bg-purple-400 hover:text-black transition-all duration-300"
            >
              Join the Cosmos
            </Link>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Why Choose Cosmic Store?
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl backdrop-blur-sm bg-white/5 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-2xl">
                🚀
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">Lightning Fast</h3>
              <p className="text-gray-300">Experience blazing-fast delivery across the galaxy with our quantum shipping technology.</p>
            </div>

            <div className="text-center p-8 rounded-2xl backdrop-blur-sm bg-white/5 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-2xl">
                ⭐
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">Premium Quality</h3>
              <p className="text-gray-300">Every product is crafted with stellar materials and undergoes rigorous cosmic testing.</p>
            </div>

            <div className="text-center p-8 rounded-2xl backdrop-blur-sm bg-white/5 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-2xl">
                💫
              </div>
              <h3 className="text-xl font-semibold mb-4 text-white">Cosmic Support</h3>
              <p className="text-gray-300">Our interstellar support team is available 24/7 to help you navigate any cosmic queries.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
