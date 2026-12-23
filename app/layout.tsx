// import type { Metadata } from "next";
// import { Bricolage_Grotesque, Figtree } from "next/font/google";
// import Navbar from "@/components/Navbar";
// import "./globals.css";
// import Footer from "@/components/Footer";

// const bricolage = Bricolage_Grotesque({
//   subsets: ["latin"],
//   weight: ["600", "700", "800"],
//   variable: "--font-bricolage",
// });
// const figtree = Figtree({
//   subsets: ["latin"],
//   weight: ["400", "500", "600"],
//   variable: "--font-figtree",
// });

// export const metadata: Metadata = {
//   title: "Shreejee Nexus",
//   description: "Research-led insights. Connected growth.",
// };

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en" className={`${bricolage.variable} ${figtree.variable}`}>
//       <body className="bg-mist font-body text-peacock antialiased">
//         <Navbar />
//         {children}
//         <Footer/>
//       </body>
//     </html>
//   );
// }



import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-figtree",
  display: "swap",
});

const siteUrl = "https://shreejeenexus.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Shreejee Nexus | Research-Led Insights & Growth",
    template: "%s | Shreejee Nexus",
  },

  description:
    "Shreejee Nexus delivers research-led insights, strategic solutions and connected growth to help businesses make informed decisions.",

  applicationName: "Shreejee Nexus",

  keywords: [
    "Shreejee Nexus",
    "research-led insights",
    "business research",
    "strategic growth",
    "business consulting",
    "market research",
  ],

  authors: [{ name: "Shreejee Nexus" }],
  creator: "Shreejee Nexus",
  publisher: "Shreejee Nexus",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Shreejee Nexus",
    title: "Shreejee Nexus | Research-Led Insights & Growth",
    description:
      "Research-led insights. Connected growth. Discover Shreejee Nexus.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shreejee Nexus",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Shreejee Nexus | Research-Led Insights & Growth",
    description:
      "Research-led insights. Connected growth.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${figtree.variable}`}
    >
      <body className="bg-mist font-body text-peacock antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
