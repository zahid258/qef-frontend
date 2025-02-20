/* eslint-disable max-lines */
'use client';
import { Key } from 'readline';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  Printer
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { TooltipProvider } from '@radix-ui/react-tooltip';
import { CustomUser } from '@/auth.config';
import FloatingMenuUser from '@/components/floating-menu-user';
import CommentsModal from '@/components/modal/comments-modal';
import DisableUserModal from '@/components/modal/disable-user-model';
import EnableUserModal from '@/components/modal/enable-user-modal';
import PrintBadgeModal from '@/components/modal/print-badge-modal';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Table, TableHeaders } from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTournament } from '@/context/TournamentContext';
import { BadgeTemplate } from '@/interface/badges/getBadgeTemplates';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import Filter from '@/public/filter.svg';
import Filter_Red from '@/public/Filter_Red.svg';
import Message from '@/public/message.svg';
import NotPrinted from '@/public/notPrint.svg';
import RedUser from '@/public/red_user.svg';
import { useGetAllBadgeTemplates } from '@/react-query/hooks/badges/useGetBadgeTemplates';
import { useEnableDisableUsers } from '@/react-query/hooks/users/useEnableDisableUser';
import { useGetAllUsers } from '@/react-query/hooks/users/useGetAllUsers';
import { useUnassignUsers } from '@/react-query/hooks/users/useUnassignUsers';
import { hasPermission } from '@/utils/hasPermission';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from '@/components/ui/tooltip';
import FloatingMenuUserRequest from '@/components/floating-menu-user-request';
import RequestUser from '@/components/modal/request-accept';
import ProtectedModal from '@/components/modal/protected-modal';
import { useUpdateCollectedStatus } from '@/react-query/hooks/users/useUpdateCollectedStatus';
import UsersTableDropdown from './UsersTableDropdown';

interface Filters {
  roleCategory: string;
  roleCategoryId?: string | number;
  subRoleCategory: string;
  subRoleCategoryId?: string | number;
  badgeStatus: string;
}

interface UserTableProps {
  searchText: string;
  onRowClick: (user: IUser | null) => void;
  onEditUser: (user: IUser | null) => void;
  selectedUser: IUser | null;
  editingUser: IUser | null;
  newUserModalOpen: boolean;
  filters: Filters;
  setBadgeOpen: any;
  setBadge: any;
  activeTabProp?: string;
  onTabChange?: (tab: string) => void;
  onUpdate?: (updatedUser: IUser) => void;
}

const UserTable: React.FC<UserTableProps> = ({
  searchText,
  onRowClick,
  onEditUser,
  setBadgeOpen,
  setBadge,
  filters,
  activeTabProp,
  onTabChange,
  onUpdate
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [isPrintBadgeModalOpen, setIsPrintBadgeModalOpen] = useState(false);
  const [debouncedSearchText, setDebouncedSearchText] = useState(searchText);
  // eslint-disable-next-line
  const [isSelectAll, setIsSelectAll] = useState<boolean>(false);
  const [isFloatingMenuVisible, setIsFloatingMenuVisible] = useState(false);
  const [selectedUserIds, setSelectedUserIds] = useState<Set<Key>>(new Set());
  const [printed, setPrinted] = useState<boolean | undefined>(undefined);
  const [statusFilter, setStatusFilter] = useState<string | undefined>(
    'approved'
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEnableModalOpen, setIsEnableModalOpen] = useState(false);
  const [userId, setUserId] = useState<number>();
  const [subRoleCategoryId, setSubRoleCategoryId] = useState<number>();
  const [activeTab, setActiveTab] = useState(activeTabProp || 'All Users');
  const tabs = ['All Users', 'Active', 'Disabled', 'Pending', 'Rejected'];
  const [filterRole, setFilterRole] = useState(filters.roleCategoryId);
  const [filterSubRole, setFilterSubRole] = useState(filters.subRoleCategoryId);
  const [selectedTemplate, setSelectedTemplate] = useState<
    BadgeTemplate | undefined
  >();
  const [pageSize, setPageSize] = useState(50);
  const [isCommentsModalOpen, setIsCommentsModalOpen] = useState(false);
  const [selectedUserComment, setSelectedUserComment] = useState('');
  const [activeMode, setActiveMode] = useState<
    'add' | 'edit' | 'delete' | 'view'
  >('view');

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const permissions = user?.permissions;
  const role = user?.role;

  const { tournamentId } = useTournament();

  const router = useRouter();

  useEffect(() => {
    setSelectedUserIds(new Set());
  }, [activeTab]);

  useEffect(() => {
    if (filters.badgeStatus === 'Printed') {
      setPrinted(true);
    } else if (filters.badgeStatus === 'Not Printed') {
      setPrinted(false);
    } else {
      setPrinted(undefined);
    }
  }, [filters]);

  useEffect(() => {
    setFilterRole(filters.roleCategoryId);
    setFilterSubRole(filters.subRoleCategoryId);
  }, [filters]);

  const { mutateAsync: unassignUsers, isPending: unassignPending } =
    useUnassignUsers({ token });

  const { mutateAsync: updateUserStatus, isPending } = useEnableDisableUsers({
    token
  });

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

  const { data: templates } = useGetAllBadgeTemplates(tournamentId, token);

  useEffect(() => {
    setIsFloatingMenuVisible(selectedUserIds.size > 0);
  }, [selectedUserIds]);

  useEffect(() => {
    if (activeTab === 'Active') {
      setCurrentPage(1);
      setStatusFilter('approved');
    } else if (activeTab === 'Disabled') {
      setCurrentPage(1);
      setStatusFilter('disabled');
    } else if (activeTab === 'Pending') {
      setCurrentPage(1);
      setStatusFilter('pending');
    } else if (activeTab === 'Rejected') {
      setCurrentPage(1);
      setStatusFilter('rejected');
    } else if (activeTab === 'All Users') {
      setCurrentPage(1);
      setStatusFilter('');
    }
    onTabChange?.(activeTab);
  }, [activeTab, onTabChange]);

  // Fetch users using the custom hook
  const { data } = useGetAllUsers(
    user?.role == 'Admin'
      ? {
          token,
          page: currentPage,
          limit: pageSize,
          search: debouncedSearchText,
          tournamentId: tournamentId,
          roleCategoryId: String(filterRole),
          subRoleCategoryId: String(filterSubRole),
          printed,
          status: statusFilter || undefined,
          adminId: user?.user_id
        }
      : {
          token,
          page: currentPage,
          limit: pageSize,
          search: debouncedSearchText,
          tournamentId: tournamentId,
          roleCategoryId: String(filterRole),
          subRoleCategoryId: String(filterSubRole),
          printed,
          status: statusFilter || undefined
        }
  );

  // Handle pagination
  const totalUser = data?.totalItems || 0;
  const totalPages = data?.totalPages || 1;
  const paginatedData = data?.data || [];

  const [sortConfig, setSortConfig] = useState<{
    key: string | null;
    direction: 'asc' | 'desc' | null;
  }>({
    key: null,
    direction: null
  });

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' | null = 'asc';

    if (sortConfig.key === key) {
      if (sortConfig.direction === 'asc') direction = 'desc';
      else if (sortConfig.direction === 'desc') direction = null;
    }

    setSortConfig({ key: direction === null ? null : key, direction });
  };

  const sortedData = useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction || !paginatedData)
      return paginatedData;

    return [...paginatedData].sort((a, b) => {
      if (sortConfig.key === 'name') {
        const aValue = `${a.firstName} ${a.lastName}`;
        const bValue = `${b.firstName} ${b.lastName}`;
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (sortConfig.key === 'roleCategory') {
        const aValue = a.roleCategoryName || '';
        const bValue = b.roleCategoryName || '';
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (sortConfig.key === 'subRoleCategory') {
        const aValue = a.subRoleName || '';
        const bValue = b.subRoleName || '';
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      return 0;
    });
  }, [paginatedData, sortConfig]);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handleConfirmDisableUser = async () => {
    if (!userId) return;

    try {
      await updateUserStatus({
        userIds: [userId],
        status: 'disabled',
        tournamentId
      });

      toast.success('Users disabled successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      setIsModalOpen(false);
    }
  };

  const handleConfirmEnableUser = async () => {
    if (!userId) return;

    try {
      await updateUserStatus({
        userIds: [userId],
        status: 'enabled',
        role: 'User',
        tournamentId
      });

      toast.success('Users enabled successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      setIsEnableModalOpen(false);
    }
  };

  const handlePrintBadges = () => {
    const userIds = Array.from(selectedUserIds);

    sessionStorage.setItem('selectedUserIds', JSON.stringify(userIds));

    if (selectedUserIds.size > 1) {
      router.push('/dashboard/print-multiple');
    } else if (selectedUserIds.size === 1) {
      setIsPrintBadgeModalOpen(true);
    }
  };

  const handleDeleteUsers = async () => {
    const userIds = Array.from(selectedUserIds).map((id) => Number(id));

    try {
      await unassignUsers({
        tournamentId: Number(tournamentId),
        userIds: userIds
      });
      toast.success('Users deleted successfully');
      setIsFloatingMenuVisible(false);
    } catch (error: any) {
      toast.error(error?.message || 'Failed to delete users');
    }
  };

  const handleSelectAllChange = (checked: boolean) => {
    if (!handleCheckBadge()) {
      return;
    }

    setIsSelectAll(checked);

    setSelectedUserIds((prevSelected) => {
      const newSelected = new Set(prevSelected);

      if (checked) {
        // ✅ Add only current page users
        paginatedData.forEach((user) => newSelected.add(user.userId));
      } else {
        // ✅ Remove only current page users
        paginatedData.forEach((user) => newSelected.delete(user.userId));
      }
      return newSelected;
    });
  };

  const handleUnselectAll = () => {
    setSelectedUserIds((prevSelected) => {
      const newSelected = new Set(prevSelected);
      paginatedData.forEach((user) => newSelected.delete(user.userId)); // ✅ Only remove current page users
      return newSelected;
    });

    setIsSelectAll(false); // ✅ Unchecking "Select All" for current page
  };

  const handleIndividualCheckboxChange = (userId: Key, checked: boolean) => {
    if (!handleCheckBadge()) {
      return;
    }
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

  const handleCheckBadge = (): boolean => {
    if (
      templates?.templates &&
      Array.isArray(templates.templates) &&
      templates.templates.length > 0
    ) {
      const newTemplate = templates.templates[0];
      setSelectedTemplate(newTemplate);

      // Check if the template is inactive
      if (newTemplate.fields.status !== 'active' && activeTab === 'Active') {
        toast.error('Badges are inactive. Please select active badges.');
        return false;
      }

      if (!newTemplate.fields.logo && activeTab === 'Active') {
        toast.error('No badges found. Please create a new badge.');
        return false;
      }

      return true;
    }

    if (!selectedTemplate?.fields.logo && activeTab === 'Active') {
      toast.error('No badges found. Please create a new badge!');
      return false;
    }

    return true;
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [users, setUsers] = useState<IUser[]>(data?.data || []);

  const { mutateAsync: updateStatus } = useUpdateCollectedStatus({ token });

  const handleCollectionStatusChange = async (user: IUser) => {
    try {
      await updateStatus({
        userId: Number(user.userId),
        subRoleCategoryId: +user.subRoleCategoryId,
        collectedStatus: !user.collected
      });
      toast.success('Collection status updated successfully');

      if (onUpdate) {
        onUpdate({
          ...user,
          collected: !user.collected
        });
      }
    } catch (error: any) {
      toast.error(error?.message);
    }
  };

  const openVerifyIdentityModal = (userId: string) => {
    setSelectedUserId(userId);
    setIsVerifyModalOpen(true);
  };

  const handleDeleteUser = async () => {
    try {
      await unassignUsers({
        tournamentId: Number(tournamentId),
        userIds: [+selectedUserId]
      });
      toast.success('Individual deleted successfully');
    } catch (error: any) {
      toast.error(error?.message);
    }
  };

  const [isRejectModalOpen, setRejectModalOpen] = useState(false);
  const [isAcceptModalOpen, setAcceptModalOpen] = useState(false);
  const [isActionModalOpen, setActionModalOpen] = useState(false);
  const [isRejActionModalOpen, setRejActionModalOpen] = useState(false);
  const [selectedReason, setSelectedReason] = useState('');
  const [protect, setIsProtected] = useState(false);

  const confirmAccept = () => {
    setAcceptModalOpen(true);
  };

  const confirmReject = () => {
    setRejectModalOpen(true);
  };

  const handleReasonChange = (reason: string) => {
    setSelectedReason(reason);
  };

  const onAccept = async () => {
    const userIds = Array.from(selectedUserIds).map((id) => Number(id)); // Convert to number[]
    const usersDetails = userIds.map((userId) =>
      paginatedData.find((user) => user.userId === userId)
    );

    // Check if any user has protected access
    if (
      usersDetails.some(
        (userDetails) =>
          userDetails?.hasProtectedAccess && role !== 'Super Admin'
      )
    ) {
      setActionModalOpen(true);
      return;
    }

    await handleAcceptUser(userIds);

    toast.success('Users approved successfully.');
    setAcceptModalOpen(false);
    handleCloseFloatingMenu();
  };

  const onEnable = async () => {
    const userIds = Array.from(selectedUserIds).map((id) => Number(id)); // Convert to number[]
    const usersDetails = userIds.map((userId) =>
      paginatedData.find((user) => user.userId === userId)
    );

    // Check if any user has protected access
    if (
      usersDetails.some(
        (userDetails) =>
          userDetails?.hasProtectedAccess && role !== 'Super Admin'
      )
    ) {
      setActionModalOpen(true);
      return;
    }

    await handleEnabledUser(userIds);

    toast.success('Users approved successfully.');
    setAcceptModalOpen(false);
    handleCloseFloatingMenu();
  };

  // Updated handleAcceptUser
  const handleAcceptUser = async (userIds: number[]) => {
    try {
      await updateUserStatus({
        userIds,
        status: 'approved',
        rejectedReason: '',
        role: 'User',
        tournamentId: tournamentId
      });
      toast.success('Individuals approved successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    }
  };

  const handleEnabledUser = async (userIds: number[]) => {
    try {
      await updateUserStatus({
        userIds,
        status: 'enabled',
        rejectedReason: '',
        role: 'User',
        tournamentId: tournamentId
      });
      toast.success('Individuals approved successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    }
  };

  const onReject = async () => {
    const userIds = Array.from(selectedUserIds).map((id) => Number(id));
    const usersDetails = userIds.map((userId) =>
      paginatedData.find((user) => user.userId === userId)
    );

    // Check if any user has protected access
    if (
      usersDetails.some(
        (userDetails) =>
          userDetails?.hasProtectedAccess && role !== 'Super Admin'
      )
    ) {
      setActionModalOpen(true);
      return;
    }

    await handleRejectUser(userIds);

    toast.success('Users rejected successfully.');
    setRejActionModalOpen(false);
    setRejectModalOpen(false);
    handleCloseFloatingMenu();
  };

  const handleRejectUser = async (userIds: number[]) => {
    await updateUserStatus({
      userIds,
      status: 'rejected',
      rejectedReason: selectedReason,
      tournamentId: tournamentId
    });
  };

  const isCurrentPageFullySelected =
    paginatedData.length > 0 &&
    paginatedData.every((user) => selectedUserIds.has(user.userId));

  const togglePrintStatusTrue = () => {
    setPrinted((prevPrinted) => {
      if (prevPrinted === undefined || prevPrinted === false) {
        return true;
      }
      return undefined;
    });
  };

  const togglePrintStatusFalse = () => {
    setPrinted((prevPrinted) => {
      if (prevPrinted === undefined || prevPrinted === true) {
        return false;
      }
      return undefined;
    });
  };

  return (
    <div className="min-h-[92vh] rounded-xl bg-charcoal p-5">
      {/* Pagination row */}
      <div className="mb-4 flex items-center justify-between">
        {/* Left side of pagination */}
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

          {/* Example pagination with ellipses */}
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

        {/* Right side of pagination */}
        <div className="flex gap-4">
          <div className="flex h-8 items-center gap-2">
            <Image src={RedUser} alt="Users" className="h-4 w-4" />
            <span className="text-black">
              {paginatedData.length} out of {totalUser}
            </span>
          </div>
          <p className="flex h-8 items-center text-black">
            Page {currentPage} of {totalPages}
          </p>

          {/* Page-size Selector */}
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

      <div className="mb-4">
        <Tabs defaultValue={activeTab}>
          <TabsList className="flex !h-auto w-full flex-row items-center justify-start !bg-transparent">
            <div className="space-x-2">
              {tabs.map((tab, index) => (
                <TabsTrigger
                  key={index}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-xl !bg-transparent px-4 py-2 !text-black shadow-xl transition-all ${
                    activeTab === tab ? '!bg-maroon !text-white' : ''
                  }`}
                  value={tab}
                >
                  {tab}
                </TabsTrigger>
              ))}
            </div>
          </TabsList>
        </Tabs>
      </div>

      <div className="relative h-[calc(92vh-120px)] overflow-x-auto">
        <Table showMinHeight minWidth="60rem">
          <TableHeaders
            headers={[
              {
                title: (
                  <div onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={isCurrentPageFullySelected} // ✅ Updates based on the current page
                      onCheckedChange={(checked) =>
                        handleSelectAllChange(checked as boolean)
                      }
                      aria-label="Select All Users"
                      className={`h-[24px] w-[24px] rounded border border-gray-300 ${
                        isCurrentPageFullySelected ? '!bg-gold' : 'bg-none'
                      }`}
                    />
                  </div>
                ),
                className: 'text-left'
              },
              {
                title: (
                  <div
                    onClick={() => handleSort('name')}
                    className={`flex cursor-pointer items-center gap-2 ${
                      sortConfig.key === 'name'
                        ? 'text-maroon'
                        : 'text-gray-600'
                    }`}
                  >
                    Registration ID & Name
                    <Image
                      src={
                        sortConfig.key === 'name' && sortConfig.direction
                          ? Filter_Red
                          : Filter
                      }
                      alt="Filter"
                      width={20}
                      height={20}
                      className={
                        sortConfig.key === 'name' && !sortConfig.direction
                          ? 'opacity-50'
                          : 'opacity-100'
                      }
                    />
                  </div>
                ),
                className: 'text-left'
              },
              {
                title: (
                  <div
                    onClick={() => handleSort('roleCategory')}
                    className={`flex cursor-pointer items-center gap-2 ${
                      sortConfig.key === 'roleCategory'
                        ? 'text-maroon'
                        : 'text-gray-600'
                    }`}
                  >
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
                      className={
                        sortConfig.key === 'roleCategory' &&
                        !sortConfig.direction
                          ? 'opacity-50'
                          : 'opacity-100'
                      }
                    />
                  </div>
                ),
                className: 'text-left'
              },
              {
                title: (
                  <div
                    onClick={() => handleSort('subRoleCategory')}
                    className={`flex cursor-pointer items-center gap-2 ${
                      sortConfig.key === 'subRoleCategory'
                        ? 'text-maroon'
                        : 'text-gray-600'
                    }`}
                  >
                    Sub-Role Category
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
                      className={
                        sortConfig.key === 'subRoleCategory' &&
                        !sortConfig.direction
                          ? 'opacity-50'
                          : 'opacity-100'
                      }
                    />
                  </div>
                ),
                className: 'text-left'
              },
              { title: 'Status', className: 'text-center' },
              { title: 'Print Status', className: 'text-center' },
              { title: 'Print Count', className: 'text-center' },
              { title: 'Collected', className: 'text-center' },
              { title: '', className: 'text-center' },
              { title: '', className: 'text-right' }
            ]}
          />
          <tbody className="overflow-hidden">
            {sortedData.length === 0 ? (
              <tr className="border-t">
                <td colSpan={8} className="p-3  text-center text-gray-400">
                  No available people.
                </td>
              </tr>
            ) : (
              sortedData.map((user, index) => (
                <tr
                  key={String(user.userId)}
                  className={`border-t border-gray-300 hover:bg-gray-100 ${
                    index > 8 ? '' : 'border-b'
                  }`}
                >
                  {Array.from({ length: 7 }, (_, tdIndex) => (
                    <td
                      key={tdIndex}
                      className={`p-3 ${
                        tdIndex >= 1 ? 'cursor-pointer' : ''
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
                            aria-label={`Select user ${user.firstName} ${user.lastName}`}
                          />
                        </div>
                      )}
                      {tdIndex === 1 && (
                        <div
                          className="flex flex-col gap-1"
                          onClick={() => {
                            setBadge(user);
                            setBadgeOpen(true);
                          }}
                        >
                          <div className="text-[#ADB5BD]">{user.regNumber}</div>
                          <div className="flex items-center justify-between gap-2">
                            <div className="max-w-[150px] truncate">
                              {user.firstName} {user.lastName}
                            </div>
                            {user.comment && (
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedUserComment(user.comment);
                                        setUserId(+user.userId);
                                        setSubRoleCategoryId(
                                          +user.subRoleCategoryId
                                        );
                                        setActiveMode('view');
                                        setIsCommentsModalOpen(true);
                                      }}
                                      className="flex-shrink-0 text-gray-500 hover:text-maroon"
                                    >
                                      <Image
                                        src={Message}
                                        alt="Message"
                                        className="h-5 w-5"
                                      />
                                    </button>
                                  </TooltipTrigger>
                                  <TooltipContent className="max-w-60 bg-gray-600 text-white">
                                    {user.comment}
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            )}
                          </div>
                        </div>
                      )}
                      {tdIndex === 2 && (
                        <div
                          onClick={() => {
                            setFilterRole((prevRole) =>
                              prevRole === user.roleCategoryId
                                ? undefined
                                : user.roleCategoryId
                            );
                            setFilterSubRole(undefined);
                          }}
                        >
                          {user.roleCategoryName || 'N/A'}
                        </div>
                      )}
                      {tdIndex === 3 && (
                        <div
                          onClick={() => {
                            setFilterSubRole((prevSubRole) =>
                              prevSubRole === user.subRoleCategoryId
                                ? undefined
                                : user.subRoleCategoryId
                            );
                            setFilterRole(undefined);
                          }}
                        >
                          {user.subRoleName || 'N/A'}
                        </div>
                      )}
                      {tdIndex === 4 && (
                        <Badge
                          onClick={() => {
                            if (statusFilter === undefined) {
                              setStatusFilter(user.status);
                            } else {
                              setStatusFilter(undefined);
                            }
                          }}
                          className={`flex min-w-[100px] items-center justify-center border ${
                            user.status === 'approved'
                              ? 'border-tealGreen bg-[#4DD4C340] text-tealGreen'
                              : user.status === 'pending'
                              ? 'border-yellow-500 bg-yellow-100 text-yellow-500'
                              : user.status === 'disabled'
                              ? 'border-gray-500 bg-gray-100 text-gray-500'
                              : 'border-red-500 bg-red-100 text-red-500'
                          }`}
                          variant={
                            user.status === 'approved'
                              ? 'secondary'
                              : user.status === 'pending'
                              ? 'outline'
                              : user.status === 'disabled'
                              ? 'outline'
                              : 'outline'
                          }
                        >
                          {user.status === 'approved'
                            ? 'Approved'
                            : user.status === 'pending'
                            ? 'Pending'
                            : user.status === 'disabled'
                            ? 'Disabled'
                            : 'Rejected'}
                        </Badge>
                      )}
                      {tdIndex === 5 && (
                        <div className="flex items-center justify-center">
                          {user.printStatus ? (
                            <Printer
                              onClick={togglePrintStatusTrue}
                              className="text-tealGreen"
                            />
                          ) : (
                            <Image
                              src={NotPrinted}
                              alt="not printed"
                              width={24}
                              height={24}
                              onClick={togglePrintStatusFalse}
                            />
                          )}
                        </div>
                      )}
                      {tdIndex === 6 && (
                        <div className="text-center">{user.printCount}</div>
                      )}
                    </td>
                  ))}
                  <td className="p-3 text-center">
                    <Checkbox
                      checked={user.collected}
                      disabled={
                        (role !== 'Super Admin' && role !== 'Admin') ||
                        user.printCount === 0
                      }
                      className={`h-[24px] w-[24px] rounded border border-gray-300 ${
                        user.collected ? '!bg-gold' : 'bg-none'
                      } ${
                        role === 'Super Admin' || role === 'Admin'
                          ? 'cursor-pointer'
                          : 'cursor-not-allowed opacity-60'
                      }`}
                      aria-label="User collected status indicator"
                      onCheckedChange={() => handleCollectionStatusChange(user)}
                    />
                  </td>
                  <td className="p-3 text-center">
                    <Badge
                      onClick={() => {
                        setBadgeOpen(!setBadge);
                        onRowClick(user);
                      }}
                      className="cursor-pointer bg-transparent text-black hover:bg-transparent"
                    >
                      VIEW
                    </Badge>
                  </td>
                  {hasPermission(permissions, ['Create Users']) && (
                    <td className="relative p-3 text-right">
                      <UsersTableDropdown
                        user={user}
                        collected={user.collected}
                        status={user.status}
                        openVerifyIdentityModal={() =>
                          openVerifyIdentityModal(String(user.userId))
                        }
                        onEditClick={() => onEditUser(user)}
                        handleDisableUser={() => {
                          setIsModalOpen(true);
                          setUserId(+user.userId);
                        }}
                        handleDisableAdmin={() => {
                          setIsEnableModalOpen(true);
                          setUserId(+user.userId);
                        }}
                        onUpdate={(updatedUser) => {
                          setUsers((prevUsers) =>
                            prevUsers.map((u) =>
                              u.userId === updatedUser.userId
                                ? { ...u, ...updatedUser }
                                : u
                            )
                          );
                        }}
                      />
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </Table>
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

      <VerifyIdentityModal
        isModalOpen={isVerifyModalOpen}
        closeModal={() => setIsVerifyModalOpen(false)}
        entityName="Individual"
        onDelete={handleDeleteUser}
      />
      {isFloatingMenuVisible && (
        <>
          {activeTab === 'Pending' || activeTab === 'Rejected' ? (
            <FloatingMenuUserRequest
              userRequest={true}
              onClose={handleCloseFloatingMenu}
              onAccept={confirmAccept}
              onReject={confirmReject}
              onSelectAll={() => handleSelectAllChange(true)}
              onUnselectAll={handleUnselectAll}
              isAllSelected={isCurrentPageFullySelected}
            />
          ) : (
            <FloatingMenuUser
              onClose={handleCloseFloatingMenu}
              onPrint={handlePrintBadges}
              onDelete={() => {
                setIsVerifyOpen(true);
              }}
              onSelectAll={() => handleSelectAllChange(true)}
              onUnselectAll={handleUnselectAll}
              isAllSelected={isCurrentPageFullySelected}
              activeTab={activeTab}
              onApprove={onEnable}
            />
          )}
        </>
      )}
      <PrintBadgeModal
        isModalOpen={isPrintBadgeModalOpen}
        onClose={() => setIsPrintBadgeModalOpen(false)}
        userId={String(Array.from(selectedUserIds)[0])}
      />
      <DisableUserModal
        isModalOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
        onConfirm={handleConfirmDisableUser}
        isPending={isPending}
      />
      <EnableUserModal
        isModalOpen={isEnableModalOpen}
        closeModal={() => setIsEnableModalOpen(false)}
        onConfirm={handleConfirmEnableUser}
        isPending={isPending}
      />
      <VerifyIdentityModal
        isModalOpen={isVerifyOpen}
        closeModal={() => setIsVerifyOpen(false)}
        entityName="Individuals"
        onDelete={handleDeleteUsers}
        isLoading={unassignPending}
      />
      <CommentsModal
        isOpen={isCommentsModalOpen}
        onClose={() => setIsCommentsModalOpen(false)}
        mode={activeMode}
        initialComment={selectedUserComment}
        userId={userId}
        subRoleCategoryId={subRoleCategoryId}
      />
      {/* model for user acceptance and rejections */}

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

export default UserTable;
