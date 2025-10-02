import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maximilian Menninga | Full-Stack Developer",
  description: "Portfolio showcasing full-stack cloud applications built with Next.js and AWS",
  keywords: ["Next.js", "AWS", "Full-Stack Developer", "Cloud Architecture", "TypeScript"],
  authors: [{ name: "Maximilian Menninga" }],
  openGraph: {
    title: "Maximilian Menninga | Full-Stack Developer",
    description: "Portfolio showcasing full-stack cloud applications built with Next.js and AWS",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="antialiased">
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
          {children}
        </div>
      </body>
    </html>
  );
}
