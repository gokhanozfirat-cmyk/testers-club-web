import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Testers Club – Get Real Users for Your App',
  description: 'Test apps, earn points, and grow faster with real users on Testers Club.',
  openGraph: {
    title: 'Testers Club – Get Real Users for Your App',
    description: 'Test apps, earn points, and grow faster with real users.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
