'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import Loading from '../../../components/Loading';
import Logo from '../../../components/Logo';
import SearchBar from '../../../components/SearchBar';
import HamburgerMenu from '../../../components/HamburgerMenu';

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  rating: number;
  image: string;
  brand: string;
}

const automotiveProducts: Product[] = [
  {
    id: '1',
    name: 'Cosmic Car Charger',
    price: 89.99,
    description: 'Advanced car charger with quantum charging technology. Power your devices with cosmic energy.',
    category: 'Electronics',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=400&h=400&fit=crop&crop=center',
    brand: 'StellarAuto'
  },
  {
    id: '2',
    name: 'Nebula Car Seat Covers',
    price: 149.99,
    description: 'Premium car seat covers with nebula-inspired design. Protect your seats with cosmic style.',
    category: 'Interior',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop&crop=center',
    brand: 'CosmicInterior'
  },
  {
    id: '3',
    name: 'Galaxy Dashboard Camera',
    price: 199.99,
    description: 'High-definition dashboard camera with galaxy night vision. Record your cosmic journeys.',
    category: 'Safety',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=400&h=400&fit=crop&crop=center',
    brand: 'SpaceSafety'
  },
  {
    id: '4',
    name: 'Asteroid Floor Mats',
    price: 79.99,
    description: 'Durable floor mats with asteroid-resistant materials. Keep your car clean from cosmic debris.',
    category: 'Interior',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop&crop=center',
    brand: 'CosmicMats'
  },
  {
    id: '5',
    name: 'Stellar Air Freshener',
    price: 19.99,
    description: 'Long-lasting air freshener with stellar fragrance. Keep your car smelling like the cosmos.',
    category: 'Accessories',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=400&h=400&fit=crop&crop=center',
    brand: 'SpaceFragrance'
  },
  {
    id: '6',
    name: 'Quantum Tire Pressure Monitor',
    price: 129.99,
    description: 'Smart tire pressure monitoring system with quantum sensors. Monitor your cosmic vehicle health.',
    category: 'Electronics',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=400&h=400&fit=crop&crop=center',
    brand: 'CosmicTech'
  }
];

export default function AutomotivePage() {
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    setMounted(true);
  }, []);

  const categories = ['all', ...Array.from(new Set(automotiveProducts.map(p => p.category)))];

  const handleSearch = (query: string) => {
    setSearchQuery(query.toLowerCase());
  };

  const filteredProducts = automotiveProducts.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      product.name.toLowerCase().includes(searchQuery) ||
      product.description.toLowerCase().includes(searchQuery) ||
      product.category.toLowerCase().includes(searchQuery);

    return matchesCategory && matchesSearch;
  });

  if (!mounted) {
    return <Loading fullScreen={true} message="Loading cosmic automotive accessories" />;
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

          {/* Title Section */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                AUTOMOTIVE
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mt-4">
              Accessories for your cosmic vehicle
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-lg mx-auto mb-8">
            <SearchBar
              variant="cosmic"
              size="md"
              placeholder="Search automotive accessories, brands, or features..."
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
                {category === 'all' ? 'All Automotive' : category}
              </button>
            ))}
          </div>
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
              {/* Product Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 bg-gray-600/90 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {product.brand}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-3 py-1 bg-gray-600/20 text-gray-300 rounded-full text-sm font-medium">
                    {product.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-400">⭐</span>
                    <span className="text-white text-sm">{product.rating}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                  {product.name}
                </h3>

                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {product.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text">
                    ${product.price}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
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
            <p className="text-2xl text-gray-400">No automotive accessories found in this category</p>
            <button
              onClick={() => setSelectedCategory('all')}
              className="mt-4 text-purple-300 hover:text-purple-400 font-medium"
            >
              Show all automotive accessories
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
