import { Menu } from 'lucide-react';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { DashboardNav } from '@/components/dashboard-nav';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogPortal,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { bottomNavItems, navItems } from '@/constants/data';

const SidebarMD = () => {
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Close when page changes
  useEffect(() => {
    setIsModalOpen(false);
  }, [pathname]);

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="h-15 p-0 xl:hidden">
          <Menu className="size-8 text-black" />
        </Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogTitle className="hidden">QEF</DialogTitle>
        <DialogContent className="left-0 h-screen !max-w-xs translate-x-0">
          <div className="flex h-full flex-col justify-between">
            <div className="space-y-4 py-4">
              <DashboardNav items={navItems} />
            </div>
            <div className="space-y-4 pb-4">
              <DashboardNav items={bottomNavItems} />
            </div>
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
};

export default SidebarMD;
