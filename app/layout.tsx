import { ViewTransition } from "react";
import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Shell } from "@/components/docs/Shell";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Cipher Design System", template: "%s · Cipher Design System" },
  description: "Brand, tokens and components for every Cipher product.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0F0C09" },
    { media: "(prefers-color-scheme: light)", color: "#F4EFEA" },
  ],
};

// Applies the saved theme and density before first paint, so there is no flash.
const prefs = `try{var d=document.documentElement,t=localStorage.getItem('cx-theme'),n=localStorage.getItem('cx-density');if(t==='light'||t==='dark')d.dataset.theme=t;if(n==='compact'||n==='comfortable')d.dataset.density=n}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-density="comfortable"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefs }} />
      </head>
      <body>
        <MotionProvider>
          <Shell>
            <ViewTransition>{children}</ViewTransition>
          </Shell>
        </MotionProvider>
      </body>
    </html>
  );
}
