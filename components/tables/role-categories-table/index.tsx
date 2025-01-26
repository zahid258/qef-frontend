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
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import DisableRoleCategoryModal from '@/components/modal/disable-role-catergory-modal';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import Spinner from '@/components/spinner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableHeaders } from '@/components/ui/table';
import ThreeDot from '@/components/ui/ThreeDot';
import { useTournament } from '@/context/TournamentContext';
import enableDisable from '@/public/enable-Disable.svg';
import { useDeleteRoleCategory } from '@/react-query/hooks/roleCategories/useDeleteRoleCategory';
import { useUpdateRoleCategoryStatus } from '@/react-query/hooks/roleCategories/useEnableDisableRoleCategory';
import { useGetRoleCategoriesByTournament } from '@/react-query/hooks/roleCategories/useGetAllRoleCategoriesForTournament';
import { hasPermission } from '@/utils/hasPermission';

type RoleCategoryTableProps = {
  onCreateClick: () => void;
  onEditClick: (roleCategoryId: string) => void;
  onRoleClick: () => void;
};

const RoleCategoryTable = ({ onEditClick }: RoleCategoryTableProps) => {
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
  const [pageSize, setPageSize] = useState(10);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const permissions = user?.permissions;

  const { tournamentId } = useTournament();

  const { data, isLoading } = useGetRoleCategoriesByTournament(
    user?.role == 'Admin'
      ? {
          token,
          tournamentId: String(tournamentId),
          page: currentPage,
          limit: pageSize,
          search: debouncedSearchText,
          adminId: user?.user_id
        }
      : {
          token,
          tournamentId: String(tournamentId),
          page: currentPage,
          limit: pageSize,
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

  const totalPages = data?.data?.totalPages || 1;
  const totalRoleCategories = data?.data?.totalItems || 0;

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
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
      .catch((error: any) => {
        const message =
          error?.message || 'Failed to copy the link. Please try again!';
        toast.error(message);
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

  const openVerifyIdentityModal = (categoryId: number) => {
    setSelectedCategoryId(categoryId);
    setIsVerifyModalOpen(true);
  };

  const canChangeRoleCategoryStatus = (category: any) => {
    let canChange = false;

    if (user?.role == 'Super Admin') {
      canChange = true;
    } else if (category?.roleCategoryAdmins?.length > 0) {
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
        <div className="mb-4 flex items-center justify-between">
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
            {[...Array(totalPages)].map((_, index) => {
              const pageNumber = index + 1;

              if (
                pageNumber === 1 ||
                pageNumber === totalPages ||
                (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
              ) {
                return (
                  <button
                    key={pageNumber}
                    onClick={() => setCurrentPage(pageNumber)}
                    className={`rounded-full px-4 py-2 ${
                      currentPage === pageNumber
                        ? 'bg-pink-100 text-gray-800'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {pageNumber}
                  </button>
                );
              } else if (
                (pageNumber === currentPage - 2 && pageNumber > 2) ||
                (pageNumber === currentPage + 2 && pageNumber < totalPages - 1)
              ) {
                return (
                  <span key={pageNumber} className="px-2 text-gray-600">
                    ...
                  </span>
                );
              }
              return null;
            })}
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

          <div className="flex gap-4">
            <div className="flex h-8 items-center">
              <span className="text-black">
                Role Categories {roleCategories.length} out of {totalRoleCategories}
              </span>
            </div>
            <p className="flex h-8 items-center text-black">
              page {currentPage} of {totalPages}
            </p>
            <div className="flex h-8 items-center gap-2">
              <span className="text-gray-600">Show</span>
              <Select
                value={String(pageSize)}
                onValueChange={(value) => {
                  setPageSize(Number(value));
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="h-8 w-[70px] border-gray-200 bg-white text-black">
                  <SelectValue placeholder="50" />
                </SelectTrigger>
                <SelectContent className="bg-white text-gray-900">
                  <SelectItem value="10" className="hover:bg-gray-100">
                    10
                  </SelectItem>
                  <SelectItem value="20" className="hover:bg-gray-100">
                    20
                  </SelectItem>
                  <SelectItem value="50" className="hover:bg-gray-100">
                    50
                  </SelectItem>
                  <SelectItem value="100" className="hover:bg-gray-100">
                    100
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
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
            ) : roleCategories.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">
                  No role categories found.
                </td>
              </tr>
            ) : (
              roleCategories.map((category) => (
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
                      <DropdownMenu>
                        <DropdownMenuTrigger className="outline-none">
                          <ThreeDot />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          {category?.status && (
                            <>
                              <DropdownMenuItem
                                onClick={() => {
                                  onEditClick(
                                    String(category.role_category_id)
                                  );
                                }}
                                className="flex items-center space-x-2"
                              >
                                <Edit className="h-4 w-4" />
                                <span>Edit</span>
                              </DropdownMenuItem>
                              {canChangeRoleCategoryStatus(category) && (
                                <DropdownMenuItem
                                  onClick={() => {
                                    setSelectedRoleCategoryId(
                                      String(category.role_category_id)
                                    );
                                    openDisableModal();
                                  }}
                                  className="flex items-center space-x-2"
                                >
                                  <BanIcon className="h-4 w-4" />
                                  <span>Disable</span>
                                </DropdownMenuItem>
                              )}
                            </>
                          )}
                          {!category?.status && (
                            <>
                              {canChangeRoleCategoryStatus(category) && (
                                <DropdownMenuItem
                                  onClick={() => {
                                    handleEnable(
                                      String(category.role_category_id)
                                    );
                                  }}
                                  className="flex items-center space-x-2"
                                >
                                  <Image
                                    src={enableDisable}
                                    alt=""
                                    className="h-4 w-4"
                                  />
                                  <span>Enable</span>
                                </DropdownMenuItem>
                              )}
                              {user?.role !== 'Admin' && (
                                <DropdownMenuItem
                                  onClick={() => {
                                    openVerifyIdentityModal(
                                      category.role_category_id
                                    );
                                  }}
                                  className="flex items-center space-x-2"
                                >
                                  <BanIcon className="h-4 w-4" />
                                  <span>Delete</span>
                                </DropdownMenuItem>
                              )}
                            </>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </Table>
        <div className="mt-4">
        <div className="mb-4 flex items-center justify-between">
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
            {[...Array(totalPages)].map((_, index) => {
              const pageNumber = index + 1;

              if (
                pageNumber === 1 ||
                pageNumber === totalPages ||
                (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
              ) {
                return (
                  <button
                    key={pageNumber}
                    onClick={() => setCurrentPage(pageNumber)}
                    className={`rounded-full px-4 py-2 ${
                      currentPage === pageNumber
                        ? 'bg-pink-100 text-gray-800'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {pageNumber}
                  </button>
                );
              } else if (
                (pageNumber === currentPage - 2 && pageNumber > 2) ||
                (pageNumber === currentPage + 2 && pageNumber < totalPages - 1)
              ) {
                return (
                  <span key={pageNumber} className="px-2 text-gray-600">
                    ...
                  </span>
                );
              }
              return null;
            })}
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

          <div className="flex gap-4">
            <div className="flex h-8 items-center">
              <span className="text-black">
                Role Categories {roleCategories.length} out of {totalRoleCategories}
              </span>
            </div>
            <p className="flex h-8 items-center text-black">
              page {currentPage} of {totalPages}
            </p>
            <div className="flex h-8 items-center gap-2">
              <span className="text-gray-600">Show</span>
              <Select
                value={String(pageSize)}
                onValueChange={(value) => {
                  setPageSize(Number(value));
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="h-8 w-[70px] border-gray-200 bg-white text-black">
                  <SelectValue placeholder="50" />
                </SelectTrigger>
                <SelectContent className="bg-white text-gray-900">
                  <SelectItem value="10" className="hover:bg-gray-100">
                    10
                  </SelectItem>
                  <SelectItem value="20" className="hover:bg-gray-100">
                    20
                  </SelectItem>
                  <SelectItem value="50" className="hover:bg-gray-100">
                    50
                  </SelectItem>
                  <SelectItem value="100" className="hover:bg-gray-100">
                    100
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        </div>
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
