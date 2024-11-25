import type { Metadata } from 'next';
import React from 'react';
import DashboardLayout from '@/components/pages/dashboard/DashboardLayout';

export const metadata: Metadata = {
  title: 'Tournament Dashboard',
  description: 'Dashboard for the tournament'
};

export default function LayoutWrapper({
  children
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
