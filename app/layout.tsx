import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
 variable: "--font-outfit",
 subsets: ["latin"],
});

const inter = Inter({
 variable: "--font-inter",
 subsets: ["latin"],
});

export const metadata: Metadata = {
 title: "Dayspring Bookstores | Light for your path",
 description: "Discover life-changing books that inspire, transform, and guide your spiritual journey. Your trusted source for faith-based literature.",
};

export default function RootLayout({
 children,
}: Readonly<{
 children: React.ReactNode;
}>) {
 return (
 <html lang="en">
 <body
 className={`${outfit.variable} ${inter.variable} antialiased`}
 >
 {children}
 </body>
 </html>
 );
}
