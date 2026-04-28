import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Anees | AI Student & Researcher Portfolio",
  description:
    "Personal portfolio of Anees — an AI & Machine Learning student passionate about Deep Learning, NLP, and Computer Vision. Explore projects, research, and skills.",
  keywords: ["AI", "Machine Learning", "Deep Learning", "Portfolio", "Anees", "NLP", "Computer Vision"],
  authors: [{ name: "Anees" }],
  openGraph: {
    title: "Anees | AI Student & Researcher",
    description: "Explore the portfolio of Anees — AI research, ML projects, and innovative solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark scroll-smooth ${inter.variable} ${outfit.variable} ${jetbrainsMono.variable}`}>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
