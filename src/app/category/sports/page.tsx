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

const sportsProducts: Product[] = [
  {
    id: '1',
    name: 'Cosmic Running Shoes',
    price: 199.99,
    description: 'Advanced running shoes with quantum sole technology. Perfect for zero-gravity training and cosmic marathons.',
    category: 'Footwear',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop&crop=center',
    brand: 'StellarSports'
  },
  {
    id: '2',
    name: 'Nebula Yoga Mat',
    price: 79.99,
    description: 'Premium yoga mat with nebula-inspired design and cosmic grip technology. Find your inner space.',
    category: 'Fitness',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop&crop=center',
    brand: 'CosmicFitness'
  },
  {
    id: '3',
    name: 'Galaxy Basketball',
    price: 49.99,
    description: 'Professional basketball with galaxy print design. Perfect for cosmic basketball games and space tournaments.',
    category: 'Basketball',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=400&fit=crop&crop=center',
    brand: 'SpaceSports'
  },
  {
    id: '4',
    name: 'Asteroid Tennis Racket',
    price: 149.99,
    description: 'High-performance tennis racket with asteroid-resistant materials. Dominate the cosmic courts.',
    category: 'Tennis',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop&crop=center',
    brand: 'CosmicTennis'
  },
  {
    id: '5',
    name: 'Stellar Gym Set',
    price: 299.99,
    description: 'Complete home gym set with stellar equipment. Build cosmic strength from the comfort of your space station.',
    category: 'Gym Equipment',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=center',
    brand: 'NebulaGym'
  },
  {
    id: '6',
    name: 'Quantum Swimming Goggles',
    price: 39.99,
    description: 'Advanced swimming goggles with quantum lens technology. See clearly through cosmic waters.',
    category: 'Swimming',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&h=400&fit=crop&crop=center',
    brand: 'SpaceSwim'
  }
];

export default function SportsPage() {
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    setMounted(true);
  }, []);

  const categories = ['all', ...Array.from(new Set(sportsProducts.map(p => p.category)))];

  const handleSearch = (query: string) => {
    setSearchQuery(query.toLowerCase());
  };

  const filteredProducts = sportsProducts.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      product.name.toLowerCase().includes(searchQuery) ||
      product.description.toLowerCase().includes(searchQuery) ||
      product.category.toLowerCase().includes(searchQuery);

    return matchesCategory && matchesSearch;
  });

  if (!mounted) {
    return <Loading fullScreen={true} message="Loading cosmic sports equipment" />;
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
                SPORTS
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mt-4">
              Athletic equipment for cosmic champions
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-lg mx-auto mb-8">
            <SearchBar
              variant="cosmic"
              size="md"
              placeholder="Search sports equipment, brands, or activities..."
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
                {category === 'all' ? 'All Sports Equipment' : category}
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
                <div className="absolute top-4 right-4 bg-red-600/90 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {product.brand}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-3 py-1 bg-red-600/20 text-red-300 rounded-full text-sm font-medium">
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
            <p className="text-2xl text-gray-400">No sports equipment found in this category</p>
            <button
              onClick={() => setSelectedCategory('all')}
              className="mt-4 text-purple-300 hover:text-purple-400 font-medium"
            >
              Show all sports equipment
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
