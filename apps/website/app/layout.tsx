import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const ManropeSansSerif = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lakrits",
  description: "React UI Component Library",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ManropeSansSerif.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col">
        <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_bottom,transparent_0%,var(--color-background)_15%,var(--color-background)_85%,transparent_100%)]" />
        {children}
      </body>
    </html>
  );
}
