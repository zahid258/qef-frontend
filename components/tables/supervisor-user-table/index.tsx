/* eslint-disable max-lines */
'use client';
import { Key } from 'readline';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import FloatingMenuUser from '@/components/floating-menu-user';
import PrintBadgeModal from '@/components/modal/print-badge-modal';
import UserDetails from '@/components/user-details';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import ThreeDotsButton from '@/components/ui/three-dots-button';
import { TABLE_VIEW } from '@/constants/tabs';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import personalCard from '@/public/personalcardIcon.svg';
import profileCard from '@/public/profileIcon.svg';
import { useDeleteAdminUser } from '@/react-query/hooks/admin/useDeleteAdmin';
import { useGetAllUsers } from '@/react-query/hooks/users/useGetAllUsers';

interface UserTableProps {
  searchText: string;
  onRowClick: (user: IUser) => void;
  onEditUser: (user: IUser) => void;
  selectedUser: IUser | null;
  editingUser: IUser | null;
  newUserModalOpen: boolean;
  categoryDetails: any;
  tournamentId: any;
}

const SupervisorUserTable: React.FC<UserTableProps> = ({
  searchText,
  onRowClick,
  selectedUser,
  editingUser,
  newUserModalOpen,
  categoryDetails,
  tournamentId
}) => {
  const [dropdownStates, setDropdownStates] = useState<{
    [key: number]: boolean;
  }>({});
  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [selectedUserId] = useState<string>('');
  const [isPrintBadgeModalOpen, setIsPrintBadgeModalOpen] = useState(false);
  const [debouncedSearchText, setDebouncedSearchText] = useState(searchText);
  const [isSelectAll, setIsSelectAll] = useState<boolean>(false);
  const [isFloatingMenuVisible, setIsFloatingMenuVisible] = useState(false);
  const [selectedUserIds, setSelectedUserIds] = useState<Set<Key>>(new Set());
  const [id, setId] = useState(null);
  const [roleId, setRoleId] = useState(null);
  const [subRoleId, setSubRoleId] = useState(null);
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [selectedUserDetails, setSelectedUserDetails] = useState<IUser | null>(null);

  const isUserDetailsOpen = selectedUser !== null;
  const isEditUserOpen = editingUser !== null;

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const router = useRouter();

  const { mutate: deleteUser } = useDeleteAdminUser();

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

  useEffect(() => {
    setId(tournamentId);
    setRoleId(categoryDetails?.roleCategoryId);
    setSubRoleId(categoryDetails?.subRoleCategoryId);
  }, [tournamentId, categoryDetails]);

  useEffect(() => {
    setIsFloatingMenuVisible(selectedUserIds.size > 0);
  }, [selectedUserIds]);

  // Fetch users using the custom hook for that sub role category
  const { data } = useGetAllUsers({
    token,
    search: debouncedSearchText,
    tournamentId: String(id),
    roleCategoryId: String(roleId),
    subRoleCategoryId: String(subRoleId)
  });

  const toggleDropdown = (id: number) => {
    setDropdownStates((prev) => {
      const newState = { ...prev };

      if (newState[id]) {
        newState[id] = false;
      } else {
        Object.keys(newState).forEach((key) => {
          newState[+key] = false;
        });

        newState[id] = true;
      }

      return newState;
    });
  };

  const usersToDisplay = data ? data.data : [];

  const handlePrintBadges = () => {
    const userIds = Array.from(selectedUserIds);
    sessionStorage.setItem('selectedUserIds', JSON.stringify(userIds));

    if (selectedUserIds.size > 1) {
      router.push('/print-multiple');
    } else if (selectedUserIds.size === 1) {
      setIsPrintBadgeModalOpen(true);
    }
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
    <div className="relative">
      <div className=" min-h-[79vh] rounded-xl  bg-charcoal">
        <table className="min-w-full bg-charcoal">
          <thead>
            <tr className="!font-normal uppercase text-[#ADB5BD]">
              <th className="pl-3 text-left ">
                <div className="" onClick={(e) => e.stopPropagation()}>
                  <Checkbox
                    checked={isSelectAll}
                    // onCheckedChange={handleSelectAllChange}
                    aria-label="Select All Users"
                    className={`h-[24px] w-[24px]  rounded-sm   border-gray-300 ${
                      isSelectAll ? '!bg-gold' : 'bg-none'
                    }`}
                  />
                </div>
              </th>
              {/* Only show extra columns when the right panel is not open */}
              {!(isUserDetailsOpen || newUserModalOpen || isEditUserOpen) && (
                <>
                  {TABLE_VIEW.map((header, index) => (
                    <th
                      key={index}
                      className={`border-b p-3 text-sm  font-normal ${header.align} `}
                    >
                      {header.key}
                    </th>
                  ))}
                </>
              )}
              <th className="p-3 text-right" />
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
                        {user.email || 'N/A'}
                      </td>

                      <td className="p-3 text-center">
                        {user.status === 'approved' ? (
                          <Badge className="tealGreen-style  inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#4DD4C340] ">
                            {user.status}
                          </Badge>
                        ) : user.status === 'Invited' ? (
                          <Badge className="gray-style  inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#6C757D40] ">
                            {user.status}
                          </Badge>
                        ) : user.status === 'pending' ? (
                          <Badge className="golden-style  inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#CF951740] ">
                            {user.status}
                          </Badge>
                        ) : user.status === 'rejected' ? (
                          <Badge className="red-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-customRed ">
                            {user.status}
                          </Badge>
                        ) : user.status === 'Inactive' ? (
                          <Badge className="gray-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-customRed ">
                            {user.status}
                          </Badge>
                        ) : null}
                      </td>
                      <td className="p-3 text-center">
                        {user.printStatus ? (
                          <Badge className="tealGreen-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#4DD4C340] ">
                            Printed
                          </Badge>
                        ) : (
                          <Badge className="gray-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#6C757D40] ">
                            Not Printed
                          </Badge>
                        )}
                        {/* {user.badgeStatus === 'Printed' ? (
                          <Badge className="tealGreen-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#4DD4C340] ">
                            {user.badgeStatus}
                          </Badge>
                        ) : user.badgeStatus === 'Not Printed' ? (
                          <Badge className="gray-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#6C757D40] ">
                            {user.badgeStatus}
                          </Badge>
                        ) : user.badgeStatus === 'Not Available' ? (
                          <Badge className="red-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-red ">
                            {user.badgeStatus}
                          </Badge>
                        ) : user.badgeStatus === 'Collected' ? (
                          <Badge className="tealGreen-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#4DD4C340] ">
                            {user.badgeStatus}
                          </Badge>
                        ) : null} */}
                      </td>
                    </>
                  )}
                  <td className="relative flex justify-end p-3  ">
                    <div
                      ref={(ref) =>
                        (dropdownRefs.current[Number(user.userId)] = ref)
                      }
                    >
                      <ThreeDotsButton
                        onClick={(e: any) => {
                          e.stopPropagation();
                          toggleDropdown(Number(user.userId));
                        }}
                      />
                      {dropdownStates[Number(user.userId)] && (
                        <div className="absolute right-4 z-10 mt-2 w-[227px] rounded-lg bg-charcoal py-3 shadow-md">
                          <ul className="flex flex-col">
                            <li className="hover:bg-gray-100">
                              <button 
                                onClick={() => {
                                  setSelectedUserDetails(user);
                                  setShowUserDetails(true);
                                }}
                                className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                              >
                                <Image src={profileCard} alt="profile Card" />
                                <span>Preview User Details</span>
                              </button>
                            </li>
                            <li className="hover:bg-gray-100">
                              <Link
                                href={`/users/${user.userId}`}
                                className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                              >
                                <Image src={personalCard} alt="personal Card" />
                                <span>Preview Badge</span>
                              </Link>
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
      
      {showUserDetails && selectedUserDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-[500px] rounded-lg bg-white p-6">
            <UserDetails
              user={selectedUserDetails}
              onClose={() => setShowUserDetails(false)}
              onUpdate={() => {}}
              onEditUser={() => {}}
            />
          </div>
        </div>
      )}
      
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

export default SupervisorUserTable;
