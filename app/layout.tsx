import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import { DashboardLayoutClient } from "@/components/DashboardLayoutClient";
import "./globals.css";
import "antd/dist/reset.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Management Product",
  description: "Management Product",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <AuthProvider>
          <DashboardLayoutClient>{children}</DashboardLayoutClient>
        </AuthProvider>
      </body>
    </html>
  );
}
