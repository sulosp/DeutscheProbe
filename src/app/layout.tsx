import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/providers";
import { HOME_DESCRIPTION, HOME_TITLE, OG_IMAGE_PATH, SITE_NAME, ogImage } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const googleSans = localFont({
  src: [
    { path: "../fonts/GoogleSans.woff2", weight: "400 700", style: "normal" },
    { path: "../fonts/GoogleSans-Italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-google-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#3A2780",
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: HOME_TITLE,
    template: "%s · DeutscheProbe",
  },
  description: HOME_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: { absolute: HOME_TITLE },
    description: HOME_DESCRIPTION,
    url: siteUrl,
    siteName: SITE_NAME,
    locale: "de_DE",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: { absolute: HOME_TITLE },
    description: HOME_DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={googleSans.variable} suppressHydrationWarning>
      <body className={`${googleSans.className} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
