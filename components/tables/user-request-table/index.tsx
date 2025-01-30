/* eslint-disable max-lines */
'use client';
import { Key } from 'readline';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  User2
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import FloatingMenuUserRequest from '@/components/floating-menu-user-request';
import PrintBadgeModal from '@/components/modal/print-badge-modal';
import ProtectedModal from '@/components/modal/protected-modal';
import RequestUser from '@/components/modal/request-accept';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Table } from '@/components/ui/table';
import ThreeDotsButton from '@/components/ui/three-dots-button';
import { useTournament } from '@/context/TournamentContext';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import Edit from '@/public/edit.svg';
import Filter from '@/public/filter.svg';
import Filter_Red from '@/public/Filter_Red.svg';
import RedUser from '@/public/red_user.svg';
import { useEnableDisableUser } from '@/react-query/hooks/users/useEnableDisableUser';
import { useGetAllUsers } from '@/react-query/hooks/users/useGetAllUsers';
import { hasPermission } from '@/utils/hasPermission';

interface Filters {
  roleCategory: string;
  roleCategoryId?: string | number;
  subRoleCategory: string;
  subRoleCategoryId?: string | number;
  userStatus: string;
}

interface UserTableProps {
  searchText: string;
  onRowClick: (user: IUser) => void;
  onEditUser: (user: IUser) => void;
  selectedUser: IUser | null;
  editingUser: IUser | null;
  newUserModalOpen: boolean;
  filters: Filters;
}

const UserRequestTable: React.FC<UserTableProps> = ({
  searchText,
  onEditUser,
  filters,
  selectedUser,
  onRowClick
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [dropdownStates, setDropdownStates] = useState<{
    [key: number]: boolean;
  }>({});

  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const [isPrintBadgeModalOpen, setIsPrintBadgeModalOpen] = useState(false);
  const [debouncedSearchText, setDebouncedSearchText] = useState(searchText);
  const [isSelectAll, setIsSelectAll] = useState<boolean>(false);
  const [isFloatingMenuVisible, setIsFloatingMenuVisible] = useState(false);
  const [selectedUserIds, setSelectedUserIds] = useState<Set<Key>>(new Set());
  const [userStatus, setUserStatus] = useState('rejected,pending');
  const [selectedReason, setSelectedReason] = useState('');
  const [protect, setIsProtected] = useState(false);
  const [pageSize, setPageSize] = useState(50);

  const [sortConfig, setSortConfig] = useState<{
    key: string | null;
    direction: 'asc' | 'desc' | null;
  }>({
    key: null,
    direction: null
  });

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const permissions = user?.permissions;
  const role = user?.role;

  const { tournamentId } = useTournament();

  useEffect(() => {
    if (filters.userStatus === 'Pending') {
      setUserStatus('pending');
    } else if (filters.userStatus === 'Rejected') {
      setUserStatus('rejected');
    } else {
      setUserStatus('rejected,pending');
    }
  }, [filters]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

  useEffect(() => {
    setIsFloatingMenuVisible(selectedUserIds.size > 0);
  }, [selectedUserIds]);

  // Fetch users using the custom hook
  const userQueryParams = useMemo(() => {
    const baseParams = {
      token,
      page: currentPage,
      limit: pageSize,
      search: debouncedSearchText,
      tournamentId: tournamentId,
      roleCategoryId: String(filters.roleCategoryId),
      subRoleCategoryId: String(filters.subRoleCategoryId),
      status: userStatus
    };

    return user?.role === 'Admin'
      ? { ...baseParams, adminId: user.user_id }
      : baseParams;
  }, [
    token,
    currentPage,
    pageSize,
    debouncedSearchText,
    tournamentId,
    filters.roleCategoryId,
    filters.subRoleCategoryId,
    userStatus,
    user?.role,
    user?.user_id
  ]);

  // Fetch users using the custom hook with memoized params
  const { data } = useGetAllUsers(userQueryParams);

  const { mutateAsync: updateUserStatus, isPending } = useEnableDisableUser({
    token
  });

  // Handle pagination
  const totalPages = data?.totalPages || 1;
  const paginatedData = data?.data || [];

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const toggleDropdown = (id: number) => {
    setDropdownStates((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const closeAllDropdowns = () => {
    setDropdownStates({});
  };

  const onEditClick = (user: IUser) => {
    onEditUser(user);
    closeAllDropdowns();
  };

  const handleSelectAllChange = (checked: boolean) => {
    setIsSelectAll(checked);
    setSelectedUserIds(
      new Set(checked ? paginatedData.map((user) => user.userId) : [])
    );
  };

  const handleUnselectAll = () => {
    setSelectedUserIds(new Set());
    setIsSelectAll(false);
  };

  const handleIndividualCheckboxChange = (userId: Key, checked: boolean) => {
    setSelectedUserIds((prev) => {
      const newSelected = new Set(prev);

      if (checked) {
        newSelected.add(userId);
      } else {
        newSelected.delete(userId);
      }

      const allCurrentUsersSelected = paginatedData.every((user) =>
        newSelected.has(user.userId)
      );
      setIsSelectAll(allCurrentUsersSelected);

      return newSelected;
    });
  };

  const handleCloseFloatingMenu = () => {
    setSelectedUserIds(new Set());
    setIsSelectAll(false);
  };

  const onAccept = async () => {
    if (selectedUserIds.size === 1) {
      const userId = Array.from(selectedUserIds)[0];
      const userDetails = paginatedData.find((user) => user.userId === userId);

      if (userDetails?.hasProtectedAccess && role !== 'Super Admin') {
        setActionModalOpen(true);
        return;
      }

      // Pass the subRoleCategoryId from userDetails
      await handleAcceptUser(userId, userDetails?.subRoleCategoryId as string);
      setAcceptModalOpen(false);
      handleCloseFloatingMenu();
    } else if (selectedUserIds.size > 1) {
      for (const userId of Array.from(selectedUserIds)) {
        const userDetails = paginatedData.find(
          (user) => user.userId === userId
        );

        if (userDetails?.hasProtectedAccess && role !== 'Super Admin') {
          setActionModalOpen(true);
          return;
        }

        // Pass the subRoleCategoryId from userDetails

        await handleAcceptUser(
          userId,
          userDetails?.subRoleCategoryId as string
        );
      }
      toast.success('People approved successfully.');
      setAcceptModalOpen(false);
      handleCloseFloatingMenu();
    }
  };

  const onReject = async () => {
    if (selectedUserIds.size === 1) {
      const userId = Array.from(selectedUserIds)[0];
      const userDetails = paginatedData.find((user) => user.userId === userId);

      if (userDetails?.hasProtectedAccess && role !== 'Super Admin') {
        setActionModalOpen(true);
        return;
      }

      await handleRejectUser(userId, userDetails?.subRoleCategoryId as string);
      setRejActionModalOpen(false);
      setRejectModalOpen(false);
      handleCloseFloatingMenu();
    } else if (selectedUserIds.size > 1) {
      for (const userId of Array.from(selectedUserIds)) {
        const userDetails = paginatedData.find(
          (user) => user.userId === userId
        );

        if (userDetails?.hasProtectedAccess && role !== 'Super Admin') {
          setActionModalOpen(true);
          return;
        }

        await handleRejectUser(
          userId,
          userDetails?.subRoleCategoryId as string
        );
      }
      toast.success('People rejected successfully.');
      setRejActionModalOpen(false);
      setRejectModalOpen(false);
      handleCloseFloatingMenu();
    }
  };

  const handleAcceptUser = async (userId: Key, subRoleCategoryId: string) => {
    try {
      await updateUserStatus({
        userId: +userId,
        status: 'approved',
        rejectedReason: '',
        role: 'User',
        subRoleCategoryId: +subRoleCategoryId,
        tournamentId: tournamentId
      });
      toast.success('Individual approved successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    }
  };

  const handleRejectUser = async (userId: Key, subRoleCategoryId: string) => {
    await updateUserStatus({
      userId: +userId,
      status: 'rejected',
      rejectedReason: selectedReason,
      subRoleCategoryId: +subRoleCategoryId,
      tournamentId: tournamentId
    });
    toast.success('Individual rejected successfully.');
  };
  const [isRejectModalOpen, setRejectModalOpen] = useState(false);
  const [isAcceptModalOpen, setAcceptModalOpen] = useState(false);
  const [isActionModalOpen, setActionModalOpen] = useState(false);
  const [isRejActionModalOpen, setRejActionModalOpen] = useState(false);

  const confirmReject = () => {
    setRejectModalOpen(true);
  };

  const confirmAccept = () => {
    setAcceptModalOpen(true);
  };

  const handleReasonChange = (reason: string) => {
    setSelectedReason(reason);
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const clickedOutside = !Object.values(dropdownRefs.current).some(
        (ref) => ref?.contains(event.target as Node)
      );

      if (clickedOutside) {
        setDropdownStates({});
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' | null = 'asc';

    if (sortConfig.key === key) {
      if (sortConfig.direction === 'asc') direction = 'desc';
      else if (sortConfig.direction === 'desc') direction = null;
    }

    setSortConfig({ key: direction === null ? null : key, direction });
  };

  const sortedData = useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) return paginatedData;

    return [...paginatedData].sort((a, b) => {
      if (sortConfig.key === 'registrationId') {
        const aValue = a.regNumber || '';
        const bValue = b.regNumber || '';

        if (sortConfig.direction === 'asc') {
          return aValue.localeCompare(bValue);
        }
        return bValue.localeCompare(aValue);
      }

      const aValue = a[sortConfig.key as keyof typeof a];
      const bValue = b[sortConfig.key as keyof typeof b];

      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [paginatedData, sortConfig]);

  return (
    <div className="flex h-[92vh] flex-col rounded-xl bg-charcoal p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            className="rounded-full text-gray-600"
          >
            <ChevronFirst />
          </button>
          <button
            onClick={handlePrevPage}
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
              (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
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
              (pageNumber === currentPage + 2 && pageNumber < totalPages - 1)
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
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="rounded-full text-gray-600"
          >
            <ChevronRight />
          </button>
          <button
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
            className="rounded-full text-gray-600"
          >
            <ChevronLast />
          </button>
        </div>
        {/* Page Info */}
        <div className="flex gap-4">
          <div className="flex h-8 items-center gap-2">
            <Image src={RedUser} alt="Users" className="h-4 w-4" />
            <span className="text-black">{paginatedData.length}</span>
          </div>
          <p className="flex h-8 items-center text-black">
            page {currentPage} of {totalPages}
          </p>
          {/* Page size selector */}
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

      <div className="relative flex-1 overflow-auto">
        <div className="w-full">
          <Table showMinHeight className="min-w-[800px]">
            <thead className="sticky top-0 z-20 bg-charcoal">
              <tr>
                <th className="w-[50px] p-3">
                  <Checkbox
                    checked={isSelectAll}
                    onCheckedChange={handleSelectAllChange}
                    aria-label="Select All Users"
                    className={`h-[24px] w-[24px] rounded   border border-gray-300  text-start ${
                      isSelectAll ? '!bg-gold' : 'bg-none'
                    }`}
                  />
                </th>
                <th
                  onClick={() => handleSort('registrationId')}
                  className={`cursor-pointer p-3 text-left font-normal ${
                    sortConfig.key === 'registrationId'
                      ? 'text-maroon'
                      : 'text-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    Registration ID & Name
                    <Image
                      src={
                        sortConfig.key === 'registrationId' &&
                        sortConfig.direction
                          ? Filter_Red
                          : Filter
                      }
                      alt="Filter"
                      width={20}
                      height={20}
                      className={`${
                        sortConfig.key === 'registrationId' &&
                        !sortConfig.direction
                          ? 'opacity-50'
                          : 'opacity-100'
                      }`}
                    />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('roleCategory')}
                  className={`cursor-pointer p-3 text-left font-normal ${
                    sortConfig.key === 'roleCategory'
                      ? 'text-maroon'
                      : 'text-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    Role Category
                    <Image
                      src={
                        sortConfig.key === 'roleCategory' &&
                        sortConfig.direction
                          ? Filter_Red
                          : Filter
                      }
                      alt="Filter"
                      width={20}
                      height={20}
                      className={`${
                        sortConfig.key === 'roleCategory' &&
                        !sortConfig.direction
                          ? 'opacity-50'
                          : 'opacity-100'
                      }`}
                    />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('subRoleCategory')}
                  className={`cursor-pointer p-3 text-left font-normal ${
                    sortConfig.key === 'subRoleCategory'
                      ? 'text-maroon'
                      : 'text-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    Sub Role Category
                    <Image
                      src={
                        sortConfig.key === 'subRoleCategory' &&
                        sortConfig.direction
                          ? Filter_Red
                          : Filter
                      }
                      alt="Filter"
                      width={20}
                      height={20}
                      className={`${
                        sortConfig.key === 'subRoleCategory' &&
                        !sortConfig.direction
                          ? 'opacity-50'
                          : 'opacity-100'
                      }`}
                    />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('status')}
                  className={`cursor-pointer p-3 text-left font-normal ${
                    sortConfig.key === 'status'
                      ? 'text-maroon'
                      : 'text-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    Status
                    <Image
                      src={
                        sortConfig.key === 'status' && sortConfig.direction
                          ? Filter_Red
                          : Filter
                      }
                      alt="Filter"
                      width={20}
                      height={20}
                      className={`${
                        sortConfig.key === 'status' && !sortConfig.direction
                          ? 'opacity-50'
                          : 'opacity-100'
                      }`}
                    />
                  </div>
                </th>
                <th className="w-[50px] p-3" />
              </tr>
            </thead>
            <tbody className="overflow-hidden">
              {!sortedData?.length ? (
                <tr className="border-t border-gray-300">
                  <td colSpan={6} className="p-3 text-center text-gray-400">
                    No available people.
                  </td>
                </tr>
              ) : (
                sortedData.map((user, index) => (
                  <tr
                    key={String(user.userId)}
                    className={`border-t border-gray-300 hover:bg-gray-100 ${
                      selectedUser?.userId === user.userId ? 'bg-gray-100' : ''
                    } ${index > 8 ? '' : 'border-b'}`}
                  >
                    {Array.from({ length: 7 }, (_, tdIndex) => (
                      <td
                        key={tdIndex}
                        onClick={
                          tdIndex <= 3 ? () => onRowClick(user) : undefined
                        }
                        className={`p-3 ${
                          tdIndex <= 3 ? 'cursor-pointer ' : ''
                        } text-gray-800`}
                      >
                        {tdIndex === 0 && (
                          <div onClick={(e) => e.stopPropagation()}>
                            <Checkbox
                              className={`h-[24px] w-[24px] rounded border border-gray-300 ${
                                selectedUserIds.has(user.userId)
                                  ? '!bg-gold'
                                  : 'bg-none'
                              }`}
                              checked={selectedUserIds.has(user.userId)}
                              onCheckedChange={(checked) =>
                                handleIndividualCheckboxChange(
                                  user.userId,
                                  checked as boolean
                                )
                              }
                              aria-label={`Select Individual ${user.firstName} ${user.lastName}`}
                            />
                          </div>
                        )}
                        {tdIndex === 1 && (
                          <div
                            className="group relative"
                            onClick={(e) => {
                              if (role !== 'Super Admin') {
                                e.stopPropagation();
                                setIsProtected(true);
                              }
                            }}
                          >
                            <div className="text-[#ADB5BD]">
                              {user.regNumber}
                            </div>
                            <div className="flex gap-2">
                              {user.firstName} {user.lastName}
                              {user.hasProtectedAccess ? (
                                <div className="group relative">
                                  <Image
                                    src="/shield.svg"
                                    alt="protected"
                                    width={20}
                                    height={20}
                                  />
                                  <div className="absolute left-1/2 z-40 hidden w-64 -translate-x-1/2 whitespace-normal rounded-lg border bg-gray-100 p-2 text-center shadow-lg group-hover:block">
                                    people with icons are assigned to a
                                    protected access zone
                                  </div>
                                </div>
                              ) : (
                                ''
                              )}
                            </div>
                          </div>
                        )}
                        {tdIndex === 2 && (user.roleCategoryName || 'N/A')}
                        {tdIndex === 3 && (user.subRoleName || 'N/A')}
                        {tdIndex === 4 && (
                          <Badge
                            className={`flex min-w-[100px] items-center justify-center border ${
                              user.status === 'pending'
                                ? 'golden-style'
                                : 'red-style'
                            }`}
                          >
                            {user.status === 'approved'
                              ? 'Rejected'
                              : user.status === 'pending'
                              ? 'Pending'
                              : 'Rejected'}
                          </Badge>
                        )}
                      </td>
                    ))}
                    {hasPermission(permissions, ['Create Users']) && (
                      <td className="relative p-3 text-right">
                        <div
                          ref={(ref) => (dropdownRefs.current[index] = ref)}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ThreeDotsButton
                            onClick={() => toggleDropdown(index)}
                          />
                          {dropdownStates[index] && (
                            <div className="absolute right-0 z-10 mt-2 w-56 rounded-lg border border-gray-300 bg-white shadow-md">
                              <ul className="flex flex-col">
                                <li className="hover:bg-gray-100">
                                  <button
                                    onClick={() => {
                                      onRowClick(user);
                                      closeAllDropdowns();
                                    }}
                                    className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                  >
                                    <User2 className="h-4 w-4" />
                                    <span>View Individual Details</span>
                                  </button>
                                </li>
                                <li className="hover:bg-gray-100">
                                  <button
                                    onClick={() => onEditClick(user)}
                                    className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                  >
                                    <Image src={Edit} alt="Edit" />
                                    <span>Edit</span>
                                  </button>
                                </li>
                              </ul>
                            </div>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>
      </div>
      <div className="mt-4">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="rounded-full text-gray-600"
            >
              <ChevronFirst />
            </button>
            <button
              onClick={handlePrevPage}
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
                (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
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
                (pageNumber === currentPage + 2 && pageNumber < totalPages - 1)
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
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="rounded-full text-gray-600"
            >
              <ChevronRight />
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="rounded-full text-gray-600"
            >
              <ChevronLast />
            </button>
          </div>
          {/* Page Info */}
          <div className="flex gap-4">
            <div className="flex h-8 items-center gap-2">
              <Image src={RedUser} alt="Users" className="h-4 w-4" />
              <span className="text-black">{paginatedData.length}</span>
            </div>
            <p className="flex h-8 items-center text-black">
              page {currentPage} of {totalPages}
            </p>
            {/* Page size selector */}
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

      {isFloatingMenuVisible && (
        <FloatingMenuUserRequest
          userRequest={true}
          onClose={handleCloseFloatingMenu}
          onAccept={confirmAccept}
          onReject={confirmReject}
          onSelectAll={() => handleSelectAllChange(true)}
          onUnselectAll={handleUnselectAll}
          isAllSelected={isSelectAll}
        />
      )}
      <PrintBadgeModal
        isModalOpen={isPrintBadgeModalOpen}
        onClose={() => setIsPrintBadgeModalOpen(false)}
        userId={String(Array.from(selectedUserIds)[0])}
      />
      <RequestUser
        title="Reject Individual from the Tournament?"
        desc="Are you sure you want to reject this individual from the tournament? This action will prevent them from participating in the competition."
        btnName="Reject Individual"
        isModalOpen={isRejectModalOpen}
        closeModal={() => {
          setRejectModalOpen(false);
          setRejActionModalOpen(false);
        }}
        onConfirm={() => {
          confirmReject();
          setRejActionModalOpen(true);
        }}
      />

      <RequestUser
        title="Accept Individual into the Tournament?"
        desc="Are you sure you want to accept this individual into the tournament? By accepting, they will be included in the competition and can begin participating."
        btnName="Accept Individual"
        isModalOpen={isAcceptModalOpen}
        closeModal={() => {
          setAcceptModalOpen(false);
          setActionModalOpen(false);
        }}
        onConfirm={() => {
          onAccept();
        }}
        isPending={isPending}
      />
      <RequestUser
        reason={true}
        title="Reason for Rejection"
        desc="You are about to Reject a Individual. Please select one of the options below to provide a reason to why their registration was rejected."
        btnName="Reject Individual"
        isModalOpen={isRejActionModalOpen}
        closeModal={() => {
          setRejectModalOpen(false);
          setRejActionModalOpen(false);
        }}
        onConfirm={() => {
          onReject();
        }}
        isPending={isPending}
        onReasonChange={handleReasonChange}
      />

      <RequestUser
        denied={true}
        title="Action Denied"
        desc="You are not authorized to approve requests involving a Protected Access Zone. Please contact a Super Admin for assistance."
        btnName=""
        isModalOpen={isActionModalOpen}
        closeModal={() => {
          setActionModalOpen(false);
          setRejActionModalOpen(false);
          setRejectModalOpen(false);
          setAcceptModalOpen(false);
        }}
        onConfirm={onAccept}
      />
      <ProtectedModal
        isModalOpen={protect}
        closeModal={() => setIsProtected(false)}
      />
    </div>
  );
};

export default UserRequestTable;
