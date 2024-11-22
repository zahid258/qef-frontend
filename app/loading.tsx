'use client';

import Image from 'next/image';
import Logo from '@/public/logo.svg';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <Image
            src={Logo}
            alt="Logo"
            className="size-16 md:h-[64px] md:w-[69.814px]"
          />
          <div className="absolute inset-0 animate-pulse bg-white/50"></div>
        </div>
        <div className="text-center">
          <div className="text-xl font-medium text-maroon">
            Qatar Equestrian Federation
          </div>
          <div className="text-sm text-maroon/70">
            Loading your experience...
          </div>
        </div>
      </div>
    </div>
  );
}
