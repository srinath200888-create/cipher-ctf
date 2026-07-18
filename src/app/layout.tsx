import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Cipher CTF '26 — Capture The Flag",
    template: "%s | Cipher CTF '26",
  },
  description:
    "Sathyabama Institute's premier cybersecurity competition. Think like an attacker. Solve like a champion. Register now for Cipher CTF 2026.",
  keywords: [
    "CTF",
    "Capture The Flag",
    "cybersecurity",
    "Cipher CTF",
    "Sathyabama",
    "hacking competition",
  ],
  authors: [{ name: "Cipher Team" }],
  creator: "Cipher Team",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://cipher-ctf.vercel.app",
    siteName: "Cipher CTF '26",
    title: "Cipher CTF '26 — Capture The Flag",
    description:
      "Sathyabama Institute's premier cybersecurity competition. Register now.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cipher CTF '26 — Capture The Flag",
    description:
      "Sathyabama Institute's premier cybersecurity competition. Register now.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          <TooltipProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <Toaster theme="dark" position="bottom-right" />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
