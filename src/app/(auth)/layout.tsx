"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Logo from "../../components/Logo";
import SearchBar from "../../components/SearchBar";

// Search handler for auth layout
const handleAuthSearch = (query: string) => {
  console.log('Auth search:', query);
  // In a real app, this would search help articles or support documentation
};

interface AuthLayoutProps {
  children: React.ReactNode;
}

const navLinks = [
    {name: "Register", href: "/register"},
    {name: "Login", href: "/login"},
    {name: "Forgot Password", href: "/forgot-password"},
];

export default function AuthLayout({ children }: AuthLayoutProps) {
    const pathname = usePathname();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Use pathname only after component is mounted to prevent hydration mismatch
    // During SSR, use a default path that won't match any nav links
    const currentPath = mounted ? pathname : "/__ssr__";

    return (
      <div className="min-h-screen flex flex-col">
        {/* Navigation */}
        <nav className="backdrop-blur-md bg-black/20 border-b border-purple-500/20 p-6">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <Link href="/" className="hover:scale-105 transition-transform duration-300">
              <Logo size="md" animated={true} />
            </Link>
            <div className="flex space-x-8">
              <Link href="/" className="text-gray-300 hover:text-purple-300 transition-colors duration-300 font-medium">
                ← Home
              </Link>
            </div>
          </div>
        </nav>

        {/* Search Bar for Auth Pages */}
        <div className="max-w-md mx-auto px-6 py-4">
          <SearchBar
            variant="clean"
            size="sm"
            placeholder="Search help and support..."
            onSearch={handleAuthSearch}
          />
        </div>

        {/* Auth Navigation Tabs */}
        <div className="backdrop-blur-md bg-black/10 border-b border-purple-500/10">
          <div className="max-w-4xl mx-auto px-6">
            <nav className="flex space-x-8">
              {navLinks.map((link) => {
                const isActive =
                currentPath === link.href ||
                (currentPath.startsWith(link.href) && link.href !== "/");
                return (
                  <Link
                    className={`py-4 px-2 font-medium transition-all duration-300 relative ${
                      isActive
                        ? "text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text"
                        : "text-gray-400 hover:text-purple-300"
                    }`}
                    href={link.href}
                    key={link.name}
                  >
                    {link.name}
                    {isActive && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400"></div>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="w-full max-w-md">
            {children}
          </div>
        </main>
      </div>
    );
  }