/* eslint-disable max-lines */
'use client';
import { Key } from 'readline';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import FloatingMenuUserRequest from '@/components/floating-menu-user-request';
import DisableUserModal from '@/components/modal/disable-user-model';
import EnableUserModal from '@/components/modal/enable-user-modal';
import PrintBadgeModal from '@/components/modal/print-badge-modal';
import ProtectedModal from '@/components/modal/protected-modal';
import RequestUser from '@/components/modal/request-accept';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import ThreeDotsButton from '@/components/ui/three-dots-button';
import { TABLE_VIEW } from '@/constants/tabs';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import enableDisable from '@/public/enable-Disable.svg';
import Disable from '@/public/lock-slash.svg';
import personalCard from '@/public/personalcardIcon.svg';
import profileCard from '@/public/profileIcon.svg';
import { useGetAllUsers } from '@/react-query/hooks/users/useGetAllUsers';
import { useEnableDisableUser } from '@/react-query/hooks/users/useEnableDisableUser';
import { useUnassignUsers } from '@/react-query/hooks/users/useUnassignUsers';

interface UserTableProps {
  searchText: string;
  onRowClick?: (user: IUser) => void;
  onEditUser: (user: IUser) => void;
  selectedUser: IUser | null;
  editingUser: IUser | null;
  newUserModalOpen: boolean;
  categoryDetails: any;
  tournamentId: any;
  previewUser: any;
  setInviteUser?: any;
}

const SupervisorUserTable: React.FC<UserTableProps> = ({
  searchText,
  selectedUser,
  editingUser,
  newUserModalOpen,
  categoryDetails,
  tournamentId,
  previewUser,
  setInviteUser
}) => {
  const [dropdownStates, setDropdownStates] = useState<{
    [key: number]: boolean;
  }>({});
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [selectedUserId] = useState<string>('');
  const [isPrintBadgeModalOpen, setIsPrintBadgeModalOpen] = useState(false);
  const [debouncedSearchText, setDebouncedSearchText] = useState(searchText);
  const [isSelectAll, setIsSelectAll] = useState<boolean>(false);
  const [isFloatingMenuVisible, setIsFloatingMenuVisible] = useState(false);
  const [selectedUserIds, setSelectedUserIds] = useState<Set<Key>>(new Set());
  const [id, setId] = useState();
  const [roleId, setRoleId] = useState(null);
  const [subRoleId, setSubRoleId] = useState(null);
  const [isRejectModalOpen, setRejectModalOpen] = useState(false);
  const [isAcceptModalOpen, setAcceptModalOpen] = useState(false);
  const [isActionModalOpen, setActionModalOpen] = useState(false);
  const [isRejActionModalOpen, setRejActionModalOpen] = useState(false);
  const [protect, setIsProtected] = useState(false);
  const [selectedReason, setSelectedReason] = useState('');
  const [isEnableModalOpen, setIsEnableModalOpen] = useState(false);
  const [userId, setUserId] = useState<number>();
  const [subRoleCategoryId, setSubRoleCategoryId] = useState<number>();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isUserDetailsOpen = selectedUser !== null;
  const isEditUserOpen = editingUser !== null;

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const role = user?.role;

  const { mutateAsync: unassignUsers } = useUnassignUsers({ token });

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

  useEffect(() => {
    setId(tournamentId);
    setRoleId(categoryDetails?.roleCategoryId);
    setSubRoleId(categoryDetails?.subRoleCategoryId);
  }, [tournamentId, categoryDetails]);

  useEffect(() => {
    setIsFloatingMenuVisible(selectedUserIds.size > 0);
  }, [selectedUserIds]);

  const { data } = useGetAllUsers({
    token,
    search: debouncedSearchText,
    tournamentId: id,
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
    setSelectedUserIds(new Set());
    setIsSelectAll(false);
  };
  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const clickedElement = e.target as HTMLElement;
      const isDropdownClick = Object.values(dropdownRefs.current).some(
        (dropdown) => dropdown && dropdown.contains(clickedElement)
      );

      if (!isDropdownClick) {
        setDropdownStates({});
      }
    };

    document.addEventListener('click', handleClickOutside);

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const confirmReject = () => {
    setRejectModalOpen(true);
  };

  const confirmAccept = () => {
    setAcceptModalOpen(true);
  };

  const onAccept = async () => {
    if (selectedUserIds.size === 1) {
      const userId = Array.from(selectedUserIds)[0];
      const userDetails = usersToDisplay.find((user) => user.userId === userId);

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
        const userDetails = usersToDisplay.find(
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
      const userDetails = usersToDisplay.find((user) => user.userId === userId);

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
        const userDetails = usersToDisplay.find(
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
        tournamentId: +tournamentId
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
      tournamentId: +tournamentId
    });
    toast.success('Individual rejected successfully.');
  };

  const handleReasonChange = (reason: string) => {
    setSelectedReason(reason);
  };

  const handleDisableAdmin = (userId: any, subRoleCategoryId: any) => {
    setIsEnableModalOpen(true);
    setUserId(+userId);
    setSubRoleCategoryId(+subRoleCategoryId);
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
        subRoleCategoryId: subRoleCategoryId,
        tournamentId: +tournamentId
      });

      toast.success('Individual Enable successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      setIsEnableModalOpen(false);
    }
  };

  const handleDisableUser = (userId: any, subRoleId: any) => {
    setIsModalOpen(true);
    setUserId(+userId);
    setSubRoleCategoryId(+subRoleId);
  };

  const handleConfirmDisableUser = async () => {
    if (!userId) {
      return;
    }

    try {
      await updateUserStatus({
        userId: +userId,
        status: 'disabled',
        subRoleCategoryId: subRoleCategoryId,
        tournamentId: tournamentId
      });
      toast.success('Individual disabled successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      setIsModalOpen(false);
    }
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
    <>
      <div className=" min-h-[79vh] rounded-xl  bg-charcoal">
        <table className="min-w-full bg-charcoal">
          <thead>
            <tr className="!font-normal uppercase text-[#ADB5BD]">
              <th className="pl-3 text-left ">
                <div className="" onClick={(e) => e.stopPropagation()}>
                  <Checkbox
                    disabled
                    checked={isSelectAll}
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
                <td colSpan={8} className="p-3 text-center text-gray-400">
                  No available people.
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
                        disabled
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
                  </td>
                  <td className="cursor-pointer p-3 text-gray-800">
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
                          <Badge className="tealGreen-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#4DD4C340] ">
                            {user.status}
                          </Badge>
                        ) : user.status === 'invited' ? (
                          <Badge className="gray-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#6C757D40] ">
                            {user.status}
                          </Badge>
                        ) : user.status === 'pending' ? (
                          <Badge className="golden-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#CF951740] ">
                            {user.status}
                          </Badge>
                        ) : user.status === 'rejected' ? (
                          <Badge className="red-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-customRed ">
                            {user.status}
                          </Badge>
                        ) : user.status === 'disabled' ? (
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
                      </td>
                    </>
                  )}
                  <td className="relative flex justify-end p-3  ">
                    <div
                      ref={(el) =>
                        (dropdownRefs.current[Number(user.userId)] = el)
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
                                  previewUser(user);
                                  setDropdownStates({});
                                  setInviteUser(false);
                                }}
                                className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                              >
                                <Image src={profileCard} alt="profile Card" />
                                <span>Preview Individual Details</span>
                              </button>
                            </li>

                            {/* Show "Enable" or "Disable , Preview Badge" based on user status */}
                            {user.status === 'approved' ? (
                              <>
                                <li className="hover:bg-gray-100">
                                  <Link
                                    href={`/users/${user.userId}`}
                                    className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                  >
                                    <Image
                                      src={personalCard}
                                      alt="personal Card"
                                    />
                                    <span>Preview Badge</span>
                                  </Link>
                                </li>
                                <li className="hover:bg-gray-100">
                                  <button
                                    onClick={() =>
                                      handleDisableUser(
                                        user.userId,
                                        +user.subRoleCategoryId
                                      )
                                    }
                                    className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                  >
                                    <Image
                                      src={Disable}
                                      alt="Disable"
                                      className="h-4 w-4"
                                    />
                                    <span>Disable</span>
                                  </button>
                                </li>
                              </>
                            ) : user.status === 'disabled' ? (
                              <li className="hover:bg-gray-100">
                                <button
                                  onClick={() =>
                                    handleDisableAdmin(
                                      user.userId,
                                      user.subRoleCategoryId
                                    )
                                  }
                                  className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                >
                                  <Image
                                    src={enableDisable}
                                    alt=""
                                    className="h-4 w-4"
                                  />
                                  <span>Enable</span>
                                </button>
                              </li>
                            ) : null}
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
        entityName="Individual"
        onDelete={handleDeleteUser}
      />;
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
      <EnableUserModal
        isModalOpen={isEnableModalOpen}
        closeModal={() => setIsEnableModalOpen(false)}
        onConfirm={handleConfirmDisableAdmin}
        isPending={isPending}
      />
      <DisableUserModal
        isModalOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
        onConfirm={handleConfirmDisableUser}
        isPending={isPending}
      />
    </>
  );
};

export default SupervisorUserTable;
