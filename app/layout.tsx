import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bigger Picture Digital | Sheffield Content & Analytics Agency",
  description:
    "Sheffield-based social media content and analytics agency for restaurants, takeaways, and student accommodation. Short-form video backed by live Looker Studio dashboards.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${publicSans.variable} h-full antialiased`}
      style={{ colorScheme: "light", backgroundColor: "#ffffff" }}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
      </body>
    </html>
  );
}
