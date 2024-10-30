'use client';
import { CustomUser } from '@/auth.config';
import DisableAccessZoneModal from '@/components/modal/disable-access-zone-modal';
import EnableAccessZoneModal from '@/components/modal/enable-access-zone-modal';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useTournament } from '@/context/TournamentContext';
import { useDeleteAccessZone } from '@/react-query/hooks/accessZone/useDeleteAccessZone';
import { useEditAccessZone } from '@/react-query/hooks/accessZone/useEditAccessZone';
import { useUpdateAccessZoneStatus } from '@/react-query/hooks/accessZone/useEnableDisableAccessZone';
import { useGetAllAccessZones } from '@/react-query/hooks/accessZone/useGetAllAccessZone';
import {
  BanIcon,
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  Edit,
  Search,
  X
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

type AccessZoneTableProps = {
  onCreateClick: () => void;
  onEditClick: (zone: any) => void;
};

const AccessZoneTable = ({
  onEditClick,
  onCreateClick
}: AccessZoneTableProps) => {
  const [dropdownStates, setDropdownStates] = useState<{
    [key: number]: boolean;
  }>({});
  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [debouncedSearchText, setDebouncedSearchText] = useState('');
  const [isDisableModalOpen, setIsDisableModalOpen] = useState(false);
  const [isEnableModalOpen, setIsEnableModalOpen] = useState(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [selectedZoneId, setSelectedZoneId] = useState<number | null>(null);
  const [selectedZoneStatus, setSelectedZoneStatus] = useState<string | null>(
    null
  );
  const [currentPage, setCurrentPage] = useState(1);

  const { tournamentId } = useTournament();
  const itemsPerPage = 10; // Number of items per page

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { data, isLoading, isError, error, isSuccess } = useGetAllAccessZones({
    token,
    tournamentId: tournamentId?.toString() || '',
    page: 1,
    limit: 10,
    name: debouncedSearchText
  });

  const {
    mutate: mutateStatus,
    isSuccess: statusSuccess,
    isError: statusError
  } = useUpdateAccessZoneStatus({
    token,
    zoneId: String(selectedZoneId),
    status: selectedZoneStatus || ''
  });

  const {
    mutate: deleteZone,
    isSuccess: deleteSuccess,
    isError: deleteError,
    isPending: isDeleting
  } = useDeleteAccessZone();

  const handleDeleteAccessZone = () => {
    const id = selectedZoneId;
    deleteZone({ token, zoneId: String(id) });
  };

  useEffect(() => {
    if (deleteError) {
      toast.error('Failed to delete access zone.');
    }

    if (deleteSuccess) {
      toast.success('Access zone deleted successfully.');
    }
  }, [deleteSuccess, deleteError]);

  const totalPages = Math.ceil(
    (data?.accessZones.accessZones.length || 0) / itemsPerPage
  );

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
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

  const toggleSearch = () => {
    setSearchActive((prev) => !prev);
    setSearchText('');

    if (!searchActive) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 0);
    }
  };

  const openDisableModal = (zoneId: number) => {
    setSelectedZoneId(zoneId);
    setSelectedZoneStatus('in-active');
    setIsDisableModalOpen(true);
  };

  const openEnableModal = (zoneId: number) => {
    setSelectedZoneId(zoneId);
    setSelectedZoneStatus('active');
    setIsEnableModalOpen(true);
  };

  const handleToggleStatus = () => {
    if (selectedZoneId && selectedZoneStatus) {
      mutateStatus({
        token,
        zoneId: String(selectedZoneId),
        status: selectedZoneStatus
      });
    }
  };

  const openVerifyIdentityModal = (zoneId: number) => {
    setSelectedZoneId(zoneId);
    setIsVerifyModalOpen(true);
  };

  const {
    mutate: mutateAccessZone,
    isPending,
    isError: accessZoneError,
    isSuccess: accessZoneSuccess
  } = useEditAccessZone();

  const handleCheckboxChange = (index: number) => {
    const zone = data?.accessZones.accessZones[index];
    if (zone) {
      const newProtectedStatus = !zone.is_protected;
      mutateAccessZone({
        token,
        id: String(zone.zone_id),
        tournamentId: String(zone.tournament_id),
        name: zone.name,
        abbreviation: zone.abbreviation,
        isProtected: newProtectedStatus,
        color: zone.access_zone_color || ''
      });
    }
  };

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
      toast.error('Failed to get access zones.');
    }

    if (isSuccess) {
      toast.success('Fetch access zones successfully.');
    }
  }, [isError, isSuccess]);

  useEffect(() => {
    if (statusSuccess) {
      toast.success('Access zone status updated successfully.');
      setIsDisableModalOpen(false);
      setIsEnableModalOpen(false);
    }

    if (statusError) {
      toast.error('Failed to update access zone status.');
      setIsDisableModalOpen(false);
      setIsEnableModalOpen(false);
    }
  }, [statusSuccess, statusError]);

  useEffect(() => {
    if (accessZoneError) {
      toast.error('Failed to update access zone protected status.');
    }

    if (accessZoneSuccess) {
      toast.success('Access zone protected status updated successfully.');
    }
  }, [accessZoneError, accessZoneSuccess]);

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between md:flex-row md:items-center">
        <p className="text-xl font-normal text-black">Access Zones</p>
        <div className="flex items-center space-x-4">
          {searchActive && (
            <input
              ref={searchInputRef}
              type="text"
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
              }}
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
          <Button
            onClick={onCreateClick}
            className="bg-maroon text-xs text-white md:text-sm"
          >
            Create Access Zone
          </Button>
        </div>
      </div>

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
        <div className="mt-6 rounded-xl border border-gray-300 bg-white">
          <table className="w-full bg-white">
            <thead>
              <tr className="font-medium uppercase text-gray-400">
                <th className="p-4 text-left">ICON</th>
                <th className="p-4 text-left">ABRV</th>
                <th className="p-4 text-left">NAME</th>
                <th className="w-44 p-4 text-center">PROTECTED ZONE</th>
                <th className="w-32 p-4 text-center">STATUS</th>
                <th className="p-4 text-right"></th>
              </tr>
            </thead>
            <tbody>
              {data?.accessZones.accessZones.length ? (
                data.accessZones.accessZones
                  .sort(
                    (a, b) =>
                      new Date(b.created_at).getTime() -
                      new Date(a.created_at).getTime()
                  )
                  .map((zone, index) => (
                    <tr key={zone.zone_id} className="border-t border-gray-300">
                      <td className="p-4 text-black">
                        {zone.icon ? (
                          <>
                            <img
                              src={`http://localhost:3001/uploads/icon-1730102202700-453791557.jpg`}
                              alt="Zone Icon"
                              className="rounded-full object-cover"
                            />
                          </>
                        ) : (
                          'N/A'
                        )}
                      </td>
                      <td className="p-4 text-black">{zone.abbreviation}</td>
                      <td className="p-4 text-black">{zone.name}</td>
                      <td className="w-32 p-4 text-center">
                        <td className="w-32 p-4 text-center">
                          <Checkbox
                            checked={zone.is_protected}
                            onCheckedChange={() => handleCheckboxChange(index)}
                          />
                        </td>
                      </td>
                      <td className="w-32 p-4 text-center">
                        <Badge
                          variant={
                            zone.status === 'active' ? 'active' : 'inactive'
                          }
                        >
                          {zone.status}
                        </Badge>
                      </td>
                      <td className="relative p-4 text-right">
                        <div ref={(ref) => (dropdownRefs.current[index] = ref)}>
                          <button
                            className="flex h-10 w-10 items-start justify-center rounded-lg border-2 border-gray-700 text-xl font-bold text-gray-700 focus:outline-none"
                            onClick={() => toggleDropdown(index)}
                          >
                            <span className="text-xl font-bold">...</span>
                          </button>
                          {dropdownStates[index] && (
                            <div className="absolute right-0 z-10 mt-2 w-48 rounded-2xl border border-gray-300 bg-white shadow-md">
                              <ul className="flex flex-col">
                                <li className="hover:bg-gray-100">
                                  <button
                                    onClick={() => {
                                      onEditClick(zone);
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
                                      openEnableModal(zone.zone_id);
                                      closeAllDropdowns();
                                    }}
                                    className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                                  >
                                    <Edit className="h-4 w-4" />
                                    <span>Enable</span>
                                  </button>
                                </li>
                                <li className="hover:bg-gray-100">
                                  <button
                                    onClick={() => {
                                      openDisableModal(zone.zone_id);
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
                                      openVerifyIdentityModal(zone.zone_id);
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
                    </tr>
                  ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-4 text-center text-gray-500">
                    No Access Zones found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DisableAccessZoneModal
        handleSave={handleToggleStatus}
        isModalOpen={isDisableModalOpen}
        closeModal={() => setIsDisableModalOpen(false)}
        zoneId={selectedZoneId}
      />
      <EnableAccessZoneModal
        handleSave={handleToggleStatus}
        isModalOpen={isEnableModalOpen}
        closeModal={() => setIsEnableModalOpen(false)}
        zoneId={selectedZoneId}
      />
      <VerifyIdentityModal
        isModalOpen={isVerifyModalOpen}
        closeModal={() => setIsVerifyModalOpen(false)}
        entityName="Access Zone"
        onDelete={handleDeleteAccessZone}
      />
    </div>
  );
};

export default AccessZoneTable;
