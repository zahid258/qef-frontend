/* eslint-disable max-lines */
'use client';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger
} from '@radix-ui/react-dropdown-menu';

import { Search, X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import { CustomUser } from '@/auth.config';
import EditUserForm from '@/components/forms/edit-user-form';
import { Button } from '@/components/ui/button';
import UserDetails from '@/components/user-details';
import { useTournament } from '@/context/TournamentContext';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import Filter from '@/public/filter.svg';
import { ISubRoleCategory } from '@/react-query/api/roleCategories/allRoleCategories';
import { useGetUserRegistrationReport } from '@/react-query/hooks/reports/useUserRegistrationReport';
import { useGetRoleCategories } from '@/react-query/hooks/roleCategories/useAllRoleCategories';
import { useGetUserById } from '@/react-query/hooks/users/useGetUserById';
import UserRequestTable from './tables/user-request-table';
import Spinner from './spinner';

interface Filters {
  roleCategory: string;
  roleCategoryId?: string | number;
  subRoleCategory: string;
  subRoleCategoryId?: string | number;
  userStatus: string;
}

const UserRequestSearchAndFilter = () => {
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<IUser | null>(null);
  const [editingUser, setEditingUser] = useState<IUser | null>(null);
  const [showNewUserModal, setShowNewUserModal] = useState(false);
  const [subRoleOptions, setSubRoleOptions] = useState<ISubRoleCategory[]>([]);
  const [shouldFetch, setShouldFetch] = useState<any>(false);

  const { tournamentId } = useTournament();

  const searchInputRef = useRef<HTMLInputElement>(null);

  const [filters, setFilters] = useState<Filters>({
    roleCategory: 'All',
    roleCategoryId: undefined,
    subRoleCategory: 'All',
    subRoleCategoryId: undefined,
    userStatus: 'All'
  });

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const role = user?.role;
  const adminId = role === 'Admin' ? user?.user_id : undefined;

  const { data: roleCategories } = useGetRoleCategories({
    token,
    tournamentId: String(tournamentId),
    adminId
  });

  const handleRowClick = (user: any) => {
    setSelectedUser(user);
    setEditingUser(null);
    setShowNewUserModal(false);
  };

  const { data } = useGetUserById({
    token,
    userId: String(selectedUser?.userId),
    tournamentId: String(tournamentId)
  });

  const userDetails = data?.user;

  const handleApplyFilters = () => {
    setIsFilterOpen(false);
  };

  const handleResetFilters = () => {
    setFilters({
      roleCategory: 'All',
      subRoleCategory: 'All',
      userStatus: 'All'
    });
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

  const handleUserUpdate = (updatedUser: IUser) => {
    setSelectedUser(updatedUser);
    setEditingUser(null);
  };

  const handleEditUser = (user: IUser) => {
    setEditingUser(user);
    setSelectedUser(null);
    setShowNewUserModal(false);
  };

  const normalizeWhitespace = (str: string) => str.trim().replace(/\s+/g, ' ');

  const handleRoleCategoryChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const selectedRoleCategory = e.target.value;

    const selectedCategoryData = roleCategories?.data.find(
      (category) =>
        normalizeWhitespace(category.eng_name) ===
        normalizeWhitespace(selectedRoleCategory)
    );

    setFilters((prevFilters) => ({
      ...prevFilters,
      roleCategory: selectedRoleCategory,
      roleCategoryId: selectedCategoryData?.role_category_id || undefined,
      subRoleCategory: 'All',
      subRoleCategoryId: undefined
    }));

    // Update sub-role options
    setSubRoleOptions(selectedCategoryData?.subRoleCategories || []);
  };

  const {
    data: registrationData,
    isLoading: isLoadingRegistration,
    isSuccess: isRegistrationSuccess,
    error: registrationError
  } = useGetUserRegistrationReport({
    tournamentId,
    token: token || '',
    format: 'excel',
    shouldFetch: shouldFetch
  });
  useEffect(() => {
    if (
      shouldFetch &&
      registrationData &&
      !isLoadingRegistration &&
      isRegistrationSuccess &&
      !registrationError
    ) {
      if (registrationData?.body?.url) {
        window.open(registrationData?.body?.url, '_blank');
        setShouldFetch(false);
        // toast.success('Your report has been downloaded.');
      } else {
        setShouldFetch(false);
      }
    } else {
      setShouldFetch(false);
    }
  }, [
    registrationData,
    isLoadingRegistration,
    isRegistrationSuccess,
    registrationError
  ]);
  const isRightSideOpen = selectedUser || editingUser || showNewUserModal;

  return (
    <div className="grid grid-cols-2 gap-x-4">
      <div className={`${isRightSideOpen ? 'col-span-1' : 'col-span-2'}`}>
        <div className="items-center justify-between md:flex">
          <div className="mb-6 flex space-x-6 text-lg text-black">
            Individual Requests
          </div>

          <div className="mb-6 flex items-center space-x-4">
            {/* Search Bar */}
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
            </div>
            {/* Filter Dropdown */}
            <DropdownMenu open={isFilterOpen} onOpenChange={setIsFilterOpen}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="flex items-center space-x-2 rounded-lg border-2 border-gray-800 px-4 py-2 text-gray-800"
                >
                  <Image src={Filter} alt="Filter" />
                  <span>Filter</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                side="bottom"
                className="z-40 w-64 rounded-lg border border-gray-300 bg-white p-4 shadow-lg"
              >
                <div className="space-y-4">
                  {/* Role Category Filter */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-sm font-medium  text-gray-700">
                      Role Category
                    </label>
                    <select
                      className="w-full rounded-md border border-gray-300 bg-white p-2 text-sm text-black"
                      value={filters.roleCategory}
                      onChange={handleRoleCategoryChange}
                    >
                      <option>All</option>
                      {roleCategories?.data.map((category) => (
                        <option key={category.role_category_id}>
                          {category.eng_name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Sub-Role Category Filter */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-sm font-medium text-gray-700">
                      Sub-Role Category
                    </label>
                    <select
                      className="w-full rounded-md border border-gray-300 bg-white p-2 text-sm text-black"
                      value={filters.subRoleCategory}
                      onChange={(e) => {
                        const selectedSubRoleCategory = normalizeWhitespace(
                          e.target.value
                        );

                        const selectedSubRoleData = subRoleOptions.find(
                          (subRole) =>
                            normalizeWhitespace(subRole.eng_name) ===
                            selectedSubRoleCategory
                        );

                        setFilters((prevFilters) => ({
                          ...prevFilters,
                          subRoleCategory: selectedSubRoleCategory,
                          subRoleCategoryId:
                            selectedSubRoleData?.sub_role_category_id ||
                            undefined
                        }));
                      }}
                      disabled={!subRoleOptions.length}
                    >
                      <option>All</option>
                      {subRoleOptions.map((subCategory) => (
                        <option key={subCategory.sub_role_category_id}>
                          {subCategory.eng_name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Badge Status Filter */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-sm font-medium text-gray-700">
                      Status
                    </label>
                    <select
                      className="w-full rounded-md border border-gray-300 bg-white p-2 text-sm text-black"
                      value={filters.userStatus}
                      onChange={(e) =>
                        setFilters({ ...filters, userStatus: e.target.value })
                      }
                    >
                      <option>All</option>
                      <option>Pending</option>
                      <option>Rejected</option>
                    </select>
                  </div>

                  {/* Filter Actions */}
                  <div className="flex justify-between space-x-2 text-black">
                    <Button
                      variant="outline"
                      onClick={handleResetFilters}
                      className="w-full"
                    >
                      Reset
                    </Button>
                    <Button
                      onClick={handleApplyFilters}
                      className="w-full bg-maroon text-xs text-white"
                    >
                      Apply Filters
                    </Button>
                  </div>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* User Table */}
        <UserRequestTable
          searchText={searchText}
          onRowClick={handleRowClick}
          onEditUser={handleEditUser}
          filters={filters}
          selectedUser={selectedUser}
          editingUser={editingUser} // Pass the editingUser state
          newUserModalOpen={showNewUserModal}
        />
      </div>

      {/* Right Side: User Details, Edit Form, or Create User */}
      {(selectedUser || editingUser || showNewUserModal) && (
        <div className="col-span-1">
          {editingUser ? (
            <EditUserForm
              user={editingUser}
              onClose={() => setEditingUser(null)}
              onUpdate={handleUserUpdate}
            />
          ) : userDetails ? (
            <UserDetails
              requestUser={true}
              user={userDetails}
              onClose={() => setSelectedUser(null)}
              onUpdate={handleUserUpdate}
              onEditUser={handleEditUser}
            />
          ) : (
            <Spinner />
          )}
        </div>
      )}
    </div>
  );
};

export default UserRequestSearchAndFilter;
