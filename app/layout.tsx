import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LASI | Loivora Agricultural Super Intelligence",
  description:
    "Connecting farmers, buyers and agricultural opportunities through intelligence and technology.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
