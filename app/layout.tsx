import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eizora QR Studio",
  description: "Design QR codes that make every scan count.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}