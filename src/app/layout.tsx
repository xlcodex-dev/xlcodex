import type { Metadata } from "next";
import { Suspense } from "react";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { FloatingCta } from "@/components/sections/floating-cta";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "xlcodex — استوديو تصميم وتطوير المواقع والأنظمة الرقمية",
  description:
    "استوديو يصمم ويطوّر المواقع السريعة والمتاجر الإلكترونية والأنظمة المخصصة للشركات والقطاعات الخدمية.",
  icons: {
    icon: "/logos/xlcodex-monogram-light.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <Providers>
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
          <div className="flex-1">{children}</div>
          <FloatingCta />
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
