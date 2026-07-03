import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import SmoothScroll from "./components/SmoothScroll";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shoe World | Crafted for Performance. Designed for the Future.",
  description: "Experience the evolution of footwear engineering. A premium, high-performance running shoe built layer-by-layer for comfort, durability, and innovation.",
  keywords: ["Shoe World", "Premium Footwear", "Running Shoes", "Athletic Innovation", "Shoe Engineering"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geist.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full bg-[#050505] text-white flex flex-col font-sans">
        <CartProvider>
          <SmoothScroll>
            <Navbar />
            {children}
          </SmoothScroll>
        </CartProvider>
      </body>
    </html>
  );
}



