'use client';
import Spinner from '@/components/spinner';
import { useToast } from '@/components/ui/use-toast';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useGetAdminUsers } from '@/react-query/hooks/adminUser/useGetAllAdminUsers';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Search,
  X
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';

interface SuperAdminTableProps {
  onInviteClick: () => void;
}

const SuperAdminTable = ({ onInviteClick }: SuperAdminTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const usersPerPage = 10;

  const { toast } = useToast();

  const { data: session } = useSession();
  const token = session?.user?.token;

  const { data, error, isLoading } = useGetAdminUsers({ token });

  const filteredUsers = data?.adminUsers.filter(
    (admin) =>
      `${admin.first_name} ${admin.last_name}`
        .toLowerCase()
        .includes(searchText.toLowerCase()) ||
      admin.email.toLowerCase().includes(searchText.toLowerCase())
  );

  const totalPages = Math.ceil((filteredUsers?.length || 0) / usersPerPage);

  const toggleSearch = () => {
    setSearchActive(!searchActive);
    setSearchText('');
    setCurrentPage(1);
  };

  useEffect(() => {
    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to Fetch Admin Users',
        variant: 'destructive'
      });
    }
  }, [error]);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const startIndex = (currentPage - 1) * usersPerPage;
  const currentUsers = filteredUsers?.slice(
    startIndex,
    startIndex + usersPerPage
  );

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
          <p className="text-black">
            {currentPage}-{totalPages} of {totalPages}
          </p>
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
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="p-4 text-center text-gray-500">
                    <Spinner />
                  </td>
                </tr>
              ) : currentUsers && currentUsers.length > 0 ? (
                currentUsers.map((admin) => (
                  <tr key={admin.user_id} className="border-t border-gray-300">
                    <td className="p-4 text-gray-400">
                      <Checkbox />
                    </td>
                    <td className="p-4 text-gray-800">
                      {admin.first_name} {admin.last_name}
                    </td>
                    <td className="p-4 text-gray-800">{admin.email}</td>
                    <td className="p-4 text-gray-800">
                      {new Date(admin.created_at).toLocaleDateString()}
                    </td>
                    <td className="p-3">
                      {admin.status === 'approved' ? (
                        <Badge className="bg-teal-100 px-7 py-2 text-base font-normal text-teal-700 hover:bg-blue-900 hover:text-white">
                          Active
                        </Badge>
                      ) : (
                        <Badge className="bg-yellow-100 px-5 py-2 text-base font-normal text-yellow-700 hover:bg-blue-900 hover:text-white">
                          Inactive
                        </Badge>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <button className="text-gray-600">
                        <MoreHorizontal className="size-5" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-4 text-center text-gray-500">
                    No user available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminTable;
