import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Providers } from "@/components/Providers";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { site } from "@/content/site";
import "./globals.css";

// Body text font
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Headings font
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${site.name} | Software Engineer`,
  description: site.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg font-sans text-text">
        <CursorSpotlight />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
