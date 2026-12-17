import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Black Scissor Spa | Business OS",
  description: "Private operations workspace for Black Scissor Spa.",
  robots: { index: false, follow: false }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
