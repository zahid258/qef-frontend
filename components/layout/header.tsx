'use client';
import LogoutModal from '@/components/modal/logout-modal';
import Logo from '@/public/logo.svg';
import { Key, LogOut, Menu, User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { signOut } from 'next-auth/react';
interface HeaderProps {
  pageTitle: string;
}

const Header = ({ pageTitle }: HeaderProps) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [currentDateTime, setCurrentDateTime] = useState<string>('');

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const toggleLogoutModal = () => {
    setIsLogoutModalOpen(!isLogoutModalOpen);
    setDropdownOpen(false);
  };

  const handleLogout = () => {
    setIsLogoutModalOpen(false);
    signOut({ callbackUrl: '/' });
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
    <div>
      <div className="flex items-center justify-between">
        {/* Left side with logo and title */}
        <div className="mb-5 flex items-center space-x-4">
          <Image src={Logo} alt="Logo" className="size-20" />
          <h1 className="text-2xl font-semibold text-gray-800">{pageTitle}</h1>
        </div>
        {/* Right side with user info and menu */}
        <div className="relative" ref={dropdownRef}>
          <div className="flex items-center space-x-2">
            <div className="text-sm text-gray-600">
              <p>John Doe (Super Admin)</p>
              <p>{currentDateTime}</p>
            </div>
            <button
              onClick={toggleDropdown}
              className="relative focus:outline-none"
            >
              <Menu className="size-5 text-black" />
            </button>
          </div>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute right-0 z-10 mt-2 w-80 rounded-lg border border-gray-200 bg-white shadow-lg">
              <ul className="py-1">
                <li className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100">
                  <User className="mr-2 text-gray-600" />
                  <Link href="/admin-management">
                    <span className="text-black">Super Admin Management</span>
                  </Link>
                </li>
                <li className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100">
                  <Key className="mr-2 text-gray-600" />
                  <Link href="/super-admin-profile">
                    <span className="text-black">Super Admin Profile</span>
                  </Link>
                </li>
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
