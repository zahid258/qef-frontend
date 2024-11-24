'use client';
import React from 'react';
import { useTournament } from '@/context/TournamentContext';
import BaseLayout from '@/components/layout/BaseLayout';
import { DashboardSidebarLG } from './dashboard-sidebar';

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
