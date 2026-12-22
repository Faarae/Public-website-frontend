import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "d Zain al Mansion | Kemewahan dalam Ketenangan",
  description: "Arsitektur mewah dan ketenangan privat tropis di jantung Kota Medan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="bg-background text-on-background selection:bg-tertiary/25 selection:text-primary overflow-x-hidden font-body antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
