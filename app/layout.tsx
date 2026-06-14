// src/app/layout.tsx
import Footer from "./components/Footer";
import Header from "./components/Header";
import { LanguageProvider } from "./components/LanguageProvider";
import SiteLoader from "./components/SiteLoader";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ka">
      <body className="antialiased overflow-x-hidden">
        <LanguageProvider>
          <SiteLoader />
          <Header />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
