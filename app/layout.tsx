import type { Metadata } from "next";
import SiteFooter from "@/components/site/SiteFooter";
import SiteNav from "@/components/site/SiteNav";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Neck & Staff", template: "%s · Neck & Staff" },
  description: "Guitar theory, on the neck: chord diagrams with their notation, triads and voicings, practice ideas, and the science and history of the instrument.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
