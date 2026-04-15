import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://troopod-ai.com"),
  title: "Troopod AI — Turn Any Ad Into A 4.8× Better Landing Page",
  description:
    "Upload an ad creative → Get a personalized, CRO-optimized landing page in seconds. AI-powered message matching with conversion principles applied automatically.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://troopod-ai.com",
    title: "Troopod AI — AI-Powered Landing Page Personalization",
    description:
      "Turn any ad creative into a hyper-personalized, CRO-optimized landing page instantly.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1633356122544-f134ef2944f5?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Troopod AI",
      },
    ],
  },
  keywords: [
    "landing page",
    "AI",
    "personalization",
    "CRO",
    "conversion rate optimization",
    "D2C",
    "ROAS",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans bg-[#080808] text-slate-50 overflow-x-hidden`}
        style={{ fontFamily: "var(--font-inter), sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
