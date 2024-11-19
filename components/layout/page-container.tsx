import { ScrollArea } from '@/components/ui/scroll-area';
import React from 'react';

export default function PageContainer({
  children,
  scrollable = false
}: {
  children: React.ReactNode;
  scrollable?: boolean;
}) {
  return (
    <>
      {scrollable ? (
        <ScrollArea className="h-[calc(100dvh-52px)]">
          <div className="h-full w-full px-4 md:px-8">{children}</div>
        </ScrollArea>
      ) : (
        <div className="h-full w-full px-4 md:px-8">{children}</div>
      )}
    </>
  );
}
