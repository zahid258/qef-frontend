'use client';
import { CustomUser } from '@/auth.config';
import LogoutModal from '@/components/modal/logout-modal';
import SuperAdminIcon from '@/public/crown.svg';
import Logo from '@/public/logo.svg';
import LogOutIcon from '@/public/logout.svg';
import ProfileIcon from '@/public/profile-circle.svg';
import { Menu } from 'lucide-react';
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
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  return (
    <>
      <div className="flex items-center justify-between md:flex-row">
        {/* Left side with logo and title */}
        <div className="mb-5 flex items-center space-y-4 md:mb-0 md:flex-row md:space-x-4 md:space-y-0">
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

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={toggleDropdown}
              className="relative focus:outline-none"
            >
              <Menu className="size-6 text-black" />
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 flex w-80 flex-col items-start rounded-xl bg-[#F8F9FA] shadow-lg">
                <ul className="w-full py-3">
                  {/* Super Admin Menu */}
                  {role === 'Super Admin' && (
                    <>
                      <Link href="/super-admin">
                        <li className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100">
                          <Image
                            src={SuperAdminIcon}
                            alt="Super Admin Management"
                            className="mr-2 size-5"
                          />
                          <span className="text-black">
                            Super Admin Management
                          </span>
                        </li>
                      </Link>
                      <Link href="/super-admin-profile">
                        <li className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100">
                          <Image
                            src={ProfileIcon}
                            alt="Profile"
                            className="mr-2 size-5"
                          />
                          <span className="text-black">Profile</span>
                        </li>
                      </Link>
                    </>
                  )}

                  {/* Supervisor Menu */}
                  {role === 'Supervisor' && (
                    <>
                      <Link href="/supervisor-profile">
                        <li className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100">
                          <Image
                            src={ProfileIcon}
                            alt="Profile"
                            className="mr-2 size-5"
                          />
                          <span className="text-black">Profile</span>
                        </li>
                      </Link>
                    </>
                  )}

                  {/* Admin Menu */}
                  {role === 'Admin' && (
                    <Link href="/admin-profile">
                      <li className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100">
                        <Image
                          src={ProfileIcon}
                          alt="Profile"
                          className="mr-2 size-5"
                        />
                        <span className="text-black">Profile</span>
                      </li>
                    </Link>
                  )}

                  {/* Default Profile for other roles */}
                  {role !== 'Super Admin' &&
                    role !== 'Supervisor' &&
                    role !== 'Admin' && (
                      <Link href="/profile">
                        <li className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100">
                          <Image
                            src={ProfileIcon}
                            alt="Profile"
                            className="mr-2 size-5"
                          />
                          <span className="text-black">Profile</span>
                        </li>
                      </Link>
                    )}

                  {/* Logout option */}
                  <li
                    className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100"
                    onClick={toggleLogoutModal}
                  >
                    <Image
                      src={LogOutIcon}
                      alt="Logout"
                      className="mr-2 size-5"
                    />
                    <span className="text-black">Logout</span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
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
