/* eslint-disable import/no-unused-modules */
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import NextTopLoader from 'nextjs-toploader';
import { Toaster } from 'react-hot-toast';
import React from 'react';
import { auth } from '@/auth';
import Providers from '@/components/layout/providers';
import QueryProvider from '@/components/QueryProvider';
import { Toaster as ShadcnToast } from '@/components/ui/toaster';
import { TournamentProvider } from '@/context/TournamentContext';
import { BackgroundProvider } from '@/components/layout/background-provider';
import '@uploadthing/react/styles.css';
import './globals.css';
import './nprogress.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600']
});

export const metadata: Metadata = {
  title: 'QEF - Qatar Equestrian Federation',
  description: 'Qatar Equestrian Federation - 2024'
};

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  return (
    <html lang="en">
      <body className={`${poppins.className}`} suppressHydrationWarning={true}>
        <NextTopLoader color="#881439" showSpinner={false} />
        <Providers session={session}>
          <BackgroundProvider>
            <TournamentProvider>
              <QueryProvider>
                <ShadcnToast />
                <Toaster
                  position="top-right"
                  toastOptions={{
                    duration: 5000
                  }}
                />
                {children}
              </QueryProvider>
            </TournamentProvider>
          </BackgroundProvider>
        </Providers>
      </body>
    </html>
  );
}
