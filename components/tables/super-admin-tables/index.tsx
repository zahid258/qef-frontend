/* eslint-disable max-lines */
'use client';
import {
  BanIcon,
  CheckCircle,
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  Edit,
  Mail,
  Search,
  Trash,
  X
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import DisableSuperAdminModal from '@/components/modal/disable-super-admin-modal';
import EnableSuperAdminModal from '@/components/modal/enable-super-admin-modal';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Table, TableHeaders } from '@/components/ui/table';
import { IAdminUser } from '@/interface/super-admin/getAllAdminUser';
import { useDeleteAdminUser } from '@/react-query/hooks/admin/useDeleteAdmin';
import { useEnableDisableAdminUser } from '@/react-query/hooks/adminUser/useEnableDIsableAdmin';
import { useInviteNewAdmin } from '@/react-query/hooks/adminUser/useInviteNewAdmin';
import { useGetSuperAdminUsers } from '@/react-query/hooks/superAdminUser/useGetAllSuperAdminUsers';
import { formatDate } from '@/utils/formateDate';
import ThreeDotsButton from '../../ui/three-dots-button';

interface SuperAdminTableProps {
  editingUserId?: any;
  onInviteClick: () => void;
  onEditClick: (user: any) => void;
  onSuperAdminClick: () => void;
}

const SuperAdminTable = ({
  onInviteClick,
  onEditClick,
  editingUserId
}: SuperAdminTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [pageSize, setPageSize] = useState(10);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { data: superAdmins, error } = useGetSuperAdminUsers({
    token
    //TODO: need to add this parameter
    //page: currentPage,
    //limit: pageSize
  });
  const [sortType, setSortType] = useState<string | null>('desc');
  const [filteredUsers, setFilteredUsers] = useState<IAdminUser[]>([]);
  const [currentUsers, setCurrentUsers] = useState<IAdminUser[]>([]);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    if (superAdmins && superAdmins?.adminUsers?.length > 0) {
      const tempFilteredUsers = superAdmins?.adminUsers?.filter(
        (admin) =>
          `${admin.first_name} ${admin.last_name}`
            .toLowerCase()
            .includes(searchText.toLowerCase()) ||
          admin.email.toLowerCase().includes(searchText.toLowerCase())
      );
      const tempTotalPages = Math.ceil(
        (tempFilteredUsers?.length || 0) / pageSize
      );
      setTotalPages(tempTotalPages);

      if (tempFilteredUsers && tempFilteredUsers?.length > 0) {
        setFilteredUsers([...tempFilteredUsers]);
      }
    }
  }, [superAdmins, searchText]);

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
    setSearchActive((prev) => !prev);
    setSearchText('');
    setCurrentPage(1);

    // Focus on the search input when search is activated
    if (!searchActive) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 0);
    }
  };

  useEffect(() => {
    if (error) {
      toast.error(
        error.message || 'Something went wrong while fetching users.'
      );
    }
  }, [error]);

  const {
    mutateAsync: updateAdminStatus,
    isPending,
    isError,
    isSuccess
  } = useEnableDisableAdminUser({ token });

  const onConfirmEnable = async () => {
    if (selectedUserId) {
      await updateAdminStatus({ userId: selectedUserId, status: 'approved' });

      if (isSuccess) {
        toast.success('Super Admin enabled successfully.');
      }

      if (isError) {
        toast.error('Super Admin not enabled');
      }
      closeEnableModal();
    }
  };

  const onConfirmDisable = async () => {
    if (selectedUserId) {
      await updateAdminStatus({ userId: selectedUserId, status: 'disabled' });

      if (isSuccess) {
        toast.success('Super Admin disabled successfully.');
      }

      if (isError) {
        toast.error('Super Admin not disabled');
      }
      closeDisableModal();
    }
  };

  const openVerifyIdentityModal = () => {
    setIsVerifyModalOpen(true);
  };

  const closeVerifyIdentityModal = () => {
    setIsVerifyModalOpen(false);
    setSelectedUserId(null);
  };

  useEffect(() => {
    const startIndex = (currentPage - 1) * pageSize;
    let tempSortedUsers: any = [];

    if (filteredUsers?.length > 0 && sortType) {
      if (sortType == 'desc') {
        tempSortedUsers = filteredUsers?.sort(
          (a, b) =>
            new Date(b.created_at as string).getTime() -
            new Date(a.created_at as string).getTime()
        );
      } else if (sortType == 'asc') {
        tempSortedUsers = filteredUsers?.sort(
          (a, b) =>
            new Date(a.created_at as string).getTime() -
            new Date(b.created_at as string).getTime()
        );
      }

      if (tempSortedUsers && tempSortedUsers?.length > 0) {
        const tempCurrentUsers = tempSortedUsers?.slice(
          startIndex,
          startIndex + pageSize
        );

        if (tempCurrentUsers && tempCurrentUsers?.length > 0) {
          setCurrentUsers([...tempCurrentUsers]);
        }
      }
    }
  }, [filteredUsers, sortType, currentPage]);

  const onSort = () => {
    if (sortType == 'asc') {
      setSortType('desc');
    } else if (sortType == 'desc') {
      setSortType('asc');
    }
  };

  const {
    mutate: inviteAdmin,
    isSuccess: inviteSuccess,
    isError: inviteError
  } = useInviteNewAdmin();

  const { mutateAsync: deleteUser } = useDeleteAdminUser();

  const handleResendInvite = (
    email: string,
    fullName: string,
    token: string
  ) => {
    inviteAdmin({ email, fullName, token, resend: true });
  };

  useEffect(() => {
    if (inviteSuccess) {
      toast.success(
        `Invitation has been sent. Once fully registered, their account will be enabled and active.`
      );
    }

    if (inviteError) {
      toast.error(`Failed to send invitation. Please try again.`);
    }
  }, [inviteSuccess, inviteError]);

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

  const selectedUserIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (selectedUserId !== null) {
      selectedUserIdRef.current = selectedUserId;
    }
  }, [selectedUserId]);

  const handleDeleteSuperAdmin = async () => {
    if (!selectedUserIdRef.current) return;

    try {
      await deleteUser({ token, userId: selectedUserIdRef.current });
      toast.success('Super Admin deleted successfully');
    } catch (error: any) {
      toast.error(error?.message);
    }
  };

  return (
    <div className="w-full">
      <div className="my-6 flex flex-row justify-between md:flex-row md:items-center">
        <p className="text-xl font-normal text-black">Super Admins</p>
        <div className="flex items-center space-x-4">
          {searchActive && (
            <input
              ref={searchInputRef}
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white p-2.5 text-xs text-black outline-none md:p-[0.4rem] md:text-sm"
              placeholder="Search"
            />
          )}
          <button
            onClick={toggleSearch}
            className={`rounded-lg p-1.5 ${
              searchActive
                ? 'bg-maroon text-white'
                : 'bg-transparent text-gray-500'
            }`}
          >
            {searchActive ? <X /> : <Search />}
          </button>
          <Button
            onClick={onInviteClick}
            className="bg-maroon text-xs text-white md:text-sm"
          >
            Invite New
          </Button>
        </div>
      </div>
      <div className="w-full rounded-xl bg-white p-5">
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
              onClick={() => setCurrentPage((prev) => prev - 1)}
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
              onClick={() => setCurrentPage((prev) => prev + 1)}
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

          <div className="flex gap-4">
            <div className="flex h-8 items-center">
              <span className="text-black">
                Admins {currentUsers.length} out of {filteredUsers.length}
              </span>
            </div>
            <p className="flex h-8 items-center text-black">
              page {currentPage} of {totalPages}
            </p>
            <div className="flex h-8 items-center gap-2">
              <span className="text-gray-600">Show</span>
              <Select
                value={String(pageSize)}
                onValueChange={(value) => {
                  setPageSize(Number(value));
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="h-8 w-[70px] border-gray-200 bg-white text-black">
                  <SelectValue placeholder="50" />
                </SelectTrigger>
                <SelectContent className="bg-white text-gray-900">
                  <SelectItem value="10" className="hover:bg-gray-100">
                    10
                  </SelectItem>
                  <SelectItem value="20" className="hover:bg-gray-100">
                    20
                  </SelectItem>
                  <SelectItem value="50" className="hover:bg-gray-100">
                    50
                  </SelectItem>
                  <SelectItem value="100" className="hover:bg-gray-100">
                    100
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <Table>
          <TableHeaders
            headers={[
              { title: <Checkbox disabled />, className: 'text-left w-[5%]' },
              { title: 'Full Name', className: 'text-left w-[25%]' },
              { title: 'Email Address', className: 'text-left w-[30%]' },
              { title: 'Created on', className: 'text-left w-[20%]' },
              { title: 'Status', className: 'text-center w-[15%]' },
              { title: '', className: 'text-right w-[5%]' }
            ]}
            onSort={onSort}
            sortKey="Created on"
            sortType={sortType}
          />
          <tbody>
            {currentUsers && currentUsers.length > 0 ? (
              currentUsers.map((admin) => (
                <tr
                  key={admin.user_id}
                  className={`border-t border-gray-300 hover:bg-gray-100 ${
                    admin.user_id === editingUserId ? 'bg-gray-100' : ''
                  } `}
                >
                  <td className="p-4">
                    <Checkbox disabled />
                  </td>
                  <td className="p-4 text-black">{`${admin.first_name} ${admin.last_name}`}</td>
                  <td className="p-4 text-black">{admin.email}</td>
                  <td className="p-4 text-black">
                    {formatDate(admin.created_at)}
                  </td>
                  <td className="w-32 p-4 text-center">
                    {admin?.status === 'approved' ? (
                      <Badge className="tealGreen-style  inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#4DD4C340] ">
                        {admin?.status?.toUpperCase()}
                      </Badge>
                    ) : admin?.status === 'invited' ? (
                      <Badge className="gray-style  inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#6C757D40] ">
                        {admin?.status?.toUpperCase()}
                      </Badge>
                    ) : admin?.status === 'pending' ? (
                      <Badge className="golden-style  inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#CF951740] ">
                        {admin?.status?.toUpperCase()}
                      </Badge>
                    ) : admin?.status === 'rejected' ? (
                      <Badge className="red-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-customRed ">
                        {admin?.status?.toUpperCase()}
                      </Badge>
                    ) : admin?.status === 'disabled' ? (
                      <Badge className="gray-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-customRed ">
                        {admin?.status?.toUpperCase()}
                      </Badge>
                    ) : null}
                  </td>
                  <td className="relative p-4 text-right">
                    <div
                      ref={(ref) => (dropdownRefs.current[admin.user_id] = ref)}
                    >
                      <ThreeDotsButton
                        onClick={() => toggleDropdown(admin.user_id)}
                      />
                      {dropdownStates[admin.user_id] && (
                        <div className="absolute right-0 z-10 mt-2 w-48 rounded-lg border border-gray-300 bg-white shadow-md">
                          <ul className="flex flex-col">
                            <li className="hover:bg-gray-100">
                              <button
                                onClick={() => {
                                  onEditClick(admin);
                                  closeAllDropdowns();
                                }}
                                className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                              >
                                <Edit className="h-4 w-4" />
                                <span>Edit</span>
                              </button>
                            </li>
                            {admin?.status === 'disabled' && (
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
                            )}
                            {admin?.status === 'approved' && (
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
                            )}
                            <li className="hover:bg-gray-100">
                              <button
                                onClick={() => {
                                  handleResendInvite(
                                    admin.email,
                                    `${admin.first_name} ${admin.last_name}`,
                                    token
                                  );
                                  closeAllDropdowns();
                                }}
                                className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                              >
                                <Mail className="h-4 w-4" />
                                <span>Resend Invite</span>
                              </button>
                            </li>

                            {admin?.status === 'disabled' && (
                              <li className="rounded-2xl hover:bg-gray-100">
                                <button
                                  onClick={() => {
                                    if (
                                      user?.user_id == String(admin?.user_id)
                                    ) {
                                      toast.error(
                                        'Super Admin cannot delete himself'
                                      );
                                    } else {
                                      openVerifyIdentityModal();
                                      closeAllDropdowns();
                                      setSelectedUserId(admin.user_id);
                                    }
                                  }}
                                  className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                >
                                  <Trash className="h-4 w-4" />
                                  <span>Delete</span>
                                </button>
                              </li>
                            )}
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
        </Table>
        <div className="mt-4">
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
                onClick={() => setCurrentPage((prev) => prev - 1)}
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
                onClick={() => setCurrentPage((prev) => prev + 1)}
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

            <div className="flex gap-4">
              <div className="flex h-8 items-center">
                <span className="text-black">
                  Admins {currentUsers.length} out of {filteredUsers.length}
                </span>
              </div>
              <p className="flex h-8 items-center text-black">
                page {currentPage} of {totalPages}
              </p>
              <div className="flex h-8 items-center gap-2">
                <span className="text-gray-600">Show</span>
                <Select
                  value={String(pageSize)}
                  onValueChange={(value) => {
                    setPageSize(Number(value));
                    setCurrentPage(1);
                  }}
                >
                  <SelectTrigger className="h-8 w-[70px] border-gray-200 bg-white text-black">
                    <SelectValue placeholder="50" />
                  </SelectTrigger>
                  <SelectContent className="bg-white text-gray-900">
                    <SelectItem value="10" className="hover:bg-gray-100">
                      10
                    </SelectItem>
                    <SelectItem value="20" className="hover:bg-gray-100">
                      20
                    </SelectItem>
                    <SelectItem value="50" className="hover:bg-gray-100">
                      50
                    </SelectItem>
                    <SelectItem value="100" className="hover:bg-gray-100">
                      100
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <VerifyIdentityModal
        isModalOpen={isVerifyModalOpen}
        closeModal={closeVerifyIdentityModal}
        entityName="Super Admin"
        onDelete={handleDeleteSuperAdmin}
      />
      <EnableSuperAdminModal
        isModalOpen={isEnableModalOpen}
        closeModal={closeEnableModal}
        onConfirm={onConfirmEnable}
        isPending={isPending}
      />
      <DisableSuperAdminModal
        isModalOpen={isDisableModalOpen}
        closeModal={closeDisableModal}
        onConfirm={onConfirmDisable}
        isPending={isPending}
      />
    </div>
  );
};

export default SuperAdminTable;
