'use client';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  Edit,
  Mail,
  MoreHorizontal,
  Search,
  Trash,
  X
} from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

interface SuperAdminTableProps {
  onInviteClick: () => void;
  onEditClick: () => void;
}

const SuperAdminTable = ({
  onInviteClick,
  onEditClick
}: SuperAdminTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const totalPages = 10;

  const toggleSearch = () => {
    setSearchActive(!searchActive);
    setSearchText('');
  };

  const superAdmins = [
    {
      id: 1,
      fullName: 'John Doe',
      email: 'john.doe@example.com',
      createdOn: 'Jan 15, 2024',
      status: 'Active'
    },
    {
      id: 2,
      fullName: 'Jane Smith',
      email: 'jane.smith@example.com',
      createdOn: 'Feb 20, 2024',
      status: 'Invited'
    }
  ];

  const openVerifyIdentityModal = () => {
    setIsVerifyModalOpen(true);
  };

  const closeVerifyIdentityModal = () => {
    setIsVerifyModalOpen(false);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handleResendInvite = () => {
    toast.success(
      'An invitation has been sent to [Full Name]. Once fully registered, their account will be enabled and active'
    );
  };

  return (
    <div>
      <div className="my-6 flex items-center justify-between">
        <p className="text-xl font-normal text-black">Super Admins</p>
        <div className="flex items-center space-x-4">
          {searchActive && (
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white p-2.5 text-sm text-black outline-none"
              placeholder="Search"
            />
          )}
          <button
            onClick={toggleSearch}
            className={`rounded-lg p-2 ${
              searchActive
                ? 'bg-red-600 text-white'
                : 'bg-transparent text-gray-500'
            }`}
          >
            {searchActive ? <X /> : <Search />}
          </button>
          <Button onClick={onInviteClick} className="bg-red-600 text-white">
            Invite New
          </Button>
        </div>
      </div>
      <div className="rounded-xl bg-white p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <button
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
                className={`rounded-full text-gray-600 ${
                  currentPage === 1 ? 'opacity-50' : ''
                }`}
              >
                <ChevronFirst className="size-5" />
              </button>
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className={`rounded-full text-gray-600 ${
                  currentPage === 1 ? 'opacity-50' : ''
                }`}
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="rounded-full bg-pink-100 px-4 py-2 text-gray-800">
                {currentPage}
              </div>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className={`rounded-full text-gray-600 ${
                  currentPage === totalPages ? 'opacity-50' : ''
                }`}
              >
                <ChevronRight className="size-5" />
              </button>
              <button
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                className={`rounded-full text-gray-600 ${
                  currentPage === totalPages ? 'opacity-50' : ''
                }`}
              >
                <ChevronLast className="size-5" />
              </button>
            </div>
          </div>
          <p className="text-black">1-2 of 2</p>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-gray-300 bg-white">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="font-medium uppercase text-gray-400">
                <th className="p-4 text-left">
                  <Checkbox />
                </th>
                <th className="p-4 text-left">Full Name</th>
                <th className="p-4 text-left">Email Address</th>
                <th className="p-4 text-left">Created on</th>
                <th className="w-32 p-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {superAdmins.map((admin) => (
                <tr key={admin.id} className="border-t border-gray-300">
                  <td className="p-4 text-gray-400">
                    <Checkbox />
                  </td>
                  <td className="p-4 text-gray-800">{admin.fullName}</td>
                  <td className="p-4 text-gray-800">{admin.email}</td>
                  <td className="p-4 text-gray-800">{admin.createdOn}</td>
                  <td className="p-3">
                    {admin.status === 'Active' ? (
                      <Badge className="bg-teal-100 px-7 py-2 text-base font-normal text-teal-700 hover:bg-blue-900 hover:text-white">
                        Active
                      </Badge>
                    ) : (
                      <Badge className="bg-yellow-100 px-5 py-2 text-base font-normal text-yellow-700 hover:bg-blue-900 hover:text-white">
                        Inactive
                      </Badge>
                    )}
                  </td>
                  <td className="bg-white p-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="text-gray-600">
                          <MoreHorizontal className="size-5" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="w-48 border-none bg-white text-black shadow-lg"
                      >
                        <DropdownMenuItem
                          onClick={onEditClick}
                          className="flex items-center space-x-2 hover:bg-gray-100"
                        >
                          <Edit className="h-4 w-4" />
                          <span>Edit</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center space-x-2 hover:bg-gray-100">
                          <Trash className="h-4 w-4" />
                          <span>Disable</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={handleResendInvite}
                          className="flex items-center space-x-2 hover:bg-gray-100"
                        >
                          <Mail className="h-4 w-4" />
                          <span>Resend Invite</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={openVerifyIdentityModal}
                          className="flex items-center space-x-2 hover:bg-gray-100"
                        >
                          <Trash className="h-4 w-4" />
                          <span>Delete</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <VerifyIdentityModal
        isModalOpen={isVerifyModalOpen}
        closeModal={closeVerifyIdentityModal}
      />
    </div>
  );
};

export default SuperAdminTable;
