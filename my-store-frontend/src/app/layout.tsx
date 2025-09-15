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
      <body className="bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 min-h-screen relative">
        <Providers>
          <div className="fixed top-0 left-0 w-full z-50">
            <Header />
          </div>

          <main className="pt-[72px] pb-[64px] min-h-screen">{children}</main>

          <div className="fixed bottom-0 left-0 w-full z-50">
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
