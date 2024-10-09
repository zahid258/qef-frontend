'use client';
import { useState } from 'react';
import Image from 'next/image';
import Logo from '@/public/logo.svg';
import { Menu, User, Key, LogOut } from 'lucide-react';
import { signOut } from 'next-auth/react';

const TournamentPortalHeader = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/' });
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <Image src={Logo} alt="Logo" className="size-20" />
        <h1 className="text-2xl font-semibold text-gray-800">
          Tournament Management Portal
        </h1>
      </div>
      <div className="relative">
        <div className="flex items-center space-x-2">
          <div className="text-sm text-gray-600">
            <p>John Doe (Super Admin)</p>
            <p>September 02, 2024 1:45 PM</p>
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
                <span className="text-black">Super Admin Management</span>
              </li>
              <li className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100">
                <Key className="mr-2 text-gray-600" />
                <span className="text-black">Change Password</span>
              </li>
              <li
                onClick={handleLogout}
                className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100"
              >
                <LogOut className="mr-2 text-gray-600" />
                <span className="text-black">Logout</span>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default TournamentPortalHeader;
