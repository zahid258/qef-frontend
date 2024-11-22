/* eslint-disable max-lines */
'use client';
import { CustomUser } from '@/auth.config';
import FloatingMenuUser from '@/components/floating-menu-user';
import PrintBadgeModal from '@/components/modal/print-badge-modal';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import ThreeDotsButton from '@/components/ui/three-dots-button';
import { TABLE_VIEW } from '@/constants/tabs';
import { useTournament } from '@/context/TournamentContext';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import Edit from '@/public/edit.svg';
import Disable from '@/public/lock-slash.svg';
import NotPrinted from '@/public/notPrint.svg';
import personalCard from '@/public/personalcardIcon.svg';
import profileCard from '@/public/profileIcon.svg';

import { useDeleteAdminUser } from '@/react-query/hooks/admin/useDeleteAdmin';
import { useEnableDisableAdminUser } from '@/react-query/hooks/adminUser/useEnableDIsableAdmin';
import { useGetAllUsers } from '@/react-query/hooks/users/useGetAllUsers';
import { hasPermission } from '@/utils/hasPermission';
import { CheckCircle, Printer, Trash } from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Key } from 'readline';

interface UserTableProps {
  searchText: string;
  onRowClick: (user: IUser) => void;
  onEditUser: (user: IUser) => void;
  selectedUser: IUser | null;
  editingUser: IUser | null;
  newUserModalOpen: boolean;
}

const SupervisorUserTable: React.FC<UserTableProps> = ({
  searchText,
  onRowClick,
  onEditUser,
  selectedUser,
  editingUser,
  newUserModalOpen
}) => {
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
  const [printed] = useState<boolean | undefined>(undefined);

  const isUserDetailsOpen = selectedUser !== null;
  const isEditUserOpen = editingUser !== null;

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const permissions = user?.permissions;

  const { tournamentId } = useTournament();

  const router = useRouter();

  const { mutate: deleteUser } = useDeleteAdminUser();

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
  const { data } = useGetAllUsers({
    token,
    search: debouncedSearchText,
    tournamentId: String(tournamentId),
    printed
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

  const closeAllDropdowns = () => {
    setDropdownStates({});
  };

  const openVerifyIdentityModal = (userId: string) => {
    setSelectedUserId(userId);
    setIsVerifyModalOpen(true);
  };

  // const usersToDisplay: IUser[] = [
  //   {
  //     userId: 1 as Key,
  //     firstName: 'John',
  //     lastName: 'Doe',
  //     email: 'john.doe@example.com',
  //     regNumber: 'REG123',
  //     roleCategoryName: 'Category A',
  //     subRoleName: 'Subcategory A',
  //     status: 'Accepted',
  //     badgeStatus: 'Collected',
  //     printStatus: true,
  //     printCount: 2,
  //     collected: false,
  //     createdAt: new Date(),
  //     profileImage: '',
  //     phoneNumber: '',
  //     passportNumber: '',
  //     nationality: '',
  //     gender: '',
  //     supervisor: '',
  //     affiliation: '',
  //     designation: '',
  //     id: '',
  //     first_name: '',
  //     last_name: '',
  //     name: '',
  //     roleCategoryId: '',
  //     roleCategory: '',
  //     subRoleCategoryId: '',
  //     subRoleCategory: ''
  //   },
  //   {
  //     userId: 2 as Key,
  //     firstName: 'Jane',
  //     lastName: 'Smith',
  //     email: 'jane.smith@example.com',
  //     regNumber: 'REG124',
  //     roleCategoryName: 'Category B',
  //     subRoleName: 'Subcategory B',
  //     status: 'Rejected',
  //     badgeStatus: 'Not Available',
  //     printStatus: false,
  //     printCount: 1,
  //     collected: true,
  //     createdAt: new Date(),
  //     profileImage: '',
  //     phoneNumber: '',
  //     passportNumber: '',
  //     nationality: '',
  //     gender: '',
  //     supervisor: '',
  //     affiliation: '',
  //     designation: '',
  //     id: '',
  //     first_name: '',
  //     last_name: '',
  //     name: '',
  //     roleCategoryId: '',
  //     roleCategory: '',
  //     subRoleCategoryId: '',
  //     subRoleCategory: ''
  //   },
  //   {
  //     userId: 3 as Key,
  //     firstName: 'Bob',
  //     lastName: 'Johnson',
  //     email: 'bob.johnson@example.com',
  //     regNumber: 'REG125',
  //     roleCategoryName: 'Category C',
  //     subRoleName: 'Subcategory C',
  //     status: 'Pending',
  //     badgeStatus: 'Not Printed',
  //     printStatus: true,
  //     printCount: 3,
  //     collected: false,
  //     createdAt: new Date(),
  //     profileImage: '',
  //     phoneNumber: '',
  //     passportNumber: '',
  //     nationality: '',
  //     gender: '',
  //     supervisor: '',
  //     affiliation: '',
  //     designation: '',
  //     id: '',
  //     first_name: '',
  //     last_name: '',
  //     name: '',
  //     roleCategoryId: '',
  //     roleCategory: '',
  //     subRoleCategoryId: '',
  //     subRoleCategory: ''
  //   },
  //   {
  //     userId: 4 as Key,
  //     firstName: 'BobB',
  //     lastName: 'Johnson',
  //     email: 'bob.johnson@example.com',
  //     regNumber: 'REG125',
  //     roleCategoryName: 'Category C',
  //     subRoleName: 'Subcategory C',
  //     status: 'Inactive',
  //     badgeStatus: 'Printed',
  //     printStatus: true,
  //     printCount: 3,
  //     collected: false,
  //     createdAt: new Date(),
  //     profileImage: '',
  //     phoneNumber: '',
  //     passportNumber: '',
  //     nationality: '',
  //     gender: '',
  //     supervisor: '',
  //     affiliation: '',
  //     designation: '',
  //     id: '',
  //     first_name: '',
  //     last_name: '',
  //     name: '',
  //     roleCategoryId: '',
  //     roleCategory: '',
  //     subRoleCategoryId: '',
  //     subRoleCategory: ''
  //   },
  //   {
  //     userId: 5 as Key,
  //     firstName: 'BobB',
  //     lastName: 'Johnson',
  //     email: 'bob.johnson@example.com',
  //     regNumber: 'REG125',
  //     roleCategoryName: 'Category C',
  //     subRoleName: 'Subcategory C',
  //     status: 'Invited',
  //     badgeStatus: 'Printed',
  //     printStatus: true,
  //     printCount: 3,
  //     collected: false,
  //     createdAt: new Date(),
  //     profileImage: '',
  //     phoneNumber: '',
  //     passportNumber: '',
  //     nationality: '',
  //     gender: '',
  //     supervisor: '',
  //     affiliation: '',
  //     designation: '',
  //     id: '',
  //     first_name: '',
  //     last_name: '',
  //     name: '',
  //     roleCategoryId: '',
  //     roleCategory: '',
  //     subRoleCategoryId: '',
  //     subRoleCategory: ''
  //   }
  // ];

  const usersToDisplay = data
    ? data.data
        .slice()
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        .slice((0 - 1) * 10, 0 * 10) //TODO: Implement pagination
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
      router.push('/print-multiple');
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
    <>
      <div className=" min-h-[79vh] rounded-xl  bg-charcoal">
        <table className="min-w-full  bg-charcoal">
          <thead>
            <tr className="!font-normal uppercase text-[#ADB5BD]">
              <th className="pl-3 text-left ">
                <div className="" onClick={(e) => e.stopPropagation()}>
                  <Checkbox
                    checked={isSelectAll}
                    onCheckedChange={handleSelectAllChange}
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
                        {user.status === 'Accepted' ? (
                          <Badge className="tealGreen-style  inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#4DD4C340] ">
                            {user.status}
                          </Badge>
                        ) : user.status === 'Invited' ? (
                          <Badge className="gray-style  inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#6C757D40] ">
                            {user.status}
                          </Badge>
                        ) : user.status === 'Pending' ? (
                          <Badge className="golden-style  inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#CF951740] ">
                            {user.status}
                          </Badge>
                        ) : user.status === 'Rejected' ? (
                          <Badge className="red-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-red ">
                            {user.status}
                          </Badge>
                        ) : user.status === 'Inactive' ? (
                          <Badge className="gray-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#6C757D40] ">
                            {user.status}
                          </Badge>
                        ) : null}
                      </td>
                      <td className="p-3 text-center">
                        {user.badgeStatus === 'Printed' ? (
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
                        ) : null}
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
                              <button className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600">
                                <Image src={profileCard} alt="profile Card" />
                                <span>Preview User Details</span>
                              </button>
                            </li>
                            <li className="hover:bg-gray-100">
                              <button className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600">
                                <Image src={personalCard} alt="personal Card" />
                                <span>Preview Badge</span>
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
    </>
  );
};

export default SupervisorUserTable;
