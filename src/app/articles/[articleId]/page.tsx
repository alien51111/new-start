"use client";
import Link from "next/link";
import{use} from "react";
import SearchBar from "../../../components/SearchBar";

// Search handler for articles page
const handleArticleSearch = (query: string) => {
  console.log('Article search:', query);
  // In a real app, this would search through articles or navigate to search results
};
export default function NewsArticle({
    params, searchParams
}:{
    params: Promise<{articleId: string}>
    searchParams: Promise<{lang?: "en" | "es" | "fr"}>
}){
    // const { articleId } = use(params); // Available if needed for dynamic content
    // Hardcode to "breaking-news" for now
    const displayId = "breaking-news";
    const {lang="en"} = use(searchParams);
    return(
        <div className="space-y-6">
            {/* Search Bar for Articles */}
            <div className="max-w-md mx-auto">
                <SearchBar
                    variant="minimal"
                    size="md"
                    placeholder="Search articles..."
                    className="mb-4"
                    onSearch={handleArticleSearch}
                />
            </div>

            <div className="text-center">
                <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Cosmic News Article
                </h1>
                <p className="text-gray-300 mb-6">Article ID: {displayId} | Language: {lang}</p>

                <div className="backdrop-blur-sm bg-white/5 border border-purple-500/20 rounded-2xl p-8 text-left">
                    <h2 className="text-2xl font-semibold text-white mb-4">Breaking Cosmic News</h2>
                    <p className="text-gray-300 leading-relaxed mb-6">
                        Discover the latest breakthroughs in cosmic technology and space exploration.
                        Our articles cover everything from quantum navigation to interstellar communication systems.
                    </p>

                    <div className="flex justify-center space-x-4">
                        <Link href={`/articles/${displayId}?lang=en`} className="px-4 py-2 bg-purple-600/20 text-purple-300 rounded-full hover:bg-purple-600/30 transition-colors">
                            English
                        </Link>
                        <Link href={`/articles/${displayId}?lang=fr`} className="px-4 py-2 bg-blue-600/20 text-blue-300 rounded-full hover:bg-blue-600/30 transition-colors">
                            French
                        </Link>
                        <Link href={`/articles/${displayId}?lang=es`} className="px-4 py-2 bg-purple-600/20 text-purple-300 rounded-full hover:bg-purple-600/30 transition-colors">
                            Spanish
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}