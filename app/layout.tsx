import "./globals.css";
import type { Metadata } from "next";
import { Lexend } from "next/font/google";

// Import Lexend with all weights, normal style
const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  style: "normal",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Moon Directory",
  description: "Pitch, Vote, and Discover the Next Big Thing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${lexend.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
