import { Menu } from 'lucide-react';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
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
      <SheetTrigger>
        <Button variant="ghost" className="h-15 mr-4 p-0 xl:hidden">
          <Menu className="size-8 text-black" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <DashboardSidebarMenu />
      </SheetContent>
    </Sheet>
  );
};

export default DashboardSidebarSM;
