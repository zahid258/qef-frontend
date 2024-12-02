'use client';

import { CustomUser } from '@/auth.config';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip';
import { useSidebar } from '@/hooks/useSidebar';
import { cn } from '@/lib/utils';
import { NavItem } from '@/types';
import { hasPermission } from '@/utils/hasPermission';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dispatch, SetStateAction } from 'react';

interface DashboardNavProps {
  items: NavItem[];
  setOpen?: Dispatch<SetStateAction<boolean>>;
  isMobileNav?: boolean;
}

export const DashboardSidebarMenuItems = ({
  items,
  setOpen,
  isMobileNav = false
}: DashboardNavProps) => {
  const path = usePathname();
  const { isMinimized } = useSidebar();
  const basePath = path.split('/').slice(0, 3).join('/');

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const permissions = user?.permissions || [];

  if (!items?.length) {
    return null;
  }

  const filteredItems = items.filter(
    (item) =>
      !item.requiredPermissions ||
      hasPermission(permissions, item.requiredPermissions)
  );

  return (
    <nav className="grid items-start gap-2 text-black">
      <TooltipProvider>
        {filteredItems.map(
          (item, index) =>
            item.href && (
              <Tooltip key={index}>
                <TooltipTrigger asChild>
                  {item.disabled ? (
                    <div
                      className={cn(
                        'flex cursor-not-allowed items-center gap-2 overflow-hidden rounded-md py-2 text-sm font-medium opacity-80',
                        basePath === item.href ? 'bg-accent' : 'transparent',
                        basePath === item.href
                          ? 'border-l-4 border-[#CF9517]'
                          : ''
                      )}
                    >
                      <Image
                        src={item.icon}
                        alt={`${item.title} icon`}
                        width={4}
                        height={4}
                        className="ml-3 h-5 w-5"
                      />
                      {isMobileNav || (!isMinimized && !isMobileNav) ? (
                        <span className="mr-2 truncate">{item.title}</span>
                      ) : null}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        'flex items-center gap-2 overflow-hidden rounded-md py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground',
                        basePath === item.href
                          ? 'border-l-4 border-[#CF9517] bg-accent'
                          : ''
                      )}
                      onClick={() => {
                        if (setOpen) setOpen(false);
                      }}
                    >
                      <Image
                        src={item.icon}
                        width={4}
                        height={4}
                        alt={`${item.title} icon`}
                        className="ml-3 h-5 w-5"
                      />
                      {isMobileNav || (!isMinimized && !isMobileNav) ? (
                        <span className="mr-2 truncate">{item.title}</span>
                      ) : null}
                    </Link>
                  )}
                </TooltipTrigger>
                <TooltipContent
                  align="center"
                  side="right"
                  sideOffset={8}
                  className={!isMinimized ? 'hidden' : 'inline-block'}
                >
                  {item.title}
                </TooltipContent>
              </Tooltip>
            )
        )}
      </TooltipProvider>
    </nav>
  );
};
