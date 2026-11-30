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
  verification: {
    google: "ERs77vdD64vebFIITBTx0sEEzeUTaMt_0awelotgQWI",
  },
  title: "Cuponoman - Colecție Coduri de Reducere",
  description: "Pachete NPM open-source cu coduri de reducere pentru cele mai populare magazine online din România. Creat de echipa Cuponoman.",
  keywords: ["coduri reducere", "cupoane", "voucher", "romania", "npm", "open source", "cod reducere", "cod promotional"],
  authors: [{ name: "Cuponoman", url: "https://cuponoman.ro" }],
  metadataBase: new URL("https://cuponoman.github.io"),
  alternates: {
    canonical: "https://cuponoman.github.io",
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: "Cuponoman - Colecție Coduri de Reducere",
    description: "Pachete NPM open-source cu coduri de reducere pentru cele mai populare magazine online din România.",
    url: "https://cuponoman.github.io",
    siteName: "Cuponoman",
    type: "website",
    locale: "ro_RO",
    images: ["/favicon.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cuponoman - Colecție Coduri de Reducere",
    description: "Pachete NPM open-source cu coduri de reducere pentru cele mai populare magazine online din România.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
