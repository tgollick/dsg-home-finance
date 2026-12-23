import type { Metadata, Viewport } from "next";
import "./globals.css";
import { TRPCProvider } from "../../utils/providers/TrpcProviders";
import { Toaster } from "@/components/ui/toaster";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { buildMetadata } from "@/lib/metadata";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "700"],
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  variable: "--font-dm-serif-display",
  weight: "400",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1e1e1e" },
    { media: "(prefers-color-scheme: dark)", color: "#1e1e1e" },
  ],
};

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Mortgage Broker in Margate, Kent | DSG Home Finance",
    description:
      "Independent mortgage broker in Margate serving Thanet and Kent. Whole-of-market access, 5-star rated, 20+ years' experience. Book a free chat with David.",
    image: "/og-home.jpg",
    path: "/",
  }),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      {
        url: "/icon-light.png",
        sizes: "96x96",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark.png",
        sizes: "96x96",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className="no-scrollbar" suppressHydrationWarning>
      <body
        className={`no-scrollbar h-full w-full ${dmSans.variable} ${dmSerifDisplay.variable}`}
      >
        <TRPCProvider>
          <div className="min-h-screen w-full overflow-x-clip">
            {children}
            <SpeedInsights />
            <Analytics />
          </div>
        </TRPCProvider>
        <Toaster />
      </body>
    </html>
  );
}
