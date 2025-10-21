"use client";
import {useRouter} from "next/navigation";
import { useState, useEffect } from "react";
import Loading from "../../components/Loading";
import SearchBar from "../../components/SearchBar";

// Search handler for order page
const handleOrderSearch = (query: string) => {
  console.log('Order search:', query);
  // In a real app, this would search products available for ordering
};

export default function Page(){
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    const handleClick = () => {
        setIsLoading(true);
        setTimeout(() => {
            console.log("your order has been placed");
            router.push("/");
        }, 2000);
    };

    if (isLoading) {
        return <Loading fullScreen={true} message="Processing cosmic order" />;
    }

    return(
        <div className="min-h-screen flex items-center justify-center p-6">
            <div className="max-w-md w-full text-center space-y-8">
                {/* Search Bar for Order Page */}
                <div className="max-w-sm mx-auto mb-6">
                    <SearchBar
                        variant="cosmic"
                        size="sm"
                        placeholder="Search products to order..."
                        onSearch={handleOrderSearch}
                    />
                </div>

                <div className="backdrop-blur-sm bg-white/5 border border-purple-500/20 rounded-2xl p-8">
                    <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                        Place Your Cosmic Order
                    </h1>

                    <div className="space-y-4 mb-8">
                        <div className="flex justify-between items-center py-3 border-b border-purple-500/20">
                            <span className="text-gray-300">Nebula Navigator Pro</span>
                            <span className="text-purple-300 font-semibold">$1,299.99</span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-purple-500/20">
                            <span className="text-gray-300">Quantum Tax</span>
                            <span className="text-purple-300 font-semibold">$129.99</span>
                        </div>
                        <div className="flex justify-between items-center py-3 text-xl font-bold">
                            <span className="text-white">Total</span>
                            <span className="text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text">$1,429.98</span>
                        </div>
                    </div>

                    <button
                        onClick={handleClick}
                        className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/25"
                    >
                        Confirm Cosmic Purchase
                    </button>
                </div>
            </div>
        </div>
    )
}