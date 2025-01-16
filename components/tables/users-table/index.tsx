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
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import FloatingMenuUser from '@/components/floating-menu-user';
import DisableUserModal from '@/components/modal/disable-user-model';
import EnableUserModal from '@/components/modal/enable-user-modal';
import PrintBadgeModal from '@/components/modal/print-badge-modal';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableHeaders } from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTournament } from '@/context/TournamentContext';
import { BadgeTemplate } from '@/interface/badges/getBadgeTemplates';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import NotPrinted from '@/public/notPrint.svg';
import { useGetAllBadgeTemplates } from '@/react-query/hooks/badges/useGetBadgeTemplates';
import { useGetAllUsers } from '@/react-query/hooks/users/useGetAllUsers';
import { useUpdateUserProfile } from '@/react-query/hooks/users/useUpdateUserProfile';
import { hasPermission } from '@/utils/hasPermission';
import { useEnableDisableUser } from '@/react-query/hooks/users/useEnableDisableUser';
import { useUnassignUsers } from '@/react-query/hooks/users/useUnassignUsers';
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
  const [isSelectAll, setIsSelectAll] = useState<boolean>(false);
  const [isFloatingMenuVisible, setIsFloatingMenuVisible] = useState(false);
  const [selectedUserIds, setSelectedUserIds] = useState<Set<Key>>(new Set());
  const [printed, setPrinted] = useState<boolean | undefined>(undefined);
  const [statusFilter, setStatusFilter] = useState('approved');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEnableModalOpen, setIsEnableModalOpen] = useState(false);
  const [userId, setUserId] = useState<number>();
  const [subRoleCategoryId, setSubRoleCategoryId] = useState<number>();
  const [activeTab, setActiveTab] = useState(activeTabProp || 'All Users');
  const tabs = ['All Users', 'Active', 'Disabled', 'Pending', 'Rejected'];
  const [selectedTemplate, setSelectedTemplate] = useState<
    BadgeTemplate | undefined
  >();
  const [filterRole, setFilterRole] = useState(filters.roleCategoryId);
  const [filterSubRole, setFilterSubRole] = useState(filters.subRoleCategoryId);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const permissions = user?.permissions;
  const role = user?.role;

  const { tournamentId } = useTournament();

  const router = useRouter();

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

  const { mutateAsync: updateUserStatus, isPending } = useEnableDisableUser({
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
      setStatusFilter('all');
    }
    onTabChange?.(activeTab);
  }, [activeTab, onTabChange]);

  // Fetch users using the custom hook
  const { data } = useGetAllUsers(
    user?.role == 'Admin'
      ? {
          token,
          page: currentPage,
          search: debouncedSearchText,
          tournamentId: tournamentId,
          roleCategoryId: String(filterRole),
          subRoleCategoryId: String(filterSubRole),
          printed,
          status: statusFilter,
          adminId: user?.user_id
        }
      : {
          token,
          page: currentPage,
          search: debouncedSearchText,
          tournamentId: tournamentId,
          roleCategoryId: String(filterRole),
          subRoleCategoryId: String(filterSubRole),
          printed,
          status: statusFilter
        }
  );

  // Handle pagination
  const totalPages = data?.totalPages || 0;
  const paginatedData = data?.data || [];

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handleConfirmDisableUser = async () => {
    if (!userId) {
      return;
    }

    try {
      await updateUserStatus({
        userId: +userId,
        status: 'disabled',
        subRoleCategoryId
      });
      toast.success('Individual disabled successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      setIsModalOpen(false);
    }
  };

  const handleConfirmDisableAdmin = async () => {
    if (!userId) {
      return;
    }

    try {
      await updateUserStatus({
        userId: +userId,
        status: 'approved',
        role: 'User',
        subRoleCategoryId: subRoleCategoryId
      });

      toast.success('Individual Enable successfully.');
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
    setSelectedUserIds(
      new Set(checked ? paginatedData.map((user) => user.userId) : [])
    );
  };

  const handleUnselectAll = () => {
    setSelectedUserIds(new Set());
    setIsSelectAll(false);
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

  const { mutateAsync: updateUserProfile } = useUpdateUserProfile(token);

  const handleCollectionStatusChange = async (user: IUser) => {
    if (role === 'Super Admin' || role === 'Admin') {
      try {
        const accessZoneIds =
          user.accessZones?.map((zone) => zone.zone_id) || [];

        await updateUserProfile({
          userId: String(user.userId),
          token: token,
          email: user.email,
          first_name: user.firstName,
          last_name: user.lastName,
          phone_number: user.phoneNumber,
          designation: user.designation,
          national_id: user.qid,
          passport_number: user.passportNumber,
          arb_first_name: user.arbFirstName,
          arb_last_name: user.arbLastName,
          nationality: user.nationality,
          gender: user.gender,
          affiliation: user.affiliation,
          collected: !user.collected,
          roleCategoryId: user.roleCategoryId,
          subRoleCategoryId: user.subRoleCategoryId,
          perviousSubCategoryId: user.subRoleCategoryId,
          accessZones: accessZoneIds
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
    } else {
      toast.error('User does not have permission to update collection status');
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

  return (
    <div className="min-h-[92vh] rounded-xl bg-charcoal p-5">
      <div className="flex items-center justify-between">
        {/* Pagination Controls */}
        <div className="flex justify-between gap-4">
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
            <div className="rounded-full bg-pink-100 px-4 py-2 text-gray-800">
              {currentPage}
            </div>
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
          {/* Tabs */}
          <Tabs defaultValue={activeTab}>
            <TabsList className="flex !h-auto w-full flex-row !bg-transparent">
              <div className="space-x-2">
                {tabs.map((tab: string, index: number) => (
                  <TabsTrigger
                    key={index}
                    onClick={() => {
                      setActiveTab(tab);
                      handleUnselectAll();
                      setBadgeOpen(false);
                      onRowClick(null);
                      onEditUser(null);
                    }}
                    className={`rounded-xl !bg-transparent bg-none px-4 py-2 !text-black shadow-xl transition-all ${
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

        {/* Page Info */}
        <p className="text-black">
          {currentPage} of {totalPages}
        </p>
      </div>

      <div className="relative h-[calc(92vh-120px)] overflow-x-auto">
        <Table showMinHeight minWidth="60rem">
          <TableHeaders
            headers={[
              {
                title: (
                  <div onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={isSelectAll}
                      onCheckedChange={handleSelectAllChange}
                      aria-label="Select All Users"
                      className={`h-[24px] w-[24px]  rounded border  border-gray-300 ${
                        isSelectAll ? '!bg-gold' : 'bg-none'
                      }`}
                    />
                  </div>
                ),
                className: 'text-left'
              },
              { title: 'Registration ID & Name', className: 'text-left' },
              { title: 'Role Category', className: 'text-left' },
              { title: 'Sub-Role Category', className: 'text-left' },
              { title: 'Status', className: 'text-center' },
              { title: 'Print Status', className: 'text-center' },
              { title: 'Print Count', className: 'text-center' },
              { title: 'Collected', className: 'text-center' },
              { title: '', className: 'text-center' },
              { title: '', className: 'text-right' }
            ]}
          />
          <tbody className="overflow-hidden">
            {paginatedData.length === 0 ? (
              <tr className="border-t">
                <td colSpan={8} className="p-3  text-center text-gray-400">
                  No available people.
                </td>
              </tr>
            ) : (
              paginatedData.map((user, index) => (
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
                          onClick={() => {
                            setBadge(user);
                            setBadgeOpen(true);
                          }}
                        >
                          <div className="text-[#ADB5BD]">{user.regNumber}</div>
                          <div>
                            {user.firstName} {user.lastName}
                          </div>
                        </div>
                      )}
                      {tdIndex === 2 && (
                        <div onClick={() => setFilterRole(user.roleCategoryId)}>
                          {user.roleCategoryName || 'N/A'}
                        </div>
                      )}
                      {tdIndex === 3 && (
                        <div
                          onClick={() =>
                            setFilterSubRole(user.subRoleCategoryId)
                          }
                        >
                          {user.subRoleName || 'N/A'}
                        </div>
                      )}
                      {tdIndex === 4 && (
                        <Badge
                          onClick={() => setStatusFilter(user.status)}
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
                              onClick={() => setPrinted(true)}
                              className="text-tealGreen"
                            />
                          ) : (
                            <Image
                              src={NotPrinted}
                              alt="not printed"
                              width={24}
                              height={24}
                              onClick={() => setPrinted(false)}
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
                          setSubRoleCategoryId(+user.subRoleCategoryId);
                        }}
                        handleDisableAdmin={() => {
                          setIsEnableModalOpen(true);
                          setUserId(+user.userId);
                          setSubRoleCategoryId(+user.subRoleCategoryId);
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

      <VerifyIdentityModal
        isModalOpen={isVerifyModalOpen}
        closeModal={() => setIsVerifyModalOpen(false)}
        entityName="Individual"
        onDelete={handleDeleteUser}
      />
      {isFloatingMenuVisible && (
        <FloatingMenuUser
          onClose={handleCloseFloatingMenu}
          onPrint={handlePrintBadges}
          onDelete={() => {
            setIsVerifyOpen(true);
          }}
          onSelectAll={() => handleSelectAllChange(true)}
          onUnselectAll={handleUnselectAll}
          isAllSelected={isSelectAll}
          activeTab={activeTab}
        />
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
        onConfirm={handleConfirmDisableAdmin}
        isPending={isPending}
      />
      <VerifyIdentityModal
        isModalOpen={isVerifyOpen}
        closeModal={() => setIsVerifyOpen(false)}
        entityName="Individuals"
        onDelete={handleDeleteUsers}
        isLoading={unassignPending}
      />
    </div>
  );
};

export default UserTable;
