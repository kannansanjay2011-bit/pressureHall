import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PressureRoom AI",
  description: "Practice the conversation before it matters."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
