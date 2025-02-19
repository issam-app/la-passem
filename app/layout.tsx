import "@mantine/core/styles.layer.css";
import "@mantine/carousel/styles.css";
import {
  ColorSchemeScript,
  mantineHtmlProps,
  MantineProvider,
} from "@mantine/core";

import type { Metadata } from "next";
import { Geist, Geist_Mono, Walter_Turncoat } from "next/font/google";
import Navbar from "./components/Navbar/Navbar";
import Header from "./components/Header/Header";
import { Footer } from "@/app/components/Footer/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const walterTurncoat = Walter_Turncoat({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-walter-turncoat",
});

export const metadata: Metadata = {
  title: "La Passem!",
  description: "Córrer per la lenga nòstra",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${walterTurncoat.variable}`}
      >
        <MantineProvider>
          {/*<Flex direction={"column"} mih={"100dvh"} maw={"100vw"} style={{overflow: "hidden"}}>*/}
          <Header />
          <Navbar />
          <div style={{ flexGrow: 1 }}>{children}</div>
          <Footer />
          {/*</Flex>*/}
        </MantineProvider>
      </body>
    </html>
  );
}
