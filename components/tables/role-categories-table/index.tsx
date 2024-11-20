'use client';
import { CustomUser } from '@/auth.config';
import DisableRoleCategoryModal from '@/components/modal/disable-role-catergory-modal';
import Spinner from '@/components/spinner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import ThreeDotsButton from '@/components/ui/three-dots-button';
import { useTournament } from '@/context/TournamentContext';
import { useDeleteRoleCategory } from '@/react-query/hooks/roleCategories/useDeleteRoleCategory';
import { useUpdateRoleCategoryStatus } from '@/react-query/hooks/roleCategories/useEnableDisableRoleCategory';
import { useGetRoleCategoriesByTournament } from '@/react-query/hooks/roleCategories/useGetAllRoleCategoriesForTournament';
import { hasPermission } from '@/utils/hasPermission';
import {
  BanIcon,
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  Copy,
  Edit,
  Search,
  X
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

type RoleCategoryTableProps = {
  onCreateClick: () => void;
  onEditClick: (roleCategoryId: string) => void;
  onRoleClick: () => void;
};

const RoleCategoryTable = ({
  onEditClick,
  onCreateClick,
  onRoleClick
}: RoleCategoryTableProps) => {
  const [dropdownStates, setDropdownStates] = useState<{
    [key: number]: boolean;
  }>({});
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [debouncedSearchText, setDebouncedSearchText] = useState('');
  const [isDisableModalOpen, setIsDisableModalOpen] = useState(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [selectedRoleCategoryId, setSelectedRoleCategoryId] = useState<
    string | null
  >(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const searchInputRef = useRef<HTMLInputElement>(null);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const permissions = user?.permissions;

  const { tournamentId } = useTournament();

  const { data, isLoading, error, isError, isSuccess } =
    useGetRoleCategoriesByTournament({
      token,
      tournamentId: String(tournamentId),
      page: 1,
      limit: 10,
      search: debouncedSearchText
    });

  const {
    mutate: updateRoleCategoryStatus,
    isPending: isUpdatingStatus,
    isError: updateRoleError,
    isSuccess: updateRoleSuccess
  } = useUpdateRoleCategoryStatus();

  const {
    mutate: deleteRoleCategory,
    isPending: isDeleting,
    isError: deleteError,
    isSuccess: deleteSuccess
  } = useDeleteRoleCategory();

  const handleDeleteRoleCategory = (roleCategoryId: string) => {
    deleteRoleCategory({ token, roleCategoryId });
  };

  const totalPages = Math.ceil((data?.data?.data.length || 0) / itemsPerPage);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const toggleDropdown = (id: number) => {
    setDropdownStates((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const closeAllDropdowns = () => {
    setDropdownStates({});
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

  const openDisableModal = () => {
    setIsDisableModalOpen(true);
  };

  const openVerifyIdentifyModal = () => {
    setIsVerifyModalOpen(true);
  };

  const handleDisable = () => {
    setIsDisableModalOpen(false);
    if (selectedRoleCategoryId !== null) {
      updateRoleCategoryStatus({
        token,
        roleCategoryId: selectedRoleCategoryId!,
        status: false
      });
    }
  };

  const handleEnable = (roleCategoryId: string) => {
    updateRoleCategoryStatus({
      token,

      roleCategoryId,

      status: true
    });
    toast.success('The Role Category was successfully enabled.');
  };

  const copyToClipboard = (link: string) => {
    const fullLink = `${window.location.origin}/registration${link}`;
    navigator.clipboard.writeText(fullLink);
    toast.success('Link copied to clipboard!');
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      Object.keys(dropdownRefs.current).forEach((key) => {
        const ref = dropdownRefs.current[parseInt(key)];
        if (ref && !ref.contains(event.target as Node)) {
          setDropdownStates((prev) => ({ ...prev, [parseInt(key)]: false }));
        }
      });
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (isError) {
      toast.error('Failed to load role categories');
    }

    if (isSuccess) {
      toast.success('Role categories fetched successfully.');
    }
  }, [isSuccess, isError]);

  useEffect(() => {
    if (updateRoleError) {
      toast.error('Failed to update role category status.');
    }

    if (updateRoleSuccess) {
      toast.success('Role category status was successfully updated.');
    }
  }, [updateRoleError, updateRoleSuccess]);

  useEffect(() => {
    if (deleteError) {
      toast.error('Failed to delete role category.');
    }

    if (deleteSuccess) {
      toast.success('Role category was successfully deleted.');
    }
  }, [deleteError, deleteSuccess]);

  const roleCategories = data?.data?.data || [];

  const sortedRoleCategories = [...roleCategories].sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  return (
    <div>
      {/* Search bar and buttons */}
      <div className="mb-6 flex flex-col justify-between md:flex-row md:items-center">
        <p className="text-xl font-normal text-black">Role Categories</p>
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
          {hasPermission(permissions, ['Create Role Categories']) && (
            <Link href={'/dashboard/create-role-category'}>
              <Button className="bg-maroon text-xs text-white md:text-sm">
                Create Role Category
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Role category table */}
      <div className="w-full rounded-xl bg-white p-5">
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className={`rounded-full text-gray-600 ${
                currentPage === 1 ? 'opacity-50' : ''
              }`}
            >
              <ChevronFirst className="size-5" />
            </button>
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className={`rounded-full text-gray-600 ${
                currentPage === 1 ? 'opacity-50' : ''
              }`}
            >
              <ChevronLeft className="size-5" />
            </button>
            <div className="rounded-full bg-pink-100 px-4 py-2 text-gray-800">
              {currentPage}
            </div>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className={`rounded-full text-gray-600 ${
                currentPage === totalPages ? 'opacity-50' : ''
              }`}
            >
              <ChevronRight className="size-5" />
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className={`rounded-full text-gray-600 ${
                currentPage === totalPages ? 'opacity-50' : ''
              }`}
            >
              <ChevronLast className="size-5" />
            </button>
          </div>
          <p className="text-black">
            {currentPage} of {totalPages}
          </p>
        </div>

        {/* Role category table */}
        <div className="mt-6 rounded-xl border border-gray-300 bg-charcoal">
          <table className="w-full bg-white">
            <thead>
              <tr className="font-medium uppercase text-gray-400">
                <th className="p-4 text-left">NAME</th>
                <th className="p-4 text-left">SUB-ROLE</th>
                <th className="p-4 text-left">FORM LINK</th>
                <th className="w-32 p-4 text-center">STATUS</th>
                <th className="p-4 text-right"></th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="p-4 text-center">
                    <Spinner />
                  </td>
                </tr>
              ) : sortedRoleCategories.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-4 text-center text-gray-500">
                    No role categories found.
                  </td>
                </tr>
              ) : (
                sortedRoleCategories.map((category, index) => (
                  <tr
                    key={category.role_category_id}
                    className="border-t border-gray-300"
                  >
                    <td className="p-4 text-black">{category.eng_name}</td>
                    <td className="p-4 text-black">
                      {category.SubRoleCategories.map((subRole) => (
                        <p key={subRole.sub_role_category_id}>
                          {subRole.eng_name}
                        </p>
                      ))}
                    </td>
                    <td className="p-4 text-center text-black">
                      <Copy
                        onClick={() => copyToClipboard(category.form_link)}
                        className="size-5 cursor-pointer text-gray-600"
                      />
                    </td>
                    <td className="w-32 p-4 text-center">
                      <Badge
                        variant={category.status ? 'secondary' : 'inactive'}
                      >
                        {category.status ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>
                    {hasPermission(permissions, [
                      'Create Subrole Categories'
                    ]) && (
                      <td className="relative p-4 text-right">
                        <div ref={(ref) => (dropdownRefs.current[index] = ref)}>
                          <ThreeDotsButton
                            onClick={() => toggleDropdown(index)}
                          />

                          {dropdownStates[index] && (
                            <div className="absolute right-0 z-10 mt-2 w-48 rounded-2xl border border-gray-300 bg-white shadow-md">
                              <ul className="flex flex-col">
                                <li className="hover:bg-gray-100">
                                  <button
                                    onClick={() => {
                                      onEditClick(
                                        String(category.role_category_id)
                                      );
                                      closeAllDropdowns();
                                    }}
                                    className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                  >
                                    <Edit className="h-4 w-4" />
                                    <span>Edit</span>
                                  </button>
                                </li>
                                <li className="hover:bg-gray-100">
                                  <button
                                    onClick={() => {
                                      setSelectedRoleCategoryId(
                                        String(category.role_category_id)
                                      );
                                      openDisableModal();
                                      closeAllDropdowns();
                                    }}
                                    className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                  >
                                    <BanIcon className="h-4 w-4" />
                                    <span>Disable</span>
                                  </button>
                                </li>
                                <li className="hover:bg-gray-100">
                                  <button
                                    onClick={() => {
                                      handleEnable(
                                        String(category.role_category_id)
                                      );
                                      closeAllDropdowns();
                                    }}
                                    className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                  >
                                    <BanIcon className="h-4 w-4" />
                                    <span>Enable</span>
                                  </button>
                                </li>
                                <li className="rounded-2xl hover:bg-gray-100">
                                  <button
                                    onClick={() => {
                                      handleDeleteRoleCategory(
                                        String(category.role_category_id)
                                      );
                                      closeAllDropdowns();
                                    }}
                                    className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                  >
                                    <BanIcon className="h-4 w-4" />
                                    <span>Delete</span>
                                  </button>
                                </li>
                              </ul>
                            </div>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Disable Role Category Modal */}
      <DisableRoleCategoryModal
        handleSave={handleDisable}
        isModalOpen={isDisableModalOpen}
        closeModal={() => setIsDisableModalOpen(false)}
      />
      {/* <VerifyIdentityModal
        entityName="Role Category"
        isModalOpen={isVerifyModalOpen}
        closeModal={() => setIsVerifyModalOpen(false)}
      /> */}
    </div>
  );
};

export default RoleCategoryTable;
