'use client';

import DashboardSidebarMenu from './DashboardSidebarMenu';

const DashboardSidebarLG = () => {
  return (
    <aside
      className="hidden h-auto min-h-[calc(100vh-10rem)] w-72 flex-col rounded-lg bg-charcoal
        text-black transition-[width] duration-500 xl:block"
    >
      <DashboardSidebarMenu />
    </aside>
  );
};

export default DashboardSidebarLG;
