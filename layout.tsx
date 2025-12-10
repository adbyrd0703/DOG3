import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dads on the Glass - Hockey Parents Unite",
  description: "The community for hockey dads who live for the game, support from the glass, and celebrate every moment on the ice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
