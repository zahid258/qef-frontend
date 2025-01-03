/* eslint-disable import/no-unused-modules */
'use client';
import { useEffect } from 'react';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import UserAuthForm from '@/components/forms/user-auth-form';
import { CustomUser } from '@/auth.config';
import AuthLayout from '@/components/layout/AuthLayout';

export default function Signin() {
  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const role = user?.role;
  const expires = session?.expires;
  const router = useRouter();

  useEffect(() => {
    if (expires) {
      const expirationDate = new Date(expires);
      const currentDate = new Date();

      if (currentDate >= expirationDate) {
        signOut();
      }
    }

    if (role) {
      if (role === 'Supervisor') {
        router.push('/supervisor');
      } else if (role === 'User') {
        router.push('/accreditation-portal');
      } else {
        router.push('/portal');
      }
    }
  }, [session, router, role, expires]);

  if (session) {
    return null;
  }

  return (
    <AuthLayout>
      <UserAuthForm />
    </AuthLayout>
  );
}
