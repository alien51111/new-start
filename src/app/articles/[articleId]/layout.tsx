
export default async function RootLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<{articleId: string}>;
}) {
    // const resolvedParams = await params; // Available if needed for dynamic content

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Cosmic Articles
                </h1>
                <div className="backdrop-blur-sm bg-white/5 border border-purple-500/20 rounded-2xl p-8">
                    {children}
                </div>
            </div>
        </div>
    );
}