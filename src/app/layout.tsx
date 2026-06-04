import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Ceinfar | Inovação e Excelência em Biotecnologia",
    template: "%s | Ceinfar"
  },
  description: "O Centro de Inovação Ceinfar é referência em pesquisa científica, desenvolvimento tecnológico e soluções biotecnológicas avançadas.",
  keywords: ["biotecnologia", "pesquisa científica", "inovação", "ciência", "tecnologia", "saúde", "ceinfar"],
  authors: [{ name: "Ceinfar Institucional" }],
  creator: "Ceinfar",
  publisher: "Ceinfar",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://ceinfar.br",
    siteName: "Ceinfar",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Ceinfar - Inovação e Excelência",
      }
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
