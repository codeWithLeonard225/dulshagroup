// app/layout.jsx
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata = {
  title: {
    default: "Dulsha Group SL | Leading Multi-Sector Investment in Sierra Leone",
    template: "%s | Dulsha Group SL",
  },
  description:
    "Dulsha Group SL is a premier diversified investment holding company in Sierra Leone, specializing in Mining, Sustainable Energy, Luxury Real Estate, Agriculture, and ESG-driven Recycling.",
  keywords: [
    "Dulsha Group SL",
    "Sierra Leone Mining Gold Diamond Iron Ore",
    "Luxury Real Estate Freetown",
    "Sustainable Agriculture West Africa",
    "Renewable Energy Sierra Leone",
    "ESG Recycling Africa",
    "Sierra Leone Investment Opportunities",
    "Dulsha Childhood Foundation",
    "Diaspora Real Estate Investment SL",
    "Agro-processing Sierra Leone",
  ],
  authors: [{ name: "Dulsha Group SL" }],
  creator: "Dulsha Group SL",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.dulshagroup.com", // Replace with your actual domain
    siteName: "Dulsha Group SL",
    title: "Dulsha Group SL | Diversified Industrial Excellence",
    description:
      "Unlocking long-term economic value in Sierra Leone through responsible mining, smart infrastructure, and sustainable energy.",
    images: [
      {
        url: "/og-image.jpg", // Create a professional 1200x630 image for link sharing
        width: 1200,
        height: 630,
        alt: "Dulsha Group SL Corporate Overview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dulsha Group SL",
    description: "Driving Sustainable Growth Across Strategic Sectors in Sierra Leone.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#05070a] text-white antialiased selection:bg-yellow-500/30 selection:text-yellow-500">
        <Navbar />
        {/* Added a min-h-screen and overflow-x-hidden to prevent layout shifts */}
        <main className="min-h-screen overflow-x-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}