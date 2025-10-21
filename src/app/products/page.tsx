"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import Loading from '../../components/Loading';
import Logo from '../../components/Logo';
import SearchBar from '../../components/SearchBar';
import HamburgerMenu from '../../components/HamburgerMenu';

// Define the product type and cosmic products data
interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  rating: number;
  image: string;
}

const cosmicProducts: Product[] = [
  {
    id: '1',
    name: 'Nebula Navigator Pro',
    price: 1299.99,
    description: 'Advanced navigation device that uses quantum positioning to guide you through wormholes and asteroid fields. Features real-time cosmic weather updates and gravitational field mapping.',
    category: 'Navigation',
    rating: 4.9,
    image: '🧭'
  },
  {
    id: '2',
    name: 'Quantum Communicator X7',
    price: 899.99,
    description: 'Instantaneous communication device that transcends light-speed barriers. Send messages across galaxies with zero latency using entangled particle technology.',
    category: 'Communication',
    rating: 4.8,
    image: '📡'
  },
  {
    id: '3',
    name: 'Stellar Soundwave Headphones',
    price: 349.99,
    description: 'Immerse yourself in cosmic frequencies with these wireless headphones. Features noise cancellation that blocks out black hole radiation and enhances pulsar rhythms.',
    category: 'Audio',
    rating: 4.7,
    image: '🎧'
  },
  {
    id: '4',
    name: 'Plasma Shield Generator',
    price: 2499.99,
    description: 'Personal force field generator that creates a protective plasma bubble. Defends against micrometeorites, solar flares, and other stellar hazards.',
    category: 'Protection',
    rating: 4.9,
    image: '🛡️'
  },
  {
    id: '5',
    name: 'Astro-Meditation Pod',
    price: 1799.99,
    description: 'Zero-gravity meditation chamber that simulates the peaceful void of deep space. Includes neural links for enhanced cosmic consciousness experiences.',
    category: 'Wellness',
    rating: 4.6,
    image: '🧘'
  },
  {
    id: '6',
    name: 'Dark Matter Collector',
    price: 4599.99,
    description: 'Revolutionary device that harvests and stores dark matter for energy production. Powers entire space stations for decades on a single collection cycle.',
    category: 'Energy',
    rating: 4.9,
    image: '⚡'
  }
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const categories = ['all', ...Array.from(new Set(cosmicProducts.map(p => p.category)))];

  const handleSearch = (query: string) => {
    setSearchQuery(query.toLowerCase());
  };

  const filteredProducts = cosmicProducts.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      product.name.toLowerCase().includes(searchQuery) ||
      product.description.toLowerCase().includes(searchQuery) ||
      product.category.toLowerCase().includes(searchQuery);

    return matchesCategory && matchesSearch;
  });

  if (!mounted) {
    return <Loading fullScreen={true} message="Loading cosmic products" />;
  }

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="text-center mb-8">
          {/* Navigation Bar */}
          <div className="flex items-center justify-between mb-6 p-4 backdrop-blur-md bg-black/20 border border-purple-500/20 rounded-2xl">
            <div className="flex items-center space-x-4">
              <HamburgerMenu />
              <Link href="/">
                <Logo size="md" animated={true} className="hover:scale-110 transition-transform duration-300" />
              </Link>
            </div>
            <div className="hidden md:flex space-x-6">
              <Link href="/" className="text-white hover:text-purple-300 transition-colors duration-300 font-medium">
                Home
              </Link>
              <Link href="/products" className="text-purple-300 font-medium">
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

          {/* Title Section */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                PRODUCTS
              </span>
            </h1>
          </div>

          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover cutting-edge technology from across the universe
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-lg mx-auto mb-8">
          <SearchBar
            variant="cosmic"
            size="md"
            placeholder="Search products, categories, or descriptions..."
            onSearch={handleSearch}
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-purple-500/20'
              }`}
            >
              {category === 'all' ? 'All Products' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group relative overflow-hidden rounded-2xl backdrop-blur-sm bg-white/5 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105"
            >
              {/* Product Card */}
              <div className="p-8">
                {/* Product Icon */}
                <div className="text-6xl mb-6 text-center group-hover:scale-110 transition-transform duration-300">
                  {product.image}
                </div>

                {/* Product Info */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm font-medium">
                      {product.category}
                    </span>
                    <div className="flex items-center space-x-1">
                      <span className="text-yellow-400">⭐</span>
                      <span className="text-white text-sm">{product.rating}</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text">
                      ${product.price}
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <Link
                  href={`/products/${product.id}`}
                  className="w-full block text-center py-3 px-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/25"
                >
                  Explore Cosmos →
                </Link>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-400">No products found in this category</p>
            <button
              onClick={() => setSelectedCategory('all')}
              className="mt-4 text-purple-300 hover:text-purple-400 font-medium"
            >
              Show all products
            </button>
          </div>
        )}
      </div>
    </div>
  );
}