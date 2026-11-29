import type { Metadata } from "next";
import { Abel, Inter, IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const abel = Abel({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-abel",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-sans",
  display: "swap",
});

const ibmPlexSerif = IBM_Plex_Serif({
  weight: ["400", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-ibm-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "1040 Film Hub — Reaching the Unreached Through Film",
  description:
    "Leveraging partnerships to reach the unreached through film. We help develop, produce, and scale strategic film projects that transcend borders.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${abel.variable} ${inter.variable} ${ibmPlexSans.variable} ${ibmPlexSerif.variable}`}
    >
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
