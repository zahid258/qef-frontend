'use client';
import { CustomUser } from '@/auth.config';
import LogoutModal from '@/components/modal/logout-modal';
import Logo from '@/public/logo.svg';
import { Home, Key, LogOut, Menu, User } from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

interface HeaderProps {
  pageTitle: string;
}

const Header = ({ pageTitle }: HeaderProps) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [currentDateTime, setCurrentDateTime] = useState<string>('');

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const firstName = user?.first_name;
  const lastName = user?.last_name;
  const role = user?.role;

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  const toggleLogoutModal = () => {
    setIsLogoutModalOpen((prev) => !prev);
    setDropdownOpen(false);
  };

  const handleLogout = () => {
    signOut({ callbackUrl: '/' });
    setIsLogoutModalOpen(false);
  };

  useEffect(() => {
    const now = new Date();
    const formattedDateTime = now.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
    setCurrentDateTime(formattedDateTime);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        // setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  return (
    <div>
      <div className="flex flex-col items-center justify-between md:flex-row">
        {/* Left side with logo and title */}
        <div className="mb-5 flex flex-col items-center space-y-4 md:mb-0 md:flex-row md:space-x-4 md:space-y-0">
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
        <div className="relative flex w-full flex-row items-center justify-between md:w-auto md:justify-normal md:space-x-2">
          <div className="text-sm text-gray-600 md:text-center">
            <p>{`${firstName || 'Full'} ${lastName || 'Name'} (${
              role || 'User'
            })`}</p>
            <p>{currentDateTime}</p>
          </div>
          <button
            onClick={toggleDropdown}
            className="relative focus:outline-none"
          >
            <Menu className="size-6 text-black" />
          </button>
        </div>

        {/* Dropdown Menu */}
        {dropdownOpen && (
          <div
            className="absolute right-8 top-20 z-50 mt-4  w-80 rounded-lg border border-gray-200 bg-white shadow-lg"
            ref={dropdownRef}
          >
            <ul className="py-1">
              <Link href="/portal">
                <li className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100">
                  <Home className="mr-2 text-gray-600" />
                  <span className="text-black">Home</span>
                </li>
              </Link>
              {role === 'Super Admin' && (
                <Link href="/super-admin">
                  <li className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100">
                    <User className="mr-2 text-gray-600" />
                    <span className="text-black">Super Admin Management</span>
                  </li>
                </Link>
              )}
              <Link
                href={
                  role === 'Super Admin'
                    ? '/super-admin-profile'
                    : '/admin-profile'
                }
              >
                <li className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100">
                  <Key className="mr-2 text-gray-600" />
                  <span className="text-black">Profile</span>
                </li>
              </Link>
              {/* <li className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100">
                <ClipboardEdit className="mr-2 text-gray-600" />
                <Link href="/create">
                  <span className="text-black">Create Tournament</span>
                </Link>
              </li> */}
              <li
                className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100"
                onClick={toggleLogoutModal}
              >
                <LogOut className="mr-2 text-gray-600" />
                <span className="text-black">Logout</span>
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* Logout Modal */}
      <LogoutModal
        isLogoutModalOpen={isLogoutModalOpen}
        closeLogoutModal={toggleLogoutModal}
        confirmLogout={handleLogout}
      />
    </div>
  );
};

export default Header;
