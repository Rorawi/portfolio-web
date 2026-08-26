import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Winifred Asante | UX Engineer & Frontend Engineer who writes code",
  description:
    "UX Engineer & Frontend Engineer specializing in crafting engaging user experiences and responsive interfaces.",
  openGraph: {
    title: "Winifred Asante | Portfolio",
    description: "UX Engineer & Frontend Engineer who writes code",
    url: "https://winifredasante.com",
    siteName: "Winifred Asante",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Winifred Asante's Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased bg-[#E6E9EF] text-[#1A1D23] selection:bg-[#1A1D23] selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
