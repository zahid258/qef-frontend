'use client';
import { DashboardNav } from '@/components/dashboard-nav';
import { bottomNavItems, navItems } from '@/constants/data';

const Sidebar = () => {
  return (
    <aside
      className="hidden h-screen w-72 flex-col rounded-lg bg-charcoal
        text-black transition-[width] duration-500 xl:block"
    >
      <div className="flex h-full flex-col justify-between">
        <div className="space-y-4 py-4">
          <DashboardNav items={navItems} />
        </div>
        <div className="space-y-4 pb-4">
          <DashboardNav items={bottomNavItems} />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
