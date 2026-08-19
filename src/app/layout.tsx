import "./globals.css";
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import { LanguageProvider } from "@/context/LanguageContext";

const serifFont = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

const sansFont = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TicoTico Costa Rica | Ultra-Luxury Vacation Villas & Eco-Reserves",
  description:
    "Experience unexcelled Costa Rican luxury. Private beachfront estates, rainforest sanctuaries, personal concierge, private chefs, and custom eco-adventures.",
  keywords: [
    "Costa Rica Luxury Villas",
    "Papagayo Vacation Rental",
    "Manuel Antonio Luxury Stays",
    "TicoTico Costa Rica",
    "Eco Luxury Resorts",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serifFont.variable} ${sansFont.variable} scroll-smooth`}>
      <body className="bg-[#FAF8F3] text-[#1E1E1E] font-sans antialiased selection:bg-[#C89B3C] selection:text-[#06352A] min-h-screen flex flex-col justify-between">
        <LanguageProvider>
          <LoadingScreen />
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
