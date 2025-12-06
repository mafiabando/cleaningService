import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Химчистка диванов и мягкой мебели на дому | Double Clean",
  description: "Профессиональная химчистка диванов с выездом на дом. Удаляем пятна и запахи. Гарантия результата. Москва и область.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
