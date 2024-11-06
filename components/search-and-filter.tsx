'use client';
import { Button } from '@/components/ui/button';
import UserDetails from '@/components/user-details';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger
} from '@radix-ui/react-dropdown-menu';
import { Filter, Search, X } from 'lucide-react';
import { useRef, useState } from 'react';
import UserTable from './tables/users-table/page';

const SearchAndFilter = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<IUser | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const toggleSearch = () => {
    setSearchActive((prev) => !prev);
    setSearchText('');

    if (!searchActive) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 0);
    }
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const toggleFilter = () => {
    setIsFilterOpen((prev) => !prev);
  };

  const [filters, setFilters] = useState({
    roleCategory: 'All',
    subRoleCategory: 'All',
    badgeStatus: 'All'
  });

  const handleRowClick = (user: IUser) => {
    setSelectedUser(user);
  };

  const handleApplyFilters = () => {
    setIsFilterOpen(false);
  };

  const handleResetFilters = () => {
    setFilters({
      roleCategory: 'All',
      subRoleCategory: 'All',
      badgeStatus: 'All'
    });
  };

  return (
    <div className="flex h-full">
      <div className="flex-grow">
        <div className="items-center justify-between md:flex">
          <div className="my-6 flex space-x-6"></div>

          <div className="flex items-center space-x-4">
            {/* Filter Dropdown */}
            <DropdownMenu open={isFilterOpen} onOpenChange={setIsFilterOpen}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="flex items-center space-x-2 rounded-lg border-2 border-gray-800 px-4 py-2 text-gray-800"
                >
                  <Filter className="mr-1 text-gray-600" />
                  <span>Filter</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-64 rounded-lg border border-gray-300 bg-white p-4 shadow-lg"
              >
                <div className="space-y-4">
                  {/* Role Category Filter */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-sm font-medium text-gray-700">
                      Role Category
                    </label>
                    <select
                      className="w-full rounded-md border border-gray-300 p-2 text-sm"
                      value={filters.roleCategory}
                      onChange={(e) =>
                        setFilters({ ...filters, roleCategory: e.target.value })
                      }
                    >
                      <option>All</option>
                      <option>International News</option>
                      <option>Local News</option>
                      <option>Restaurants</option>
                      <option>VIP</option>
                    </select>
                  </div>

                  {/* Sub-Role Category Filter */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-sm font-medium text-gray-700">
                      Sub-Role Category
                    </label>
                    <select
                      className="w-full rounded-md border border-gray-300 p-2 text-sm"
                      value={filters.subRoleCategory}
                      onChange={(e) =>
                        setFilters({
                          ...filters,
                          subRoleCategory: e.target.value
                        })
                      }
                    >
                      <option>All</option>
                      <option>ESPN</option>
                      <option>BBC</option>
                      <option>Ajijatic</option>
                      <option>Al Jazeera</option>
                    </select>
                  </div>

                  {/* Badge Status Filter */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-sm font-medium text-gray-700">
                      Badge Status
                    </label>
                    <select
                      className="w-full rounded-md border border-gray-300 p-2 text-sm"
                      value={filters.badgeStatus}
                      onChange={(e) =>
                        setFilters({ ...filters, badgeStatus: e.target.value })
                      }
                    >
                      <option>All</option>
                      <option>Printed</option>
                      <option>Not Printed</option>
                    </select>
                  </div>

                  {/* Filter Actions */}
                  <div className="flex justify-between space-x-2">
                    <Button
                      variant="outline"
                      onClick={handleResetFilters}
                      className="w-full"
                    >
                      Reset
                    </Button>
                    <Button
                      onClick={handleApplyFilters}
                      className="w-full bg-maroon text-white"
                    >
                      Apply Filters
                    </Button>
                  </div>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Search Bar */}
            <div className="relative flex items-center">
              <Search className="absolute left-3 text-gray-300" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search"
                className="w-32 rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-8 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-maroon"
              />
              {searchText && (
                <button
                  onClick={() => setSearchText('')}
                  className="absolute right-3 text-gray-500"
                >
                  <X />
                </button>
              )}
            </div>

            {/* Create New Button */}
            <Button
              onClick={() => {
                /* Implement modal opening logic here */
              }}
              className="bg-maroon text-white"
            >
              Create New
            </Button>
          </div>
        </div>

        {/* User Table */}
        <UserTable searchText={searchText} onRowClick={handleRowClick} />
      </div>

      {/* Right Side: User Details */}
      {selectedUser && (
        <div className="w-1/3 border-l border-gray-200">
          <UserDetails
            user={selectedUser}
            onClose={() => setSelectedUser(null)}
          />
        </div>
      )}
    </div>
  );
};

export default SearchAndFilter;
