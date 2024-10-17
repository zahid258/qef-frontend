import Banner from '@/components/banner';
import Header from '@/components/layout/header';
import Sidebar from '@/components/layout/sidebar';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tournament Dashboard',
  description: 'Dashboard for the tournament'
};

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="p-4">
      <Banner />
      <div className="relative flex flex-col rounded-lg bg-white/50 p-8 shadow-lg backdrop-blur-md">
        <Header pageTitle="CHI AL SHAQAB Presented by Longines" />
        <main className="z-10 flex w-full py-4">
          <Sidebar />
          {children}
        </main>
      </div>
    </div>
  );
}
