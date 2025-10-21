"use client";

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { useState, useEffect } from 'react';

// Define the product type and cosmic products data (same as in products page)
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

interface ProductPageProps {
  params: {
    productsid: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const { productsid } = params;
  const [mounted, setMounted] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Find the product by ID
  const product = cosmicProducts.find(p => p.id === productsid);

  // If product not found, return 404
  if (!product) {
    notFound();
  }

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        {/* Back Navigation */}
        <div className="mb-8">
          <Link
            href="/products"
            className="inline-flex items-center text-purple-300 hover:text-purple-400 transition-colors duration-300 font-medium"
          >
            ← Back to Products
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Product Image/Icon */}
          <div className="text-center">
            <div className="w-64 h-64 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 backdrop-blur-sm border border-purple-500/20 flex items-center justify-center">
              <span className="text-9xl">{product.image}</span>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="px-4 py-2 bg-purple-600/20 text-purple-300 rounded-full text-sm font-medium">
                  {product.category}
                </span>
                <div className="flex items-center space-x-1">
                  <span className="text-yellow-400 text-lg">⭐</span>
                  <span className="text-white font-medium">{product.rating}</span>
                </div>
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                {product.name}
              </h1>

              <p className="text-xl text-gray-300 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Price and Purchase */}
            <div className="backdrop-blur-sm bg-white/5 rounded-2xl p-8 border border-purple-500/20">
              <div className="flex items-center justify-between mb-6">
                <span className="text-4xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text">
                  ${product.price}
                </span>
                <span className="text-sm text-gray-400">per unit</span>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 mb-6">
                <label className="text-white font-medium">Quantity:</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full bg-purple-600/20 text-purple-300 hover:bg-purple-600/40 transition-colors flex items-center justify-center"
                  >
                    −
                  </button>
                  <span className="text-xl font-semibold text-white min-w-[3rem] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-full bg-purple-600/20 text-purple-300 hover:bg-purple-600/40 transition-colors flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-purple-500/20">
                <span className="text-lg text-gray-300">Total:</span>
                <span className="text-3xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text">
                  ${(product.price * quantity).toFixed(2)}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button className="flex-1 py-4 px-8 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/25">
                  Add to Cart - ${(product.price * quantity).toFixed(2)}
                </button>
                <button className="px-8 py-4 border-2 border-purple-400 text-purple-300 font-semibold rounded-full hover:bg-purple-400 hover:text-black transition-all duration-300">
                  Buy Now
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 rounded-2xl backdrop-blur-sm bg-white/5 border border-purple-500/20">
                <div className="text-3xl mb-3">🚀</div>
                <h3 className="font-semibold text-white mb-2">Quantum Speed</h3>
                <p className="text-sm text-gray-300">Instant activation and response times</p>
              </div>

              <div className="text-center p-6 rounded-2xl backdrop-blur-sm bg-white/5 border border-blue-500/20">
                <div className="text-3xl mb-3">⭐</div>
                <h3 className="font-semibold text-white mb-2">Premium Quality</h3>
                <p className="text-sm text-gray-300">Tested in extreme cosmic conditions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}