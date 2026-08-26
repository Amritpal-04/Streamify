import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Streamify",
  description: "A modern video streaming platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
