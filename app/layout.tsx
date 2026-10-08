import type { Metadata } from "next";
import "./globals.css";
import { DM_Sans } from "next/font/google";

const dmsans = DM_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Winifred Asante | UX & Frontend Engineer",
  description: "UX & Frontend Engineer specializing in crafting engaging user experiences and beautiful, responsive interfaces with a focus on user-centered design.",  
  openGraph: {
    title: "Winifred Asante | UX & Frontend Engineer",
    description: "Crafting engaging user experiences and beautiful, responsive interfaces with a focus on user-centered design and seamless interactivity.",
    url: "https://winifredasante.com",
    siteName: "Winifred Asante",
    images: [
      {
        url: "https://winifredasante.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FWini2.cadc254a.jpg&w=3840&q=75",
        width: 1200,
        height: 630,
        alt: "Winifred Asante - UX & Frontend Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Winifred Asante | UX & Frontend Engineer",
    description: "Crafting engaging user experiences and beautiful, responsive interfaces.", 
    images: [
      {
        url: "https://winifredasante.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FWini2.cadc254a.jpg&w=3840&q=75",
        width: 1200,
        height: 630,
        alt: "Winifred Asante - UX & Frontend Engineer",
      },
    ],}

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmsans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
