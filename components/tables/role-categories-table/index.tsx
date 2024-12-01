/* eslint-disable max-lines */
'use client';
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
import Image from 'next/image';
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
import { Table, TableHeaders } from '@/components/ui/table';
import enableDisable from '@/public/enable-Disable.svg';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';

type RoleCategoryTableProps = {
  onCreateClick: () => void;
  onEditClick: (roleCategoryId: string) => void;
  onRoleClick: () => void;
};

const RoleCategoryTable = ({ onEditClick }: RoleCategoryTableProps) => {
  const [dropdownStates, setDropdownStates] = useState<{
    [key: number]: boolean;
  }>({});
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [debouncedSearchText, setDebouncedSearchText] = useState('');
  const [isDisableModalOpen, setIsDisableModalOpen] = useState(false);
  const [selectedRoleCategoryId, setSelectedRoleCategoryId] = useState<
    string | null
  >(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );

  const itemsPerPage = 10;

  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const searchInputRef = useRef<HTMLInputElement>(null);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const permissions = user?.permissions;

  const { tournamentId } = useTournament();

  const { data, isLoading, isError, isSuccess } =
    useGetRoleCategoriesByTournament(
      user?.role == 'Admin'
        ? {
            token,
            tournamentId: String(tournamentId),
            page: 1,
            limit: 10,
            search: debouncedSearchText,
            adminId: user?.user_id
          }
        : {
            token,
            tournamentId: String(tournamentId),
            page: 1,
            limit: 10,
            search: debouncedSearchText
          }
    );

  const {
    mutate: updateRoleCategoryStatus,
    isError: updateRoleError,
    isSuccess: updateRoleSuccess,
    error
  } = useUpdateRoleCategoryStatus();

  const {
    mutate: deleteRoleCategory,
    isError: deleteError,
    isSuccess: deleteSuccess
  } = useDeleteRoleCategory();

  const handleDeleteRoleCategory = () => {
    const id = selectedCategoryId;
    deleteRoleCategory({ token, roleCategoryId: String(id) });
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

  const handleDisable = () => {
    setIsDisableModalOpen(false);

    if (selectedRoleCategoryId !== null) {
      if (user?.role === 'Admin') {
        updateRoleCategoryStatus({
          token,
          roleCategoryId: selectedRoleCategoryId!,
          status: false,
          adminId: String(user?.user_id)
        });
      } else {
        updateRoleCategoryStatus({
          token,
          roleCategoryId: selectedRoleCategoryId!,
          status: false
        });
      }
    }
  };

  const handleEnable = (roleCategoryId: string) => {
    if (user?.role == 'Admin') {
      updateRoleCategoryStatus({
        token,
        roleCategoryId,
        status: true,
        adminId: String(user?.user_id)
      });
    } else {
      updateRoleCategoryStatus({
        token,
        roleCategoryId,
        status: true
      });
    }
  };

  const copyToClipboard = (link: string) => {
    if (!link) {
      toast.error('Please create a registration form for this role category.');
      return;
    }

    const fullLink = `${window.location.origin}/registration${link}`;
    navigator.clipboard
      .writeText(fullLink)
      .then(() => {
        toast.success('Link copied to clipboard!');
      })
      .catch((error) => {
        toast.error('Failed to copy the link. Please try again!');
        console.error('Clipboard copy failed', error);
      });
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
      toast.error(
        error instanceof Error
          ? error.message
          : 'Failed to update role category status.'
      );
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

  const openVerifyIdentityModal = (categoryId: number) => {
    setSelectedCategoryId(categoryId);
    setIsVerifyModalOpen(true);
  };

  const canChangeRoleCategoryStatus = (category: any) => {
    let canChange = false;

    if (category?.roleCategoryAdmins?.length > 0) {
      canChange = category?.roleCategoryAdmins?.some(
        (roleCategoryAdmin: any) => {
          return roleCategoryAdmin.user_id == user?.user_id;
        }
      );
    }
    return canChange;
  };

  return (
    <div className="w-full">
      {/* Search bar and buttons */}
      <div className="mb-6 flex justify-between md:flex-row md:items-center">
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
            <Link href="/dashboard/create-role-category">
              <Button className="text-xs md:text-sm">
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
        <Table>
          <TableHeaders
            headers={[
              { title: 'NAME', className: 'text-left w-[25%]' },
              { title: 'SUB-ROLE', className: 'text-left w-[30%]' },
              { title: 'FORM LINK', className: 'text-center w-[10%]' },
              { title: 'STATUS', className: 'text-center w-[15%]' },
              { title: '', className: 'text-right w-[5%]' }
            ]}
          />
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
                      className={`mx-auto size-5 cursor-pointer text-gray-600 ${
                        !category.form_link
                          ? 'cursor-not-allowed text-gray-400'
                          : ''
                      }`}
                    />
                  </td>
                  <td className="w-32 p-4 text-center">
                    <Badge variant={category.status ? 'secondary' : 'inactive'}>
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
                              {canChangeRoleCategoryStatus(category) && (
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
                              )}
                              {canChangeRoleCategoryStatus(category) && (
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
                                    {/* <BanIcon className="h-4 w-4" /> */}
                                    <Image
                                      src={enableDisable}
                                      alt=""
                                      className="h-4 w-4"
                                    />

                                    <span>Enable</span>
                                  </button>
                                </li>
                              )}
                              <li className="rounded-2xl hover:bg-gray-100">
                                <button
                                  onClick={() => {
                                    openVerifyIdentityModal(
                                      category.role_category_id
                                    );
                                    // handleDeleteRoleCategory(
                                    //   String(category.role_category_id)
                                    // );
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
        </Table>
      </div>

      {/* Disable Role Category Modal */}
      <DisableRoleCategoryModal
        handleSave={handleDisable}
        isModalOpen={isDisableModalOpen}
        closeModal={() => setIsDisableModalOpen(false)}
      />
      <VerifyIdentityModal
        isModalOpen={isVerifyModalOpen}
        closeModal={() => setIsVerifyModalOpen(false)}
        entityName="Role Category"
        onDelete={handleDeleteRoleCategory}
      />
    </div>
  );
};

export default RoleCategoryTable;
