import "./globals.css";
import { Inter } from "next/font/google";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata = {
  title: "Lab 6 Hybrid Next",
  description: "Pages Router + App Router demo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={inter.className}>
      <body>
        <header style={{ padding: "1rem 1.5rem", background: "white", borderBottom: "1px solid #e2e8f0" }}>
          <nav style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <Link href="/">Trang chủ</Link>
            <Link href="/dashboard">Dashboard (App)</Link>
            <Link href="/blog/1">Blog (Pages)</Link>
            <Link href="/optimize">Optimize</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
