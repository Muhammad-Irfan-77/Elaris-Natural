import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { STORE_CONFIG } from "@/lib/format";

export const metadata: Metadata = {
  title: `${STORE_CONFIG.name} — Pure Honey, Desi Ghee, Brown Sugar & Organic Gur`,
  description:
    "Shop 100% pure Karak Sidr Honey, Bilona Cow & Buffalo Desi Ghee, unrefined Brown Sugar (Shakkar), and chemical-free Organic Gur across Pakistan.",
  icons: {
    icon: "/images/logos/Elaris_Logo_Seal_Transparent.png",
    apple: "/images/logos/Elaris_Logo_Seal_Transparent.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Poppins:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-brand-ivory text-brand-ink flex min-h-screen flex-col">
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
