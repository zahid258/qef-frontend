/* eslint-disable import/no-unused-modules */
'use client';
import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Banner from '@/components/banner';
import UserAuthForm from '@/components/forms/user-auth-form';
import CopyrightFooter from '@/components/layout/copyright-footer';

export default function Signin() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) {
      router.push('/portal');
    }
  }, [session, router]);

  if (session) {
    return null;
  }

  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center p-3">
      {/* Background Image Banner */}
      <Banner />

      {/* User Signin Form */}
      <UserAuthForm />

      {/* Footer */}
      <CopyrightFooter />
    </div>
  );
}
