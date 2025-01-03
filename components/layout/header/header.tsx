'use client';
import { signOut, useSession } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import LogoutModal from '@/components/modal/logout-modal';
import Logo from '@/public/logo.svg';
import { DashboardSidebarSM } from '@/components/pages/dashboard/dashboard-sidebar';
import { CustomUser } from '@/auth.config';
import HeaderProfileDropdown from './HeaderProfileDropdown';

interface HeaderProps {
  pageTitle: string;
}

const Header = ({ pageTitle }: HeaderProps) => {
  const pathname = usePathname();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const role = user?.role;
  const expires = session?.expires;

  const toggleLogoutModal = () => {
    setIsLogoutModalOpen((prev) => !prev);
  };

  const handleLogout = () => {
    signOut({ callbackUrl: '/' });
    setIsLogoutModalOpen(false);
  };

  const path =
    role === 'Supervisor'
      ? '/supervisor'
      : role === 'User'
      ? '/accreditation-portal'
      : '/portal';

  useEffect(() => {
    if (expires) {
      const expirationDate = new Date(expires);
      const currentDate = new Date();

      // Check if the session has expired
      if (currentDate >= expirationDate) {
        signOut({ callbackUrl: '/' }); // Log out the user if the session has expired
      }
    }
  }, [expires]);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between md:flex-row">
        {/* Left side with logo and title */}
        <div className="flex flex-row items-center">
          {pathname.startsWith('/dashboard') && <DashboardSidebarSM />}

          <Link href={path}>
            <Image
              src={Logo}
              alt="Logo"
              className="size-14 md:h-[64px] md:w-[69.814px]"
            />
          </Link>
          <h1 className="text-center text-xl font-normal text-gray-800 md:text-[2xl]">
            {pageTitle}
          </h1>
        </div>
        {/* Right side with user info and menu */}
        <HeaderProfileDropdown toggleLogoutModal={toggleLogoutModal} />
      </div>

      {/* Logout Modal */}
      <LogoutModal
        isLogoutModalOpen={isLogoutModalOpen}
        closeLogoutModal={toggleLogoutModal}
        confirmLogout={handleLogout}
      />
    </>
  );
};

export default Header;
