'use client';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import ThreeDotsButton from '@/components/ui/three-dots-button';
import { IUser } from '@/interface/role-categories/getRoleCategories';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  EyeOff,
  Printer
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

interface UserTableProps {
  searchText: string;
  onRowClick: (user: IUser) => void;
  selectedUser: IUser | null;
  newUserModalOpen: boolean;
}

const UserTable: React.FC<UserTableProps> = ({
  searchText,
  onRowClick,
  selectedUser,
  newUserModalOpen
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [dropdownStates, setDropdownStates] = useState<{
    [key: number]: boolean;
  }>({});
  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  const [users, setUsers] = useState<IUser[]>([]);

  const isUserDetailsOpen = selectedUser !== null;

  useEffect(() => {
    const fetchUsers = async () => {
      setUsers([
        {
          id: '5496510181',
          name: 'Janette Benoix',
          roleCategory: 'Restaurants',
          subRoleCategory: 'Ajijatic',
          status: 'Active',
          printStatus: true,
          printCount: 3,
          collected: false,
          first_name: '',
          last_name: '',
          email: '',
          profileImage: '',
          phoneNumber: '',
          passportNumber: '',
          nationality: '',
          gender: '',
          supervisor: '',
          affiliation: '',
          designation: ''
        },
        {
          id: '5115944511',
          name: 'Broderick Lutty',
          roleCategory: 'Restaurants',
          subRoleCategory: 'Ajijatic',
          status: 'Active',
          printStatus: false,
          printCount: 0,
          collected: false,
          first_name: '',
          last_name: '',
          email: '',
          profileImage: '',
          phoneNumber: '',
          passportNumber: '',
          nationality: '',
          gender: '',
          supervisor: '',
          affiliation: '',
          designation: ''
        },
        {
          id: '0123456789',
          name: 'Iggy Penney',
          roleCategory: 'International News',
          subRoleCategory: 'ESPN',
          status: 'Active',
          printStatus: true,
          printCount: 3,
          collected: false,
          first_name: '',
          last_name: '',
          email: '',
          profileImage: '',
          phoneNumber: '',
          passportNumber: '',
          nationality: '',
          gender: '',
          supervisor: '',
          affiliation: '',
          designation: ''
        },
        {
          id: '1122334455',
          name: 'Walther McElree',
          roleCategory: 'Local News',
          subRoleCategory: 'Al Jazeera',
          status: 'Active',
          printStatus: true,
          printCount: 8,
          collected: false,
          first_name: '',
          last_name: '',
          email: '',
          profileImage: '',
          phoneNumber: '',
          passportNumber: '',
          nationality: '',
          gender: '',
          supervisor: '',
          affiliation: '',
          designation: ''
        },
        {
          id: '2233445566',
          name: 'Dulcea Janouch',
          roleCategory: 'International News',
          subRoleCategory: 'BBC',
          status: 'Active',
          printStatus: true,
          printCount: 7,
          collected: false,
          first_name: '',
          last_name: '',
          email: '',
          profileImage: '',
          phoneNumber: '',
          passportNumber: '',
          nationality: '',
          gender: '',
          supervisor: '',
          affiliation: '',
          designation: ''
        }
      ]);
    };

    fetchUsers();
  }, []);

  const itemsPerPage = 10;
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchText.toLowerCase())
  );
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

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

  const usersToDisplay = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="rounded-xl bg-white p-5">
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
          Page {currentPage} of {totalPages}
        </p>
      </div>

      <div className="mt-6 rounded-xl border border-gray-300 bg-white">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="font-medium uppercase text-gray-400">
              <th className="p-4 text-left">Registration ID & Name</th>
              <th className="p-4 text-center">Status</th>
              {!(isUserDetailsOpen || newUserModalOpen) && (
                <>
                  <th className="p-4 text-left">Role Category</th>
                  <th className="p-4 text-left">Sub-Role Category</th>
                  <th className="p-4 text-center">Print Status</th>
                  <th className="p-4 text-center">Print Count</th>
                  <th className="p-4 text-center">Collected</th>
                </>
              )}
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
                  key={user.id}
                  className="cursor-pointer border-t border-gray-300 hover:bg-gray-100"
                  onClick={() => onRowClick(user)}
                >
                  <td className="p-4 text-gray-800">
                    <div>{user.id}</div>
                    <div>{user.name}</div>
                  </td>
                  <td className="p-4 text-center">
                    <Badge
                      variant={
                        user.status === 'Active' ? 'secondary' : 'inactive'
                      }
                    >
                      {user.status}
                    </Badge>
                  </td>
                  {!(isUserDetailsOpen || newUserModalOpen) && (
                    <>
                      <td className="p-4 text-gray-800">{user.roleCategory}</td>
                      <td className="p-4 text-gray-800">
                        {user.subRoleCategory}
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
                  <td className="relative p-4 text-right">
                    <div ref={(ref) => (dropdownRefs.current[index] = ref)}>
                      <ThreeDotsButton onClick={() => toggleDropdown(index)} />
                      {dropdownStates[index] && (
                        <div className="absolute right-0 z-10 mt-2 w-48 rounded-2xl border border-gray-300 bg-white shadow-md">
                          <ul className="flex flex-col">
                            <li className="hover:bg-gray-100">
                              <button
                                onClick={() => {
                                  toast.success(
                                    'User duplicated successfully.'
                                  );
                                  closeAllDropdowns();
                                }}
                                className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                              >
                                <span>Duplicate</span>
                              </button>
                            </li>
                            <li className="hover:bg-gray-100">
                              <button
                                onClick={() => {
                                  openVerifyIdentityModal(user.id);
                                  closeAllDropdowns();
                                }}
                                className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                              >
                                <span>Delete</span>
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
    </div>
  );
};

export default UserTable;
