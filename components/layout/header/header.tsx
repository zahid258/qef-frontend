'use client';
import { signOut } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import LogoutModal from '@/components/modal/logout-modal';
import Logo from '@/public/logo.svg';
import SidebarMD from '../sidebar/SidebarMD';
import HeaderProfileDropdown from './HeaderProfileDropdown';

interface HeaderProps {
  pageTitle: string;
}

const Header = ({ pageTitle }: HeaderProps) => {
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const toggleLogoutModal = () => {
    setIsLogoutModalOpen((prev) => !prev);
  };

  const handleLogout = () => {
    signOut({ callbackUrl: '/' });
    setIsLogoutModalOpen(false);
  };

  return (
    <>
      <div className="flex flex-col items-center md:flex-row md:justify-between">
        {/* Left side with logo and title */}
        <div className="mb-5 flex flex-col items-center space-y-4 md:mb-0 md:flex-row md:space-x-4 md:space-y-0">
          <SidebarMD />

          <Link href="/portal">
            <Image
              src={Logo}
              alt="Logo"
              className="size-16 md:h-[64px] md:w-[69.814px]"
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
