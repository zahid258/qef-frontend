// UserTable.tsx
'use client';
import { CustomUser } from '@/auth.config';
import FloatingMenuUser from '@/components/floating-menu-user';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import ThreeDotsButton from '@/components/ui/three-dots-button';
import { useTournament } from '@/context/TournamentContext';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import Edit from '@/public/edit.svg';
import Disable from '@/public/lock-slash.svg';
import PreviewBadges from '@/public/personalcard.svg';
import { useGetAllUsers } from '@/react-query/hooks/users/useGetAllUsers';
import {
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
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Key } from 'readline';

interface UserTableProps {
  searchText: string;
  onRowClick: (user: IUser) => void;
  onEditUser: (user: IUser) => void;
  selectedUser: IUser | null;
  editingUser: IUser | null; // Add this prop
  newUserModalOpen: boolean;
}

const UserTable: React.FC<UserTableProps> = ({
  searchText,
  onRowClick,
  onEditUser,
  selectedUser,
  editingUser,
  newUserModalOpen
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [dropdownStates, setDropdownStates] = useState<{
    [key: number]: boolean;
  }>({});
  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [debouncedSearchText, setDebouncedSearchText] = useState(searchText);
  const [isSelectAll, setIsSelectAll] = useState<boolean>(false);
  const [isFloatingMenuVisible, setIsFloatingMenuVisible] = useState(false);
  const [selectedUserIds, setSelectedUserIds] = useState<Set<string>>(
    new Set()
  );

  const isUserDetailsOpen = selectedUser !== null;
  const isEditUserOpen = editingUser !== null;

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { tournamentId } = useTournament();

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
    tournamentId: String(tournamentId)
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
    toast.success('User disabled successfully.');
  };

  const handlePrintBadges = () => {
    toast.success('Printing selected badges...');
  };

  const onEditClick = (user: IUser) => {
    onEditUser(user); // Use the prop to set the editing user
    closeAllDropdowns();
  };

  const handleSelectAllChange = (checked: boolean) => {
    setIsSelectAll(checked);
    setSelectedUserIds(
      new Set(checked ? usersToDisplay.map((user) => user.id) : [])
    );
  };

  const handleCheckboxChange = (id: string, checked: boolean) => {
    setSelectedUserIds((prev) => {
      const updated = new Set(prev);
      if (checked) {
        updated.add(id);
      } else {
        updated.delete(id);
      }

      const allCurrentUsersSelected = usersToDisplay.every((user) =>
        checked ? updated.has(user.id) : updated.has(user.id) && user.id !== id
      );
      setIsSelectAll(allCurrentUsersSelected);

      return updated;
    });
  };

  const handleIndividualCheckboxChange = (userId: string, checked: boolean) => {
    setSelectedUserIds((prev) => {
      const newSelected = new Set(prev);
      if (checked) {
        newSelected.add(userId);
      } else {
        newSelected.delete(userId);
      }

      // Update isSelectAll only if all current page users are selected
      const allCurrentUsersSelected = usersToDisplay.every((user) =>
        newSelected.has(user.id)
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

      <div className="mt-6 rounded-xl border border-gray-300 bg-charcoal">
        <table className="min-w-full bg-charcoal">
          <thead>
            <tr className="font-medium uppercase text-gray-400">
              <th className="p-4 text-left">
                <div onClick={(e) => e.stopPropagation()}>
                  <Checkbox
                    checked={isSelectAll}
                    onCheckedChange={handleSelectAllChange}
                    aria-label="Select All Users"
                  />
                </div>
              </th>

              <th className="p-4 text-left">Registration ID & Name</th>
              {/* Only show extra columns when the right panel is not open */}
              {!(isUserDetailsOpen || newUserModalOpen || isEditUserOpen) && (
                <>
                  <th className="p-4 text-left">Role Category</th>
                  <th className="p-4 text-left">Sub-Role Category</th>
                  <th className="p-4 text-center">Print Status</th>
                  <th className="p-4 text-center">Print Count</th>
                  <th className="p-4 text-center">Collected</th>
                </>
              )}
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-right"></th>
            </tr>
          </thead>
          <tbody>
            {usersToDisplay.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-4 text-center text-gray-400">
                  No available users.
                </td>
              </tr>
            ) : (
              usersToDisplay.map((user, index) => (
                <tr
                  key={String(user.userId)}
                  className="border-t border-gray-300"
                >
                  <td className="p-4 text-left">
                    <div onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={selectedUserIds.has(user.id)}
                        onCheckedChange={(checked) =>
                          handleIndividualCheckboxChange(
                            user.id,
                            checked as boolean
                          )
                        }
                        aria-label={`Select user ${user.name}`}
                      />
                    </div>
                  </td>
                  <td
                    className="cursor-pointer p-4 text-gray-800"
                    onClick={() => onRowClick(user)}
                  >
                    <div>{user.regNumber}</div>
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
                      <td className="p-4 text-gray-800">
                        {user.roleCategoryName || 'N/A'}
                      </td>
                      <td className="p-4 text-gray-800">
                        {user.subRoleName || 'N/A'}
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center">
                          {user.printStatus ? (
                            <Printer className="text-green-500" />
                          ) : (
                            <EyeOff className="text-gray-500" />
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-center text-black">
                        {user.printCount}
                      </td>
                      <td className="p-4 text-center">
                        <Checkbox
                          checked={user.collected}
                          onCheckedChange={() => {}}
                          className="text-maroon"
                        />
                      </td>
                    </>
                  )}
                  <td className="p-4 text-center">
                    <Badge
                      variant={
                        user.status === 'approved' ? 'secondary' : 'inactive'
                      }
                    >
                      {user.status}
                    </Badge>
                  </td>
                  <td className="relative p-4 text-right">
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
        onDelete={() => toast.success('User deleted successfully')}
      />
      {isFloatingMenuVisible && (
        <FloatingMenuUser
          onClose={handleCloseFloatingMenu}
          onPrint={handlePrintBadges}
          onSelectAll={() => handleSelectAllChange(true)}
        />
      )}
    </div>
  );
};

export default UserTable;
