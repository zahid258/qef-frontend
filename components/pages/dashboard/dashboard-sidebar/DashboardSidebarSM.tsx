import { Menu } from 'lucide-react';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogPortal,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import DashboardSidebarMenu from './DashboardSidebarMenu';

const DashboardSidebarSM = () => {
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Close when page changes
  useEffect(() => {
    setIsModalOpen(false);
  }, [pathname]);

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="h-15 mr-4 p-0 xl:hidden">
          <Menu className="size-8 text-black" />
        </Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogTitle className="hidden">QEF</DialogTitle>
        <DialogContent
          aria-describedby={undefined}
          className="left-0 h-screen !max-w-xs translate-x-0"
        >
          <DashboardSidebarMenu />
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
};

export default DashboardSidebarSM;
