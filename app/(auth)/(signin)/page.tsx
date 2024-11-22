/* eslint-disable import/no-unused-modules */
'use client';
import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Banner from '@/components/banner';
import UserAuthForm from '@/components/forms/user-auth-form';
import CopyrightFooter from '@/components/layout/copyright-footer';
import { CustomUser } from '@/auth.config';

export default function Signin() {
  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const role = user?.role;
  const router = useRouter();

  useEffect(() => {
    if (role) {
      if (role === 'Supervisor') {
        router.push('/supervisor');
      } else if (role === 'User') {
        router.push('/accreditation-portal');
      } else {
        router.push('/portal');
      }
    }
  }, [session, router, role]);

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
