/* eslint-disable max-lines */
'use client';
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
import { IAdminUser } from '@/interface/admin/getAllAdmins';
import { useDeleteAdminUser } from '@/react-query/hooks/admin/useDeleteAdmin';
import { useGetAllAdmins } from '@/react-query/hooks/admin/useGetAllAdmins';
import { useEnableDisableAdminUser } from '@/react-query/hooks/adminUser/useEnableDIsableAdmin';
import { formatDate } from '@/utils/formateDate';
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
import { useInviteAdmin } from '../../../react-query/hooks/admin/useInviteAdmin';

interface SupervisorManagmentTableProps {
  selectedSupervisor: any;
  onDetailClick: (admin: IAdminUser) => void;
}

const SupervisorManagmentTable = ({
  onDetailClick,
  selectedSupervisor
}: SupervisorManagmentTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [debouncedSearchText, setDebouncedSearchText] = useState(searchText);

  const limit = 10;

  const searchInputRef = useRef<HTMLInputElement>(null);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { tournamentId } = useTournament();

  const {
    mutate: deleteUser,
    isError: deleteError,
    isSuccess: deleteSuccess
  } = useDeleteAdminUser();

  const { data: adminsNew, error } = useGetAllAdmins({
    token,
    tournamentId: Number(tournamentId),
    page: currentPage,
    limit,
    search: debouncedSearchText
  });

  //debounce the search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

  const adminUsers = adminsNew?.adminUsers.data;

  const totalPages = Math.ceil((adminsNew?.adminUsers.total || 0) / limit);

  //move between the pagination
  const goToFirstPage = () => setCurrentPage(1);
  const goToPreviousPage = () =>
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  const goToNextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const goToLastPage = () => setCurrentPage(totalPages);

  const sortedAdmins = adminsNew?.adminUsers.data
    .slice()
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [isEnableModalOpen, setIsEnableModalOpen] = useState(false);
  const [isDisableModalOpen, setIsDisableModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  const handleEnableAdmin = (userId: number) => {
    setSelectedUserId(userId);
    setIsEnableModalOpen(true);
  };

  const handleDisableAdmin = (userId: number) => {
    setSelectedUserId(userId);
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

  useEffect(() => {
    if (error) {
      toast.error('Failed to fetch Admins.');
    }
  }, [error]);

  const {
    mutate: updateAdminStatus,
    isError,
    isSuccess
  } = useEnableDisableAdminUser({ token });

  const onConfirmEnable = () => {
    if (selectedUserId) {
      updateAdminStatus({ userId: selectedUserId, status: 'approved' });

      if (isSuccess) {
        toast.success('Admin enabled successfully.');
      }

      if (isError) {
        toast.error('Admin not enabled');
      }
      closeEnableModal();
    }
  };

  const onConfirmDisable = () => {
    if (selectedUserId) {
      updateAdminStatus({ userId: selectedUserId, status: 'pending' });

      if (isSuccess) {
        toast.success('Admin disabled successfully.');
      }

      if (isError) {
        toast.error('Admin not disabled');
      }
      closeDisableModal();
    }
  };

  const openVerifyIdentityModal = (userId: number) => {
    setSelectedUserId(userId);
    setIsVerifyModalOpen(true);
  };

  const closeVerifyIdentityModal = () => {
    setIsVerifyModalOpen(false);
  };

  const { isSuccess: inviteSuccess, isError: inviteError } = useInviteAdmin();

  useEffect(() => {
    if (inviteSuccess) {
      toast.success(
        `Invitation has been sent. Once fully registered, their account will be enabled and active.`
      );
    }

    if (inviteError) {
      toast.error(`Failed to send invitation. Please try again.`);
    }
  }, [inviteSuccess, inviteError]);

  const handleDeleteAdmin = () => {
    deleteUser({ token, userId: selectedUserId });
  };

  useEffect(() => {
    if (deleteError) {
      toast.error('Failed to delete admin.');
    }

    if (deleteSuccess) {
      toast.success('Delete admin successfully.');
    }
  }, [deleteError, deleteSuccess]);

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
                className={`rounded-full text-gray-600 ${
                  currentPage === 1 ? 'opacity-50' : ''
                }`}
              >
                <ChevronFirst className="size-5" />
              </button>
              <button
                onClick={goToPreviousPage}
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
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className={`rounded-full text-gray-600 ${
                  currentPage === totalPages ? 'opacity-50' : ''
                }`}
              >
                <ChevronRight className="size-5" />
              </button>
              <button
                onClick={goToLastPage}
                disabled={currentPage === totalPages}
                className={`rounded-full text-gray-600 ${
                  currentPage === totalPages ? 'opacity-50' : ''
                }`}
              >
                <ChevronLast className="size-5" />
              </button>
            </div>
          </div>
          <p className="text-black">
            {currentPage}-{totalPages} of {totalPages}
          </p>
        </div>

        <Table minWidth="60rem">
          <TableHeaders
            headers={[
              { title: <Checkbox />, className: 'text-left w-[1%]' },
              { title: 'Name.', className: 'text-left w-[20%]' },
              { title: 'Email Address', className: 'text-left w-[25%]' },
              { title: 'Role Categories', className: 'text-left w-[10%]' },
              { title: 'Created on', className: 'text-left w-[15%]' },
              { title: 'Status', className: 'text-center w-[10%]' },
              { title: '', className: 'text-right w-[1%]' }
            ]}
          />
          <tbody>
            {adminUsers && adminUsers.length > 0 ? (
              sortedAdmins?.map((Supervisor) => (
                <tr
                  key={Supervisor.user_id}
                  className={`border-t border-gray-300 hover:cursor-pointer hover:bg-gray-100 ${
                    selectedSupervisor?.user_id === Supervisor?.user_id
                      ? 'bg-gray-100'
                      : ''
                  }`}
                >
                  <td className="p-4" onClick={() => onDetailClick(Supervisor)}>
                    <Checkbox />
                  </td>
                  <td
                    className="p-4 text-black"
                    onClick={() => onDetailClick(Supervisor)}
                  >{`${Supervisor.first_name} ${Supervisor.last_name}`}</td>
                  <td
                    className="p-4 text-black"
                    onClick={() => onDetailClick(Supervisor)}
                  >
                    {Supervisor.email}
                  </td>
                  <td
                    className="p-4 text-black"
                    onClick={() => onDetailClick(Supervisor)}
                  >
                    {Supervisor.roleCategories.length}
                  </td>
                  <td
                    className="p-4 text-black"
                    onClick={() => onDetailClick(Supervisor)}
                  >
                    {formatDate(Supervisor.created_at)}
                  </td>
                  <td className="w-32 p-4 text-center">
                    <Badge
                      variant={
                        Supervisor.status === 'approved'
                          ? 'secondary'
                          : 'destructive'
                      }
                    >
                      {Supervisor.status.toUpperCase()}
                    </Badge>
                  </td>
                  <td className="relative p-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger className="outline-none">
                        <ThreeDot />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        {Supervisor.status !== 'invited' && (
                          <DropdownMenuItem
                            onClick={() =>
                              handleEnableAdmin(Supervisor.user_id)
                            }
                            className="flex items-center space-x-2"
                          >
                            <CheckCircle className="h-4 w-4" />
                            <span>Enable </span>
                          </DropdownMenuItem>
                        )}
                        {Supervisor.status !== 'invited' && (
                          <DropdownMenuItem
                            onClick={() =>
                              handleDisableAdmin(Supervisor.user_id)
                            }
                            className="flex items-center space-x-2"
                          >
                            <BanIcon className="h-4 w-4" />
                            <span>Disable </span>
                          </DropdownMenuItem>
                        )}

                        <DropdownMenuItem
                          onClick={() =>
                            openVerifyIdentityModal(Supervisor.user_id)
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
      </div>

      <VerifyIdentityModal
        isModalOpen={isVerifyModalOpen}
        closeModal={closeVerifyIdentityModal}
        entityName="Supervisor"
        onDelete={handleDeleteAdmin}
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
