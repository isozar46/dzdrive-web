import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "dzdrive",
  description: "dzdrive",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
