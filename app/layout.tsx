import { auth } from '@/auth';
import Providers from '@/components/layout/providers';
import QueryProvider from '@/components/QueryProvider';
import { Toaster as ShadcnToast } from '@/components/ui/toaster';
import '@uploadthing/react/styles.css';
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import NextTopLoader from 'nextjs-toploader';
import { Toaster } from 'react-hot-toast';
import { UserProvider } from '@/context/UserContext';
import './globals.css';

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
        <NextTopLoader showSpinner={false} />
        <Providers session={session}>
          <QueryProvider>
            <ShadcnToast />
            <Toaster position="top-right" />
            <UserProvider>{children}</UserProvider>
          </QueryProvider>
        </Providers>
      </body>
    </html>
  );
}
