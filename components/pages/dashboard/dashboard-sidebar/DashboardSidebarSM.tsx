import { Menu } from 'lucide-react';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from '@/components/ui/sheet';
import DashboardSidebarMenu from './DashboardSidebarMenu';

const DashboardSidebarSM = () => {
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Close when page changes
  useEffect(() => {
    setIsModalOpen(false);
  }, [pathname]);

  return (
    <Sheet open={isModalOpen} onOpenChange={setIsModalOpen}>
      <SheetTrigger className="h-15 p-0=0 mr-4 rounded hover:bg-white/20 xl:hidden">
        <Menu className="size-8 text-black" />
      </SheetTrigger>
      <SheetContent
        side="left"
        className="bg-white"
        aria-describedby={undefined}
      >
        <SheetHeader>
          <SheetTitle className="hidden">QEF Dashboard</SheetTitle>
        </SheetHeader>
        <DashboardSidebarMenu />
      </SheetContent>
    </Sheet>
  );
};

export default DashboardSidebarSM;
