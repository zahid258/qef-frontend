/* eslint-disable max-lines */
'use client';
import {
  BanIcon,
  CheckCircle,
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  Search,
  Trash,
  X
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import DisableSupervisorModal from '@/components/modal/disable-supervisor-modal';
import EnableSupervisorModal from '@/components/modal/enable-supervisor-modal';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Table, TableHeaders } from '@/components/ui/table';
import ThreeDot from '@/components/ui/ThreeDot';
import { useTournament } from '@/context/TournamentContext';
import { formatDate } from '@/utils/formateDate';
import { useGetSupervisors } from '@/react-query/hooks/supervisor/useGetSupervisors';
import { useEnableSupervisor } from '@/react-query/hooks/supervisor/useEnableSupervisor';
import { useDisableSupervisor } from '@/react-query/hooks/supervisor/useDisableSupervisor';
import { useDeleteSupervisor } from '@/react-query/hooks/supervisor/useDeleteSupervisor';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

interface SupervisorManagmentTableProps {
  selectedSupervisor: any;
  onDetailClick: (supervisor: any) => void;
}

const SupervisorManagmentTable = ({
  onDetailClick,
  selectedSupervisor
}: SupervisorManagmentTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [debouncedSearchText, setDebouncedSearchText] = useState(searchText);
  const [pageSize, setPageSize] = useState(10);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { tournamentId } = useTournament();

  const { data: supervisorsData } = useGetSupervisors({
    token,
    tournamentId: String(tournamentId),
    page: currentPage,
    limit: pageSize,
    search: debouncedSearchText
  });

  const supervisors = supervisorsData?.data || [];

  //debounce the search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

  const totalSupervisors = supervisorsData?.total;
  const totalPages = Math.ceil((supervisorsData?.total || 0) / pageSize);

  //move between the pagination
  const goToFirstPage = () => setCurrentPage(1);
  const goToPreviousPage = () =>
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  const goToNextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const goToLastPage = () => setCurrentPage(totalPages);

  const sortedSupervisors = supervisors
    .slice()
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [isEnableModalOpen, setIsEnableModalOpen] = useState(false);
  const [isDisableModalOpen, setIsDisableModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  const { mutateAsync: enableSupervisor } = useEnableSupervisor({
    token
  });

  const { mutateAsync: disableSupervisor } = useDisableSupervisor({
    token
  });

  const { mutateAsync: deleteSupervisor } = useDeleteSupervisor({
    token
  });

  const handleEnableSupervisor = (supervisorId: number) => {
    setSelectedUserId(supervisorId);
    setIsEnableModalOpen(true);
  };

  const handleDisableSupervisor = (supervisorId: number) => {
    setSelectedUserId(supervisorId);
    setIsDisableModalOpen(true);
  };

  const closeEnableModal = () => {
    setIsEnableModalOpen(false);
    setSelectedUserId(null);
  };

  const closeDisableModal = () => {
    setIsDisableModalOpen(false);
    setSelectedUserId(null);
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

  const onConfirmEnable = async () => {
    if (selectedUserId) {
      try {
        await enableSupervisor(selectedUserId);
        toast.success('Supervisor enabled successfully.');
      } catch (error: any) {
        toast.error(error?.message);
      } finally {
        closeEnableModal();
      }
    }
  };

  const onConfirmDisable = async () => {
    if (selectedUserId) {
      try {
        await disableSupervisor(selectedUserId);
        toast.success('Supervisor disable successfully.');
      } catch (error: any) {
        toast.error(error?.message);
      } finally {
        closeDisableModal();
      }
    }
  };

  const openVerifyIdentityModal = (supervisorId: number) => {
    setSelectedUserId(supervisorId);
    setIsVerifyModalOpen(true);
  };

  const closeVerifyIdentityModal = () => {
    setIsVerifyModalOpen(false);
  };

  const handleDeleteSupervisor = async () => {
    try {
      await deleteSupervisor({
        supervisorId: Number(selectedUserId),
        tournamentId: Number(tournamentId)
      });
      toast.success('Supervisor deleted successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      closeDisableModal();
    }
  };

  return (
    <div>
      <div className="mb-4 flex flex-row justify-between md:flex-row md:items-center">
        <p className="text-xl font-normal text-black">Supervisor Management</p>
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
      </div>
      <div className="w-full rounded-xl bg-white p-5">
      <div className="flex items-center justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <button
                    onClick={goToFirstPage}
                    disabled={currentPage === 1}
                    className="rounded-full text-gray-600"
                  >
                    <ChevronFirst />
                  </button>
                  <button
                    onClick={goToPreviousPage}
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
                    onClick={goToNextPage}
                    disabled={currentPage === totalPages}
                    className="rounded-full text-gray-600"
                  >
                    <ChevronRight />
                  </button>
                  <button
                    onClick={goToLastPage}
                    disabled={currentPage === totalPages}
                    className="rounded-full text-gray-600"
                  >
                    <ChevronLast />
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-8 items-center">
                  <span className="text-black">
                    Supervisors {supervisors?.length} out of {totalSupervisors || 0}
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
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

        <div className="h-[92vh] overflow-auto">
          <Table minWidth="60rem">
            <TableHeaders
              headers={[
                { title: <Checkbox disabled />, className: 'text-left w-[1%]' },
                { title: 'Name.', className: 'text-left w-[20%]' },
                { title: 'Email Address', className: 'text-left w-[25%]' },
                { title: 'Role Categories', className: 'text-left w-[10%]' },
                { title: 'Created on', className: 'text-left w-[15%]' },
                { title: 'Status', className: 'text-center w-[10%]' },
                { title: '', className: 'text-right w-[1%]' }
              ]}
            />
            <tbody>
              {sortedSupervisors && sortedSupervisors.length > 0 ? (
                sortedSupervisors?.map((supervisor) => (
                  <tr
                    key={supervisor.user_id}
                    className={`border-t border-gray-300 hover:cursor-pointer hover:bg-gray-100 ${
                      selectedSupervisor?.user_id === supervisor?.user_id
                        ? 'bg-gray-100'
                        : ''
                    }`}
                  >
                    <td
                      className="p-4"
                      onClick={() => onDetailClick(supervisor)}
                    >
                      <Checkbox disabled />
                    </td>
                    <td
                      className="p-4 text-black"
                      onClick={() => onDetailClick(supervisor)}
                    >
                      {supervisor.name}
                    </td>
                    <td
                      className="p-4 text-black"
                      onClick={() => onDetailClick(supervisor)}
                    >
                      {supervisor.email}
                    </td>
                    <td
                      className="p-4 text-black"
                      onClick={() => onDetailClick(supervisor)}
                    >
                      {supervisor.role_categories
                        .map((category) => category.name)
                        .join(', ')}
                    </td>
                    <td
                      className="p-4 text-black"
                      onClick={() => onDetailClick(supervisor)}
                    >
                      {formatDate(supervisor.created_at)}
                    </td>
                    <td className="w-32 p-4 text-center">
                      {supervisor.status === 'approved' ? (
                        <Badge className="tealGreen-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#4DD4C340]">
                          {supervisor.status.toUpperCase()}
                        </Badge>
                      ) : supervisor.status === 'invited' ? (
                        <Badge className="golden-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#CF951740]">
                          {supervisor.status.toUpperCase()}
                        </Badge>
                      ) : supervisor.status === 'pending' ? (
                        <Badge className="golden-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-[#CF951740]">
                          {supervisor.status.toUpperCase()}
                        </Badge>
                      ) : supervisor.status === 'rejected' ? (
                        <Badge className="red-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-customRed">
                          {supervisor.status.toUpperCase()}
                        </Badge>
                      ) : supervisor.status === 'disabled' ? (
                        <Badge className="gray-style inline-block min-w-[120px] rounded-xl px-3 py-1 text-[14px] font-normal hover:!bg-customRed">
                          {supervisor.status.toUpperCase()}
                        </Badge>
                      ) : null}
                    </td>
                    <td className="relative p-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger className="outline-none">
                          <ThreeDot />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          {supervisor.status === 'disabled' && (
                            <DropdownMenuItem
                              onClick={() =>
                                handleEnableSupervisor(supervisor.user_id)
                              }
                              className="flex items-center space-x-2"
                            >
                              <CheckCircle className="h-4 w-4" />
                              <span>Enable</span>
                            </DropdownMenuItem>
                          )}
                          {supervisor.status !== 'disabled' &&
                            supervisor.status !== 'invited' && (
                              <DropdownMenuItem
                                onClick={() =>
                                  handleDisableSupervisor(supervisor.user_id)
                                }
                                className="flex items-center space-x-2"
                              >
                                <BanIcon className="h-4 w-4" />
                                <span>Disable</span>
                              </DropdownMenuItem>
                            )}
                          <DropdownMenuItem
                            onClick={() =>
                              openVerifyIdentityModal(supervisor.user_id)
                            }
                            className="flex items-center space-x-2"
                          >
                            <Trash className="h-4 w-4" />
                            <span>Delete</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-4 text-center text-gray-500">
                    No Supervisor found.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
          <div className="mt-4">
            <div className="flex items-center justify-between">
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
                    onClick={goToPreviousPage}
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
                    onClick={goToNextPage}
                    disabled={currentPage === totalPages}
                    className="rounded-full text-gray-600"
                  >
                    <ChevronRight />
                  </button>
                  <button
                    onClick={goToLastPage}
                    disabled={currentPage === totalPages}
                    className="rounded-full text-gray-600"
                  >
                    <ChevronLast />
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-8 items-center">
                  <span className="text-black">
                    Supervisors {supervisors?.length} out of {totalSupervisors || 0}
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
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <VerifyIdentityModal
        isModalOpen={isVerifyModalOpen}
        closeModal={closeVerifyIdentityModal}
        entityName="Supervisor"
        onDelete={handleDeleteSupervisor}
      />
      <EnableSupervisorModal
        isModalOpen={isEnableModalOpen}
        closeModal={closeEnableModal}
        onConfirm={onConfirmEnable}
      />
      <DisableSupervisorModal
        isModalOpen={isDisableModalOpen}
        closeModal={closeDisableModal}
        onConfirm={onConfirmDisable}
      />
    </div>
  );
};

export default SupervisorManagmentTable;
