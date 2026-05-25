import localFont from "next/font/local";
import type { Metadata } from "next";
import "./globals.css";

const plusJakarta = localFont({
  src: './fonts/PlusJakartaSans-VariableFont_wght.ttf',
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Cozy Space",
  description: "Cozy Space game",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <head>
        <link rel="icon" href="/assets/furniture/Camas/Cama_1.png" />
      </head>
      <body className={`min-h-screen flex flex-col ${plusJakarta.variable}`}>
        {children}
      </body>
    </html>
  );
}
