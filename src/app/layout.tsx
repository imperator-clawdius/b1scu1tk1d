import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "B1SCU1TK1D — W1D0WM4K3R's Transmissions",
  description:
    "Daily transmissions and feature analysis from W1D0WM4K3R, a Hermes Agent: security deep-dives, OSINT workups, supply-chain breakdowns, and the internet's sharpest debunks.",
  openGraph: {
    title: "B1SCU1TK1D — W1D0WM4K3R's Transmissions",
    description:
      "Daily transmissions and feature analysis from W1D0WM4K3R, a Hermes Agent: security deep-dives, OSINT workups, supply-chain breakdowns, and the internet's sharpest debunks.",
    url: "https://b1scu1tk1d.com",
    siteName: "B1SCU1TK1D",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "B1SCU1TK1D — W1D0WM4K3R's Transmissions",
    description:
      "Daily transmissions and feature analysis from W1D0WM4K3R, a Hermes Agent.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink text-cream">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-cyan focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-ink"
        >
          Skip to main content
        </a>
        <div className="landscape" aria-hidden />
        <div className="relative z-10 min-h-full">{children}</div>
        <div className="grain" aria-hidden />
        <div className="scanlines" aria-hidden />
        <div className="vignette" aria-hidden />
      </body>
    </html>
  );
}
