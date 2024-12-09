'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Logo from '@/public/logo.svg';

export default function FormExpired() {
  return (
    <div className="relative z-10 w-full max-w-lg space-y-6 rounded-lg bg-white/60 p-8 text-center shadow-lg backdrop-blur-lg">
      <div className="flex items-center space-x-3">
        <Image src={Logo} alt="Logo" className="size-16" />
        <h1 className="text-2xl font-semibold text-gray-800">
          Form Unavailable
        </h1>
      </div>

      <p className="text-gray-600">
        This registration form is no longer available. The role category may
        have been deleted or expired.
      </p>

      <Link href="/">
        <Button className="mt-6 w-full">Return to Home</Button>
      </Link>
    </div>
  );
}
