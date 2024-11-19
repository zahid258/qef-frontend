'use client';
import { CustomUser } from '@/auth.config';
import FloatingMenuUser from '@/components/floating-menu-user';
import PrintBadgeModal from '@/components/modal/print-badge-modal';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import ThreeDotsButton from '@/components/ui/three-dots-button';
import { useTournament } from '@/context/TournamentContext';
import NotPrinted from '@/public/notPrint.svg';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import Edit from '@/public/edit.svg';
import Disable from '@/public/lock-slash.svg';
import { useDeleteAdminUser } from '@/react-query/hooks/admin/useDeleteAdmin';
import { useEnableDisableAdminUser } from '@/react-query/hooks/adminUser/useEnableDIsableAdmin';
import { useGetAllUsers } from '@/react-query/hooks/users/useGetAllUsers';
import {
  CheckCircle,
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  EyeOff,
  Printer,
  Trash
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Key } from 'readline';

interface Filters {
  roleCategory: string;
  roleCategoryId?: string | number;
  subRoleCategory: string;
  subRoleCategoryId?: string | number;
  badgeStatus: string;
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
const UserTable: React.FC<UserTableProps> = ({
  searchText,
  onRowClick,
  onEditUser,
  selectedUser,
  editingUser,
  newUserModalOpen,
  filters
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [dropdownStates, setDropdownStates] = useState<{
    [key: number]: boolean;
  }>({});
  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [isPrintBadgeModalOpen, setIsPrintBadgeModalOpen] = useState(false);
  const [debouncedSearchText, setDebouncedSearchText] = useState(searchText);
  const [isSelectAll, setIsSelectAll] = useState<boolean>(false);
  const [isFloatingMenuVisible, setIsFloatingMenuVisible] = useState(false);
  const [selectedUserIds, setSelectedUserIds] = useState<Set<Key>>(new Set());
  const [printed, setPrinted] = useState<boolean | undefined>(undefined);

  const isUserDetailsOpen = selectedUser !== null;
  const isEditUserOpen = editingUser !== null;

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { tournamentId } = useTournament();

  const router = useRouter();
  // const usersToDisplays = [
  //   {
  //     userId: "1",
  //     regNumber: "REG001",
  //     firstName: "John John John John John",
  //     lastName: "Doe",
  //     roleCategoryName: "Manager",
  //     subRoleName: "Team Lead",
  //     printStatus: true,
  //     printCount: 5,
  //     collected: true,
  //     status: "approved",
  //   },
  //   {
  //     userId: '2',
  //     regNumber: "REG002",
  //     firstName: "Jane",
  //     lastName: "Smith",
  //     roleCategoryName: "Staff",
  //     subRoleName: "Developer",
  //     printStatus: false,
  //     printCount: 3,
  //     collected: false,
  //     status: "inactive",
  //   },
  //   {
  //     userId: "3",
  //     regNumber: "REG003",
  //     firstName: "Alice",
  //     lastName: "Johnson",
  //     roleCategoryName: "Admin",
  //     subRoleName: "System Admin",
  //     printStatus: true,
  //     printCount: 10,
  //     collected: true,
  //     status: "approved",
  //   },
  //   {
  //     userId: "4",
  //     regNumber: "REG004",
  //     firstName: "Bob",
  //     lastName: "Brown",
  //     roleCategoryName: "Intern",
  //     subRoleName: "Support",
  //     printStatus: false,
  //     printCount: 1,
  //     collected: false,
  //     status: "inactive",
  //   },
  // ];

  useEffect(() => {
    if (filters.badgeStatus === 'Printed') {
      setPrinted(true);
    } else if (filters.badgeStatus === 'Not Printed') {
      setPrinted(false);
    } else {
      setPrinted(undefined);
    }
  }, [filters]);

  const {
    mutate: deleteUser,
    isPending: isDeleting,
    isError: deleteError,
    isSuccess: deleteSuccess
  } = useDeleteAdminUser();

  const { mutate: updateAdminStatus } = useEnableDisableAdminUser({ token });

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
  const { data, isLoading, isError, isSuccess, error } = useGetAllUsers({
    token,
    page: currentPage,
    search: debouncedSearchText,
    tournamentId: String(tournamentId),
    roleCategoryId: String(filters.roleCategoryId),
    subRoleCategoryId: String(filters.subRoleCategoryId),
    printed
  });

  // Handle pagination
  const totalPages = data ? Math.ceil(data.total / data.limit) : 0;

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

  const openVerifyIdentityModal = (userId: string) => {
    setSelectedUserId(userId);
    setIsVerifyModalOpen(true);
  };

  const usersToDisplay = data
    ? data.data
        .slice()
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        .slice((currentPage - 1) * 10, currentPage * 10)
    : [];

  const handleDisableUser = (userId: Key) => {
    updateAdminStatus({ userId: +userId, status: 'pending' });
    toast.success('User disabled successfully.');
  };

  const handleDisableAdmin = (userId: number) => {
    updateAdminStatus({ userId: +userId, status: 'approved' });
    toast.success('User Enable successfully.');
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

  // const handlePrintBadges = () => {
  //   if (selectedUserIds.size > 1) {
  //     window.location.href = '/dashboard/print-multiple';
  //   } else if (selectedUserIds.size === 1) {
  //     setIsPrintBadgeModalOpen(true);
  //   }
  // };

  const onEditClick = (user: IUser) => {
    onEditUser(user); // Use the prop to set the editing user
    closeAllDropdowns();
  };

  const handleSelectAllChange = (checked: boolean) => {
    setIsSelectAll(checked);
    setSelectedUserIds(
      new Set(checked ? usersToDisplay.map((user) => user.userId) : [])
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

      const allCurrentUsersSelected = usersToDisplay.every((user) =>
        newSelected.has(user.userId)
      );
      setIsSelectAll(allCurrentUsersSelected);

      return newSelected;
    });
  };

  const handleCloseFloatingMenu = () => {
    setSelectedUserIds(new Set()); // Clear selections
    setIsSelectAll(false);
  };

  return (
    <div className="min-h-[92vh] rounded-xl bg-charcoal p-5">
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
        <p className="text-black">
          {currentPage}-{totalPages} of {data?.total}
        </p>
      </div>

      <div className="mt-6 min-h-[79vh] rounded-xl border border-gray-300 bg-charcoal">
        <table className="min-w-full overflow-hidden bg-charcoal">
          <thead>
            <tr className="!font-normal uppercase text-[#ADB5BD]">
              <th className="p-4 text-left">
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
              </th>

              <th className="p-3 text-left font-normal">
                Registration ID & Name
              </th>
              {/* Only show extra columns when the right panel is not open */}
              {!(isUserDetailsOpen || newUserModalOpen || isEditUserOpen) && (
                <>
                  <th className="p-3 text-left font-normal">Role Category</th>
                  <th className="p-3 text-left font-normal">
                    Sub-Role Category
                  </th>
                  <th className="p-3 text-center font-normal">Status</th>
                  <th className="p-3 text-center font-normal">Print Status</th>
                  <th className="p-3 text-center font-normal">Print Count</th>
                  <th className="p-3 text-center font-normal">Collected</th>
                </>
              )}
              <th className="p-3 text-right"></th>
            </tr>
          </thead>
          <tbody className="overflow-hidden">
            {usersToDisplay.length === 0 ? (
              <tr className="border-t">
                <td colSpan={8} className="p-3  text-center text-gray-400">
                  No available users.
                </td>
              </tr>
            ) : (
              usersToDisplay.map((user, index) => (
                <tr
                  key={String(user.userId)}
                  className={`border-t border-gray-300 hover:bg-gray-100 ${
                    index > 8 ? '' : 'border-b'
                  } `}
                >
                  <td className="p-3 text-left">
                    <div onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        className={`h-[24px] w-[24px]  rounded border  border-gray-300 ${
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
                  </td>
                  <td
                    className="cursor-pointer p-3 text-gray-800"
                    onClick={() => onRowClick(user)}
                  >
                    <div className="text-[#ADB5BD]">{user.regNumber}</div>
                    <div>
                      {user.firstName} {user.lastName}
                    </div>
                  </td>
                  {/* Only show extra columns when the right panel is not open */}
                  {!(
                    isUserDetailsOpen ||
                    newUserModalOpen ||
                    isEditUserOpen
                  ) && (
                    <>
                      <td className="p-3 text-gray-800">
                        {user.roleCategoryName || 'N/A'}
                      </td>
                      <td className="p-3 text-gray-800">
                        {user.subRoleName || 'N/A'}
                      </td>
                      {/* TODO:// */}
                      <td className="p-3 text-center">
                        <Badge
                          className={`flex min-w-[100px] items-center justify-center border ${
                            user.status === 'approved'
                              ? 'border-tealGreen bg-[#4DD4C340] text-tealGreen'
                              : 'border-[#6C757D]  bg-gray-200 text-[#6C757D]'
                          } `}
                          variant={
                            user.status === 'approved'
                              ? 'secondary'
                              : 'inactive'
                          }
                        >
                          {user.status === 'approved' ? 'Active' : 'Inactive'}
                        </Badge>
                        {/* <div className="flex items-center justify-center">
                            {user.printStatus ? (
                              <Printer className="text-green-500" />
                            ) : (
                              <EyeOff className="text-gray-500" />
                            )}
                          </div> */}
                      </td>
                      <td className="p-3 text-center text-black">
                        <div className="flex items-center justify-center">
                          {user.printStatus ? (
                            <Printer className="text-tealGreen" />
                          ) : (
                            <Image
                              src={NotPrinted}
                              alt="not printed"
                              width={24}
                              height={24}
                            />
                          )}
                        </div>
                      </td>
                      <td className="p-3 text-center text-black">
                        {user.printCount}
                      </td>
                    </>
                  )}
                  <td className="p-3 text-center">
                    {/* <Badge
                      variant={
                        user.status === 'approved' ? 'secondary' : 'inactive'
                      }
                    >
                      {user.status}
                    </Badge> */}

                    <Checkbox
                      checked={user.collected}
                      onCheckedChange={() => {}}
                      className={`h-[24px] w-[24px]  rounded border  border-gray-300 ${
                        user.collected ? '!bg-gold' : 'bg-none'
                      }`}
                    />
                  </td>
                  <td className="relative p-3 text-right">
                    <div ref={(ref) => (dropdownRefs.current[index] = ref)}>
                      <ThreeDotsButton onClick={() => toggleDropdown(index)} />
                      {dropdownStates[index] && (
                        <div className="absolute right-0 z-10 mt-2 w-48 rounded-lg border border-gray-300 bg-white shadow-md">
                          <ul className="flex flex-col">
                            <li className="hover:bg-gray-100">
                              {/* <button
                                onClick={() => {
                                  toast.success(
                                    'User duplicated successfully.'
                                  );
                                  closeAllDropdowns();
                                }}
                                className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                              >
                                <Image
                                  src={PreviewBadges}
                                  alt="Preview Badges"
                                />
                                <span>Preview Badges</span>
                              </button> */}
                            </li>
                            <li className="hover:bg-gray-100">
                              <button
                                onClick={() => {
                                  openVerifyIdentityModal(String(user.userId));
                                  closeAllDropdowns();
                                }}
                                className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                              >
                                <Trash className="h-4 w-4" />
                                <span>Delete</span>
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
                            {user.status === 'approved' ? (
                              <li className="rounded-lg hover:bg-gray-100">
                                <button
                                  onClick={() => {
                                    handleDisableUser(user.userId);
                                    closeAllDropdowns();
                                  }}
                                  className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                >
                                  <Image src={Disable} alt="Disable" />
                                  <span>Disable</span>
                                </button>
                              </li>
                            ) : (
                              <li className="rounded-2xl hover:bg-gray-100">
                                <button
                                  onClick={() => {
                                    handleDisableAdmin(+user.userId);
                                    closeAllDropdowns();
                                  }}
                                  className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                >
                                  <CheckCircle className="h-4 w-4" />
                                  <span>Enable</span>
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
            )}
          </tbody>
        </table>
      </div>
      <VerifyIdentityModal
        isModalOpen={isVerifyModalOpen}
        closeModal={() => setIsVerifyModalOpen(false)}
        entityName="User"
        onDelete={() => {
          deleteUser({ token, userId: +selectedUserId });
          toast.success('User deleted successfully');
        }}
      />
      {isFloatingMenuVisible && (
        <FloatingMenuUser
          onClose={handleCloseFloatingMenu}
          onPrint={handlePrintBadges}
          onSelectAll={() => handleSelectAllChange(true)}
          onUnselectAll={handleUnselectAll}
          isAllSelected={isSelectAll}
        />
      )}
      <PrintBadgeModal
        isModalOpen={isPrintBadgeModalOpen}
        onClose={() => setIsPrintBadgeModalOpen(false)}
        onPrint={() => toast.success('Badge printed successfully')}
        userId={String(Array.from(selectedUserIds)[0])}
      />
    </div>
  );
};

export default UserTable;
