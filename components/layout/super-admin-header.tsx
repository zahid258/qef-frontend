'use client';
import Logo from '@/public/logo.svg';
import { Key, LogOut, Menu, Search, User, X } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { Button } from '../ui/button';

const SuperAdminHeader = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        {/* Left side with logo and title */}
        <div className="mb-5 flex items-center space-x-4">
          <Image src={Logo} alt="Logo" className="size-20" />
          <h1 className="text-2xl font-semibold text-gray-800">
            Super Admin Management
          </h1>
        </div>
        {/* Right side with search, invite button, user info, and menu */}
        <div className="">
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
                <li className="flex cursor-pointer items-center px-4 py-2 hover:bg-gray-100">
                  <LogOut className="mr-2 text-gray-600" />
                  <span className="text-black">Logout</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SuperAdminHeader;
