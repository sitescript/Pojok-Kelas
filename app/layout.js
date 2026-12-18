import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Konfigurasi font global dan metadata halaman PojokKelas.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Pojok Kelas",
  description: "Administrasi dan data kelas",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}