import SeasonEffectAuto from "@/components/season-effect-auto";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import "./mobile.css";

const head = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-head", display: "swap", weight: ["600", "700", "800"] });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: { default: "InfoMakon — O'qituvchilar uchun attestatsiya va IT ta'lim platformasi", template: "%s | InfoMakon" },
  description: "O'zbekiston o'qituvchilari uchun attestatsiyaga tayyorlanish va IT ta'lim platformasi.",
  applicationName: "InfoMakon",
  keywords: ["attestatsiya", "o'qituvchi", "informatika", "sun'iy intellekt", "InfoMakon"],
  openGraph: { type: "website", locale: "uz_UZ", siteName: "InfoMakon" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body className={`${head.variable} ${body.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
          <Toaster position="top-right" toastOptions={{
            duration: 4000,
            style: { borderRadius: "12px", background: "var(--toast-bg)", color: "var(--toast-color)", border: "1px solid var(--toast-border)", fontSize: "14px", fontWeight: "500" },
          }} />
        </ThemeProvider>
      <SeasonEffectAuto />
      </body>
    </html>
  );
}