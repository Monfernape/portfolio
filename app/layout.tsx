import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import profileData from "../public/content/profileData.json";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://monfernape.vercel.app"),
  title: profileData.general.displayName,
  description: profileData.general.byline,
  alternates: { canonical: "/" },
  openGraph: { title: profileData.greeting, description: profileData.general.byline, url: "/", type: "website" },
  twitter: { card: "summary_large_image", title: profileData.greeting, description: profileData.general.byline },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<Analytics /></body></html>;
}
