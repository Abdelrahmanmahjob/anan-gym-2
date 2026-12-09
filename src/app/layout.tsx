import type { Metadata } from "next";
import { SitePreferencesProvider } from "@/components/providers/site-preferences";
import { Navbar } from "@/components/navigation/navbar";
import { GlobalCTA } from "@/components/global-cta/GlobalCTA";
import { Footer } from "@/components/footer/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "ANAN Sustainability",
  description: "ANAN Sustainability gym website.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" dir="ltr" data-locale="en" data-theme="light">
      <body>
        <SitePreferencesProvider>
          <Navbar />
          {children}
          <GlobalCTA />
          <Footer />
        </SitePreferencesProvider>
      </body>
    </html>
  );
}
