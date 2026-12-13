import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Toghrul Aliyev | ML & AI Engineer Portfolio",
  description:
    "Portfolio of Toghrul Aliyev, ML / AI engineer and Data Science student at BEU × INHA University: computer vision research, Kaggle competitions, time-series ML, LLM agents and shipped team products.",
  icons: {
    icon: [
      { url: "/Arch_Logo.jpeg", sizes: "32x32", type: "image/jpeg" },
    ],
    shortcut: "/Arch_Logo.jpeg",
    apple: [
      { url: "/Arch_Logo.jpeg", sizes: "180x180", type: "image/jpeg" },
    ],
  },
  keywords: [
    "Toghrul Aliyev",
    "Toghrul Aliyev AI",
    "Toğrul Əliyev",
    "AI Engineer Azerbaijan",
    "Machine Learning Engineer Baku",
    "Computer Vision",
    "LLM agents",
    "Kaggle",
    "Deep Learning",
    "Python",
    "Data Science",
  ],
  verification: {
    google: "cXfOMfwGfzvsJSe3vGvVVbp3qScxp93gvES4B3npl6A",
  },
  openGraph: {
    title: "Toghrul Aliyev | ML & AI Engineer Portfolio",
    images: ['https://github.com/aliyev-toghrul.png'],
    description:
      "ML / AI engineer and Data Science student: computer vision, time-series ML, LLM agents, Kaggle competitions.",
    url: "https://toghrulaliyev.vercel.app",
    siteName: "Toghrul Aliyev Portfolio",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Toghrul Aliyev",
  alternateName: "Toğrul Əliyev",
  jobTitle: "ML / AI Engineer",
  url: "https://toghrulaliyev.vercel.app",
  sameAs: [
    "https://www.linkedin.com/in/aliyevtoghrul",
    "https://github.com/aliyev-toghrul",
    "https://www.kaggle.com/toghrulaliyev",
  ],
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Baku Engineering University - Inha University",
  },
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Large Language Models (LLM)",
    "Computer Vision",
    "Time-Series Forecasting",
    "Deep Learning",
    "Python",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
