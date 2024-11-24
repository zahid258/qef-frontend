'use client';
import React from 'react';
import { useTournament } from '@/context/TournamentContext';
import { DashboardSidebarLG } from './layout/dashboard-sidebar';
import BaseLayout from './layout/BaseLayout';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { officialFullName } = useTournament();

  return (
    <BaseLayout title={officialFullName || 'Tournament Dashboard'}>
      <DashboardSidebarLG />
      {children}
    </BaseLayout>
  );
};

export default DashboardLayout;
