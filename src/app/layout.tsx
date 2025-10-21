import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
// Logo component is used in individual pages, not in root layout

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cosmic Store - Premium Space Technology",
  description: "Discover cutting-edge cosmic technology and products from across the galaxy. Premium quality meets interstellar innovation.",
  keywords: ["cosmic", "space", "technology", "premium", "products", "galaxy"],
  authors: [{ name: "Cosmic Store" }],
  openGraph: {
    title: "Cosmic Store - Premium Space Technology",
    description: "Discover cutting-edge cosmic technology and products from across the galaxy.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
