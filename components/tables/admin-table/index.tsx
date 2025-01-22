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
import DisableAdminModal from '@/components/modal/disable-admin-modal';
import EnableAdminModal from '@/components/modal/enable-admin-modal';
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Table, TableHeaders } from '@/components/ui/table';
import ThreeDot from '@/components/ui/ThreeDot';
import { useTournament } from '@/context/TournamentContext';
import { IAdminUser } from '@/interface/admin/getAllAdmins';
import { useDeleteAdminUser } from '@/react-query/hooks/admin/useDeleteAdmin';
import { useGetAllAdmins } from '@/react-query/hooks/admin/useGetAllAdmins';
import { useEnableDisableAdminUser } from '@/react-query/hooks/adminUser/useEnableDIsableAdmin';
import { formatDate } from '@/utils/formateDate';
import { useInviteAdmin } from '../../../react-query/hooks/admin/useInviteAdmin';

interface AdminTableProps {
  onInviteClick: () => void;
  selectedAdmin: any;
  onDetailClick: (admin: IAdminUser) => void;
  onEditClick: (userId: IAdminUser) => void;
}

const AdminTable = ({
  onInviteClick,
  onEditClick,
  onDetailClick,
  selectedAdmin
}: AdminTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [debouncedSearchText, setDebouncedSearchText] = useState(searchText);
  const [pageSize, setPageSize] = useState(10);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { tournamentId } = useTournament();

  const { mutateAsync: deleteUser } = useDeleteAdminUser();

  const { data: adminsNew, error } = useGetAllAdmins({
    token,
    tournamentId: Number(tournamentId),
    page: currentPage,
    limit: pageSize,
    search: debouncedSearchText
  });

  //debounce the search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

  const adminUsers = adminsNew?.adminUsers.data;

  const totalAdmins = adminsNew?.adminUsers.total;
  const totalPages = Math.ceil((adminsNew?.adminUsers.total || 0) / pageSize);

  //move between the pagination
  const goToFirstPage = () => setCurrentPage(1);
  const goToPreviousPage = () =>
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  const goToNextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const goToLastPage = () => setCurrentPage(totalPages);

  const sortedAdmins =
    adminsNew?.adminUsers.data
      .slice()
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      ) || [];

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

    if (!searchActive) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 0);
    }
  };

  useEffect(() => {
    if (error) {
      toast.error('Failed to fetch Admins.');
    }
  }, [error]);

  const {
    mutate: updateAdminStatus,
    isError,
    isSuccess
  } = useEnableDisableAdminUser({ token });

  const onConfirmEnable = () => {
    if (selectedUserId) {
      updateAdminStatus({ userId: selectedUserId, status: 'approved' });

      if (isSuccess) {
        toast.success('Admin enabled successfully.');
      }

      if (isError) {
        toast.error('Admin not enabled');
      }
      closeEnableModal();
    }
  };

  const onConfirmDisable = () => {
    if (selectedUserId) {
      updateAdminStatus({ userId: selectedUserId, status: 'disabled' });

      if (isSuccess) {
        toast.success('Admin disabled successfully.');
      }

      if (isError) {
        toast.error('Admin not disabled');
      }
      closeDisableModal();
    }
  };

  const openVerifyIdentityModal = (userId: number) => {
    setSelectedUserId(userId);
    setIsVerifyModalOpen(true);
  };

  const closeVerifyIdentityModal = () => {
    setIsVerifyModalOpen(false);
  };

  const {
    mutate: inviteAdmin,
    isSuccess: inviteSuccess,
    isError: inviteError
  } = useInviteAdmin();

  const handleResendInvite = (
    email: string,
    fullName: string,
    token: string
  ) => {
    inviteAdmin({
      email,
      fullName,
      token,
      assignedRoles: [],
      resend: true,
      tournamentId
    });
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

  const handleDeleteAdmin = async () => {
    try {
      await deleteUser({ token, userId: selectedUserId });
      toast.success('Delete admin successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    }
  };

  return (
    <div>
      <div className="mb-4 flex flex-row justify-between md:flex-row md:items-center">
        <p className="text-xl font-normal text-black">Admin Management</p>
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
      <div className="h-[92vh] w-full overflow-auto rounded-xl bg-white p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <button
                onClick={goToFirstPage}
                disabled={currentPage === 1}
                className="rounded-full text-gray-600"
              >
                <ChevronFirst />
              </button>
              <button
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
                className="rounded-full text-gray-600"
              >
                <ChevronLeft />
              </button>
              {[...Array(totalPages)].map((_, index) => {
                const pageNumber = index + 1;

                if (
                  pageNumber === 1 ||
                  pageNumber === totalPages ||
                  (pageNumber >= currentPage - 1 &&
                    pageNumber <= currentPage + 1)
                ) {
                  return (
                    <button
                      key={pageNumber}
                      onClick={() => setCurrentPage(pageNumber)}
                      className={`rounded-full px-4 py-2 ${
                        currentPage === pageNumber
                          ? 'bg-pink-100 text-gray-800'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {pageNumber}
                    </button>
                  );
                } else if (
                  (pageNumber === currentPage - 2 && pageNumber > 2) ||
                  (pageNumber === currentPage + 2 &&
                    pageNumber < totalPages - 1)
                ) {
                  return (
                    <span key={pageNumber} className="px-2 text-gray-600">
                      ...
                    </span>
                  );
                }
                return null;
              })}
              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="rounded-full text-gray-600"
              >
                <ChevronRight />
              </button>
              <button
                onClick={goToLastPage}
                disabled={currentPage === totalPages}
                className="rounded-full text-gray-600"
              >
                <ChevronLast />
              </button>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-8 items-center">
              <span className="text-black">
                Admins {adminUsers?.length} out of {totalAdmins || 0}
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

        <Table minWidth="60rem">
          <TableHeaders
            headers={[
              { title: <Checkbox disabled />, className: 'text-left w-[1%]' },
              { title: 'Name.', className: 'text-left w-[20%]' },
              { title: 'Email Address', className: 'text-left w-[25%]' },
              { title: 'Role Categories', className: 'text-left w-[10%]' },
              { title: 'Created on', className: 'text-left w-[15%]' },
              { title: 'Status', className: 'text-center w-[10%]' },
              { title: '', className: 'text-right w-[1%]' }
            ]}
          />
          <tbody>
            {adminUsers && adminUsers.length > 0 ? (
              sortedAdmins?.map((admin) => (
                <tr
                  key={admin.user_id}
                  className={`border-t border-gray-300 hover:cursor-pointer hover:bg-gray-100 ${
                    selectedAdmin?.user_id === admin?.user_id
                      ? 'bg-gray-100'
                      : ''
                  }`}
                >
                  <td className="p-4" onClick={() => onDetailClick(admin)}>
                    <Checkbox disabled />
                  </td>
                  <td
                    className="p-4 text-black"
                    onClick={() => onDetailClick(admin)}
                  >{`${admin.first_name} ${admin.last_name}`}</td>
                  <td
                    className="p-4 text-black"
                    onClick={() => onDetailClick(admin)}
                  >
                    {admin.email}
                  </td>
                  <td
                    className="p-4 text-black"
                    onClick={() => onDetailClick(admin)}
                  >
                    {admin.roleCategories.length}
                  </td>
                  <td
                    className="p-4 text-black"
                    onClick={() => onDetailClick(admin)}
                  >
                    {formatDate(admin.created_at)}
                  </td>
                  <td className="w-32 p-4 text-center">
                    {admin.status === 'approved' ? (
                      <Badge className="tealGreen-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#4DD4C340]">
                        {admin.status.toUpperCase()}
                      </Badge>
                    ) : admin.status === 'invited' ? (
                      <Badge className="golden-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#CF951740]">
                        {admin.status.toUpperCase()}
                      </Badge>
                    ) : admin.status === 'pending' ? (
                      <Badge className="golden-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#CF951740]">
                        {admin.status.toUpperCase()}
                      </Badge>
                    ) : admin.status === 'rejected' ? (
                      <Badge className="red-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-customRed">
                        {admin.status.toUpperCase()}
                      </Badge>
                    ) : admin.status === 'disabled' ? (
                      <Badge className="gray-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-customRed">
                        {admin.status.toUpperCase()}
                      </Badge>
                    ) : null}
                  </td>
                  <td className="relative p-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger className="outline-none">
                        <ThreeDot />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem
                          onClick={() => onEditClick(admin)}
                          className="flex items-center space-x-2"
                        >
                          <Edit className="h-4 w-4" />
                          <span>Edit</span>
                        </DropdownMenuItem>

                        {admin.status === 'disabled' && (
                          <DropdownMenuItem
                            onClick={() => handleEnableAdmin(admin.user_id)}
                            className="flex items-center space-x-2"
                          >
                            <CheckCircle className="h-4 w-4" />
                            <span>Enable Admin</span>
                          </DropdownMenuItem>
                        )}

                        {admin.status === 'approved' && (
                          <DropdownMenuItem
                            onClick={() => handleDisableAdmin(admin.user_id)}
                            className="flex items-center space-x-2"
                          >
                            <BanIcon className="h-4 w-4" />
                            <span>Disable Admin</span>
                          </DropdownMenuItem>
                        )}

                        <DropdownMenuItem
                          onClick={() =>
                            handleResendInvite(
                              admin.email,
                              `${admin.first_name} ${admin.last_name}`,
                              token
                            )
                          }
                          className="flex items-center space-x-2"
                        >
                          <Mail className="h-4 w-4" />
                          <span>Resend Invite</span>
                        </DropdownMenuItem>

                        {admin.status === 'disabled' && (
                          <DropdownMenuItem
                            onClick={() =>
                              openVerifyIdentityModal(admin.user_id)
                            }
                            className="flex items-center space-x-2"
                          >
                            <Trash className="h-4 w-4" />
                            <span>Delete</span>
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-500">
                  No admins found.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
        <div className="mt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                  className="rounded-full text-gray-600"
                >
                  <ChevronFirst />
                </button>
                <button
                  onClick={goToPreviousPage}
                  disabled={currentPage === 1}
                  className="rounded-full text-gray-600"
                >
                  <ChevronLeft />
                </button>
                {[...Array(totalPages)].map((_, index) => {
                  const pageNumber = index + 1;

                  if (
                    pageNumber === 1 ||
                    pageNumber === totalPages ||
                    (pageNumber >= currentPage - 1 &&
                      pageNumber <= currentPage + 1)
                  ) {
                    return (
                      <button
                        key={pageNumber}
                        onClick={() => setCurrentPage(pageNumber)}
                        className={`rounded-full px-4 py-2 ${
                          currentPage === pageNumber
                            ? 'bg-pink-100 text-gray-800'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {pageNumber}
                      </button>
                    );
                  } else if (
                    (pageNumber === currentPage - 2 && pageNumber > 2) ||
                    (pageNumber === currentPage + 2 &&
                      pageNumber < totalPages - 1)
                  ) {
                    return (
                      <span key={pageNumber} className="px-2 text-gray-600">
                        ...
                      </span>
                    );
                  }
                  return null;
                })}
                <button
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages}
                  className="rounded-full text-gray-600"
                >
                  <ChevronRight />
                </button>
                <button
                  onClick={goToLastPage}
                  disabled={currentPage === totalPages}
                  className="rounded-full text-gray-600"
                >
                  <ChevronLast />
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-8 items-center">
                <span className="text-black">
                  Admins {adminUsers?.length} out of {totalAdmins || 0}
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
        entityName="Admin"
        onDelete={handleDeleteAdmin}
      />
      <EnableAdminModal
        isModalOpen={isEnableModalOpen}
        closeModal={closeEnableModal}
        onConfirm={onConfirmEnable}
      />
      <DisableAdminModal
        isModalOpen={isDisableModalOpen}
        closeModal={closeDisableModal}
        onConfirm={onConfirmDisable}
      />
    </div>
  );
};

export default AdminTable;
