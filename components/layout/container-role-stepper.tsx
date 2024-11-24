import React from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function ContainerRoleCategories({
  children,
  scrollable = false
}: {
  children: React.ReactNode;
  scrollable?: boolean;
}) {
  return scrollable ? (
    <ScrollArea className="min-h-screen w-full">
      <div className="h-full w-full px-4 md:px-8">{children}</div>
    </ScrollArea>
  ) : (
    <div className="h-full w-full px-4 md:px-8">{children}</div>
  );
}
