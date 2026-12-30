import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.maxytian.xyz"),
  title: "Tian Ye — Robotics Simulation & Real-Time Systems",
  description:
    "Personal site of Tian Ye (maxytian): Robotics Simulation, Sim2Real Verification, Multi-Engine Physics Infrastructure (LeRUA & SimDiff), and Real-Time C++ Systems.",
  openGraph: {
    title: "Tian Ye — Robotics Simulation & Real-Time Systems",
    description:
      "Building physically grounded simulation, verification, and Sim2Real infrastructure — LeRUA & SimDiff.",
    url: "https://www.maxytian.xyz",
    siteName: "Tian Ye",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${mono.variable} ${newsreader.variable} font-sans bg-lab-bg text-lab-fg antialiased selection:bg-[var(--accent-ref-soft)] selection:text-lab-fg`}
      >
        {children}
      </body>
    </html>
  );
}
