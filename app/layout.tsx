import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Prashant Powar | AI/ML Engineer", description: "Portfolio of Prashant Powar — AI/ML Engineer, full-stack developer and open-source contributor." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
