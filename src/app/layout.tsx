import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { QuickViewDrawer } from "@/components/QuickViewDrawer";
import { ToastStack } from "@/components/ToastStack";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atelier Maren — Bespoke Modern Furniture & Architectural Joinery",
  description:
    "Luxury solid Burma teak, Roman travertine, and Belgian bouclé furniture crafted to order with traditional mortise-and-tenon joinery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <StoreProvider>
          {children}
          <QuickViewDrawer />
          <ToastStack />
        </StoreProvider>
      </body>
    </html>
  );
}
