'use client';
import React from 'react';
import Banner from '@/components/banner';
import Header from '@/components/layout/header';
import Sidebar from '@/components/layout/sidebar';
import { useTournament } from '@/context/TournamentContext';
import { useBackground } from '@/components/layout/background-provider';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { officialFullName } = useTournament();
  const { isLoading } = useBackground();

  return (
    <div className="p-4">
      <Banner />
      <div className="flex flex-col rounded-lg bg-white/50 p-8 shadow-lg backdrop-blur-md">
        <Header pageTitle={officialFullName || 'Tournament Dashboard'} />
        <main className="z-10 flex w-full py-4">
          <Sidebar />
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
