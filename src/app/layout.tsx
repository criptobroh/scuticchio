import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "Scuticchio | Entretenimiento Audiovisual Premium",
    template: "%s | Scuticchio",
  },
  description:
    "Más de 30 años brindando entretenimiento audiovisual de primer nivel en Buenos Aires. DJ, eventos corporativos, streaming y más.",
  keywords: [
    "DJ Buenos Aires",
    "eventos corporativos",
    "streaming profesional",
    "audiovisual",
    "Tito Scuticchio",
    "convention support",
  ],
  authors: [{ name: "Scuticchio" }],
  creator: "Scuticchio",
  metadataBase: new URL("https://scuticchio.nocoda.ai"),
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://scuticchio.nocoda.ai",
    siteName: "Scuticchio",
    title: "Scuticchio | Entretenimiento Audiovisual Premium",
    description:
      "Más de 30 años brindando entretenimiento audiovisual de primer nivel en Buenos Aires.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Scuticchio - Entretenimiento Audiovisual",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Scuticchio | Entretenimiento Audiovisual Premium",
    description:
      "Más de 30 años brindando entretenimiento audiovisual de primer nivel en Buenos Aires.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${anton.variable} ${inter.variable} ${geistMono.variable} font-inter antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
