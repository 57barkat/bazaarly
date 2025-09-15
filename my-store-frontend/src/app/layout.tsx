import Footer from '@/components/footer/Footer';
import './globals.css';
import { ReactNode } from 'react';
import Header from '@/components/header/Header';
import { Providers } from './providers';

export const metadata = {
  title: 'MyStore',
  description: 'E-commerce App',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex flex-col min-h-screen">
        <Providers>
          <Header />

          <main className="flex-grow">{children}</main>

          <Footer />
        </Providers>
      </body>
    </html>
  );
}
