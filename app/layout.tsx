import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { Toaster } from 'react-hot-toast';
import HamburgerMenu from '@/components/HamburgerMenu';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TalentBridge+ - Connect Talented Developers with Projects',
  description: 'A platform for directly and efficiently connecting talented freelancers/developers with projects',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <HamburgerMenu />
          {children}
          <Toaster position="top-right" />
        </Providers>
      </body>
    </html>
  );
}

