import type { Metadata } from "next";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Admin Login | DSG Home Finance",
  path: "/login",
  noIndex: true,
});

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark">
      <SessionProvider>
        <main className="relative w-full h-full">{children}</main>
      </SessionProvider>
    </ThemeProvider>
  );
}
