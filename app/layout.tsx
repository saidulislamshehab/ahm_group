import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ThemeProvider } from "@/components/ThemeProvider";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { IntroAnimation } from "@/components/ui/IntroAnimation";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const wordmarkFont = Montserrat({
  variable: "--font-wordmark",
  weight: ["900"],
  subsets: ["latin"],
});

const heroFont = Plus_Jakarta_Sans({
  variable: "--font-hero",
  weight: ["700", "800"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "A.H.M. GROUP | Purchase, Rent or Sell Commercial and Residential Real Estate",
  description: "Expert agents. Real guidance. A clear path to find what’s next.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${wordmarkFont.variable} ${heroFont.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml" />
        <link rel="stylesheet" href="/css/fonts.css" />
        <link rel="stylesheet" href="/css/styles.css" />
        <link rel="stylesheet" href="/css/about.css" />
        <link rel="stylesheet" href="/css/menu-drawer.css" />
        <link rel="stylesheet" href="/css/showcase.css" />
        <link rel="stylesheet" href="/css/footer.css" />
        <link rel="stylesheet" href="/css/dark-theme.css" />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <IntroAnimation />
          <SmoothScroll />
          {children}
          <FloatingActions />
        </ThemeProvider>
      </body>
    </html>
  );
}
