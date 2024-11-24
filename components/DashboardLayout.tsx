'use client';
import React from 'react';
import Banner from '@/components/banner';
import Header from '@/components/layout/header';
import { useTournament } from '@/context/TournamentContext';
import { DashboardSidebarLG } from './layout/dashboard-sidebar';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { officialFullName } = useTournament();

  return (
    <div className="p-4">
      <Banner />
      <div className="flex flex-col rounded-lg bg-white/50 p-8 shadow-lg backdrop-blur-md">
        <Header pageTitle={officialFullName || 'Tournament Dashboard'} />
        <main className="z-10 flex w-full gap-6 py-4">
          <DashboardSidebarLG />
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
