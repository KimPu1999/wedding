import type { Metadata } from "next";
import { InvitationProvider } from "@/contexts/InvitationContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "EVERAFTER — A Celebration of Love",
  description: "Two Hearts, One Beautiful Journey.",
  robots: { index: false, follow: false },
};
export const viewport = { themeColor: "#fffcf5", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="my" suppressHydrationWarning>
      <body>
        <InvitationProvider>{children}</InvitationProvider>
      </body>
    </html>
  );
}
