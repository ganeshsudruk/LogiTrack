import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { ToastProvider } from "@/components/ui/Toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "LogiTrack — Real-Time Delivery Dashboard",
  description:
    "A modern logistics management dashboard for dispatchers to create, assign, and track shipments in real time. Built with Next.js and Firebase.",
  keywords: ["logistics", "dashboard", "shipment tracking", "delivery management"],
};

/**
 * Root layout — Server Component.
 * Wraps the entire app with AuthProvider and ToastProvider (Client Components).
 * Uses Geist font family for modern typography.
 */
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <ToastProvider>{children}</ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
