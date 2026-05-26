import type { Metadata } from "next";

import { AppStateProvider } from "@/components/app-state-provider";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

import "./globals.css";

export const metadata: Metadata = {
  title: "TurfMate",
  description: "Find turfs, find players, and organise pickup football matches."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="min-h-screen bg-background font-sans text-white antialiased">
        <AppStateProvider>
          <div className="relative flex min-h-screen flex-col bg-pitch">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </AppStateProvider>
      </body>
    </html>
  );
}
