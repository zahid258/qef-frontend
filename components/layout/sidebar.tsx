'use client';
import { DashboardNav } from '@/components/dashboard-nav';
import { bottomNavItems, navItems } from '@/constants/data';
import { useSidebar } from '@/hooks/useSidebar';
import { cn } from '@/lib/utils';
import { ChevronLeft } from 'lucide-react';

type SidebarProps = {
  className?: string;
};

export default function Sidebar({ className }: SidebarProps) {
  const { isMinimized, toggle } = useSidebar();

  const handleToggle = () => {
    toggle();
  };

  return (
    <aside
      className={cn(
        `relative flex h-screen flex-col rounded-lg bg-white text-black transition-[width] duration-500 md:block`,
        !isMinimized ? 'w-72' : 'w-[72px]',
        className
      )}
    >
      <ChevronLeft
        className={cn(
          'absolute -right-3 top-10 z-50 cursor-pointer rounded-full border bg-background text-3xl text-foreground',
          isMinimized && 'rotate-180'
        )}
        onClick={handleToggle}
      />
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
}
