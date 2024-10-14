'use client';
import DisableSuperAdminModal from '@/components/modal/disable-super-admin-modal';
import EnableSuperAdminModal from '@/components/modal/enable-super-admin-modal';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useEnableDisableAdminUser } from '@/react-query/hooks/adminUser/useEnableDIsableAdmin';
import { useGetAdminUsers } from '@/react-query/hooks/adminUser/useGetAllAdminUsers';
import {
  BanIcon,
  CheckCircle,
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
import { useSession } from 'next-auth/react';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

interface SuperAdminTableProps {
  onInviteClick: () => void;
  onEditClick: () => void;
  onSuperAdminClick: () => void;
}

interface SuperAdmin {
  id: number;
  fullName: string;
  email: string;
  createdOn: string;
  status: string;
}

const SuperAdminTable = ({
  onInviteClick,
  onEditClick,
  onSuperAdminClick
}: SuperAdminTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const usersPerPage = 10;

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
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [isEnableModalOpen, setIsEnableModalOpen] = useState(false);
  const [isDisableModalOpen, setIsDisableModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  const handleEnableAdmin = (userId: number) => {
    setSelectedUserId(userId);
    setIsEnableModalOpen(true);
  };

  const handleDisableAdmin = (userId: number) => {
    setSelectedUserId(userId);
    setIsDisableModalOpen(true);
  };

  const closeEnableModal = () => {
    setIsEnableModalOpen(false);
    setSelectedUserId(null);
  };

  const closeDisableModal = () => {
    setIsDisableModalOpen(false);
    setSelectedUserId(null);
  };

  const toggleSearch = () => {
    setSearchActive(!searchActive);
    setSearchText('');
    setCurrentPage(1);
  };

  useEffect(() => {
    if (error) {
      toast.error('Failed to fetch admin users.');
    }
  }, [error]);

  const superAdmins: SuperAdmin[] = [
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

  const {
    mutateAsync: updateAdminStatus,
    isError,
    isSuccess
  } = useEnableDisableAdminUser({ token });

  const onConfirmEnable = () => {
    if (selectedUserId) {
      updateAdminStatus({ userId: selectedUserId, status: 'approved' });
      if (isSuccess) {
        toast.success('Admin enabled successfully.');
        closeEnableModal();
      } else {
        toast.error('Admin not enabled');
        closeEnableModal();
      }
    }
  };

  const onConfirmDisable = () => {
    if (selectedUserId) {
      updateAdminStatus({ userId: selectedUserId, status: 'pending' });
      if (isSuccess) {
        toast.success('Admin disabled successfully.');
        closeDisableModal();
      } else {
        toast.error('Admin not disabled');
        closeDisableModal();
      }
    }
  };

  const openVerifyIdentityModal = () => {
    setIsVerifyModalOpen(true);
  };

  const closeVerifyIdentityModal = () => {
    setIsVerifyModalOpen(false);
  };

  const openEnableModal = () => {
    setIsEnableModalOpen(true);
  };

  // const closeEnableModal = () => {
  //   setIsEnableModalOpen(false);
  // };

  const openDisableModal = () => {
    setIsDisableModalOpen(true);
  };

  // const closeDisableModal = () => {
  //   setIsDisableModalOpen(false);
  // };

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

  const handleResendInvite = () => {
    toast.success(
      'An invitation has been sent to [Full Name]. Once fully registered, their account will be enabled and active.'
    );
  };

  const [dropdownStates, setDropdownStates] = useState<{
    [key: number]: boolean;
  }>({});
  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

  const toggleDropdown = (id: number) => {
    setDropdownStates((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const closeAllDropdowns = () => {
    setDropdownStates({});
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      Object.keys(dropdownRefs.current).forEach((key) => {
        const ref = dropdownRefs.current[parseInt(key)];
        if (ref && !ref.contains(event.target as Node)) {
          setDropdownStates((prev) => ({ ...prev, [parseInt(key)]: false }));
        }
      });
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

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

        <div className="mt-6 rounded-xl border border-gray-300 bg-white">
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
                <th className="p-4 text-right"></th>
              </tr>
            </thead>
            <tbody>
              {currentUsers && currentUsers.length > 0 ? (
                currentUsers.map((admin) => (
                  <tr key={admin.user_id} className="border-t border-gray-300">
                    <td className="p-4">
                      <Checkbox />
                    </td>
                    <td className="p-4 text-black">{`${admin.first_name} ${admin.last_name}`}</td>
                    <td className="p-4 text-black">{admin.email}</td>
                    <td className="p-4 text-black">
                      {new Date(admin.created_at).toLocaleDateString()}
                    </td>
                    <td className="w-32 p-4 text-center">
                      <Badge
                        variant={
                          admin.status === 'approved'
                            ? 'secondary'
                            : 'destructive'
                        }
                      >
                        {admin.status.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="p-4 text-right">
                      <div
                        ref={(ref) =>
                          (dropdownRefs.current[admin.user_id] = ref)
                        }
                      >
                        <button
                          className="rounded-full"
                          onClick={() => toggleDropdown(admin.user_id)}
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                        {dropdownStates[admin.user_id] && (
                          <div className="absolute right-0 mt-2 w-48 rounded-lg border border-gray-300 bg-white shadow-md">
                            <ul className="flex flex-col">
                              <li className="hover:bg-gray-100">
                                <button
                                  onClick={() => {
                                    openVerifyIdentityModal();
                                    closeAllDropdowns();
                                  }}
                                  className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                >
                                  <CheckCircle className="h-4 w-4" />
                                  <span>Verify Identity</span>
                                </button>
                              </li>
                              <li className="hover:bg-gray-100">
                                <button
                                  onClick={() =>
                                    handleEnableAdmin(admin.user_id)
                                  }
                                  className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                >
                                  <CheckCircle className="h-4 w-4" />
                                  <span>Enable Admin</span>
                                </button>
                              </li>
                              <li className="hover:bg-gray-100">
                                <button
                                  onClick={() =>
                                    handleDisableAdmin(admin.user_id)
                                  }
                                  className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                >
                                  <BanIcon className="h-4 w-4" />
                                  <span>Disable Admin</span>
                                </button>
                              </li>
                              <li className="hover:bg-gray-100">
                                <button
                                  onClick={() => {
                                    handleResendInvite();
                                    closeAllDropdowns();
                                  }}
                                  className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                >
                                  <Mail className="h-4 w-4" />
                                  <span>Resend Invite</span>
                                </button>
                              </li>
                              <li className="hover:bg-gray-100">
                                <button
                                  onClick={() => {
                                    onEditClick();
                                    closeAllDropdowns();
                                  }}
                                  className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                >
                                  <Edit className="h-4 w-4" />
                                  <span>Edit</span>
                                </button>
                              </li>
                              <li className="hover:bg-gray-100">
                                <button
                                  onClick={() => {
                                    toast.success('Admin has been deleted.');
                                    closeAllDropdowns();
                                  }}
                                  className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                >
                                  <Trash className="h-4 w-4" />
                                  <span>Delete</span>
                                </button>
                              </li>
                            </ul>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-4 text-center text-gray-500">
                    No super admins found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <VerifyIdentityModal
        isModalOpen={isVerifyModalOpen}
        closeModal={closeVerifyIdentityModal}
      />
      <EnableSuperAdminModal
        isModalOpen={isEnableModalOpen}
        closeModal={closeEnableModal}
        onConfirm={onConfirmEnable}
      />
      <DisableSuperAdminModal
        isModalOpen={isDisableModalOpen}
        closeModal={closeDisableModal}
        onConfirm={onConfirmDisable}
      />
    </div>
  );
};

export default SuperAdminTable;
