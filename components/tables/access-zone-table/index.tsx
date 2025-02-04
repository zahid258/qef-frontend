/* eslint-disable max-lines */
'use client';
import {
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  Search,
  X
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import DisableAccessZoneModal from '@/components/modal/disable-access-zone-modal';
import EnableAccessZoneModal from '@/components/modal/enable-access-zone-modal';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Table, TableHeaders } from '@/components/ui/table';
import { useTournament } from '@/context/TournamentContext';
import { useDeleteAccessZone } from '@/react-query/hooks/accessZone/useDeleteAccessZone';
import { useUpdateAccessZoneStatus } from '@/react-query/hooks/accessZone/useEnableDisableAccessZone';
import { useGetAllAccessZones } from '@/react-query/hooks/accessZone/useGetAllAccessZone';
import { getTextColor } from '@/utils/access-zone-Text-color';
import { hasPermission } from '@/utils/hasPermission';
import AccessZoneTableDropdown from './AccessZoneTableDropdown';

type AccessZoneTableProps = {
  onCreateClick: () => void;
  editingZoneId?: any;
  onEditClick: (zone: any) => void;
};

const AccessZoneTable = ({
  onEditClick,
  onCreateClick,
  editingZoneId
}: AccessZoneTableProps) => {
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isDisableModalOpen, setIsDisableModalOpen] = useState(false);
  const [isEnableModalOpen, setIsEnableModalOpen] = useState(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [selectedZoneId, setSelectedZoneId] = useState<number | null>(null);
  const [selectedZoneStatus, setSelectedZoneStatus] = useState<string | null>(
    null
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const { tournamentId } = useTournament();

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;
  const permissions = user?.permissions;

  const { data } = useGetAllAccessZones({
    token,
    tournamentId: tournamentId?.toString() || '',
    page: currentPage,
    limit: pageSize,
    name: searchText
  });

  const allAccessZonesData = useGetAllAccessZones({
    token,
    tournamentId: tournamentId?.toString() || '',
    page: currentPage,
    limit: 100,
    name: searchText
  });

  const activeZoneCount =
    allAccessZonesData?.data?.accessZones.accessZones.filter(
      (zone: { status: string }) => zone.status === 'active'
    ).length || 0;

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
    isError: deleteError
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

  const totalAccessZones = data?.accessZones.totalItems || 0;
  const totalPages = data?.accessZones.totalPages || 1;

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

  const openDisableModal = (zoneId: number) => {
    setSelectedZoneId(zoneId);
    setSelectedZoneStatus('in-active');
    setIsDisableModalOpen(true);
  };

  const openEnableModal = (zoneId: number) => {
    if (activeZoneCount >= 15) {
      toast.error('Maximum limit of 15 active access zones reached.');
      return;
    }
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

  const handleCreateClick = () => {
    if (activeZoneCount >= 15) {
      toast.error('Maximum limit of 15 active access zones reached.');
      return;
    }
    onCreateClick();
  };

  return (
    <>
      <div className="mb-6 flex justify-between md:flex-row md:items-center">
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
          {hasPermission(permissions, ['Create Access Zone']) && (
            <Button onClick={handleCreateClick} className="text-xs md:text-sm">
              Create Access Zone
            </Button>
          )}
        </div>
      </div>

      <div className="min-h-[92vh] rounded-xl bg-charcoal p-5">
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
                Access Zones {data?.accessZones.accessZones.length} out of{' '}
                {totalAccessZones}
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

        <Table>
          <TableHeaders
            headers={[
              { title: 'ICON', className: 'text-left w-[10%]' },
              { title: 'ABRV', className: 'text-left w-[20%]' },
              { title: 'NAME', className: 'text-left w-[30%]' },
              { title: 'PROTECTED ZONE', className: 'text-center w-[15%]' },
              { title: 'STATUS', className: 'text-center w-[15%]' },
              { title: '', className: 'w-[5%]' }
            ]}
          />
          <tbody>
            {data?.accessZones.accessZones.length ? (
              data.accessZones.accessZones.map((zone) => (
                <tr
                  key={zone.zone_id}
                  className={`border border-b ${
                    editingZoneId === zone.zone_id ? 'bg-gray-100 ' : ''
                  }`}
                >
                  <td className="h-8 w-8 p-4 text-black">
                    {zone.name === 'Infinity' ? (
                      <div className="flex h-[50px] w-[50px] items-center justify-center rounded-lg bg-gray-500">
                        <Image
                          src="/infinity.svg"
                          alt="Infinity"
                          width={30}
                          height={30}
                          className="h-[30px] w-[30px] text-white brightness-0 invert"
                        />
                      </div>
                    ) : zone.icon && zone.icon !== 'null' ? (
                      <div className="relative inline-block">
                        <Image
                          src={zone.icon}
                          alt="Zone Icon"
                          width={50}
                          height={50}
                          className="h-[50px] w-[50px] rounded-lg object-contain"
                        />
                        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-sm font-semibold">
                          <span
                            className="absolute inset-0 rounded px-1"
                            style={{
                              backgroundColor:
                                getTextColor(
                                  String(zone.access_zone_color || '#FFFFFF')
                                ) === '#FFFFFF'
                                  ? 'rgba(0, 0, 0, 0.4)'
                                  : 'rgba(255, 255, 255, 0.4)'
                            }}
                          />
                          <span
                            className="relative px-1"
                            style={{
                              color: getTextColor(
                                String(zone.access_zone_color || '#FFFFFF')
                              ),
                              textShadow: '0px 0px 2px rgba(0,0,0,0.3)'
                            }}
                          >
                            {zone.abbreviation?.length > 6
                              ? `${zone.abbreviation.slice(0, 6)}`
                              : zone.abbreviation}
                          </span>
                        </span>
                      </div>
                    ) : (
                      <div
                        className="flex h-[50px] w-[50px] flex-col items-center justify-center gap-1 rounded-lg "
                        style={{
                          backgroundColor: zone.access_zone_color || '#FFFFFF'
                        }}
                      >
                        <span
                          className="whitespace-nowrap text-sm"
                          style={{
                            color: getTextColor(
                              String(zone.access_zone_color || '#FFFFFF')
                            )
                          }}
                        >
                          {zone.abbreviation?.length > 6
                            ? `${zone.abbreviation.slice(0, 6)}`
                            : zone.abbreviation}
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="p-4 text-black">{zone.abbreviation}</td>
                  <td className="p-4 text-black">{zone.name}</td>
                  <td className="w-32 p-4 text-center">
                    <Checkbox
                      checked={zone.is_protected}
                      onCheckedChange={() => {}}
                      disabled={true}
                    />
                  </td>
                  <td className="w-32 p-4 text-center">
                    <Badge
                      className="capitalize"
                      variant={
                        zone.status === 'infinity'
                          ? 'infinity'
                          : zone.status === 'active'
                          ? 'active'
                          : 'inactive'
                      }
                    >
                      {zone.status}
                    </Badge>
                  </td>
                  {hasPermission(permissions, [
                    'Update Access Zone',
                    'Delete Access Zone',
                    'Enable Disable Access Zone',
                    'Update Access Zone'
                  ]) &&
                    zone.status !== 'infinity' && (
                      <td className="relative p-4 text-right">
                        <AccessZoneTableDropdown
                          showDelete={zone?.status !== 'active'}
                          onEditClick={() => onEditClick(zone)}
                          openEnableModal={() => openEnableModal(zone.zone_id)}
                          openDisableModal={() =>
                            openDisableModal(zone.zone_id)
                          }
                          openVerifyIdentityModal={() =>
                            openVerifyIdentityModal(zone.zone_id)
                          }
                          zone={zone}
                        />
                      </td>
                    )}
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
                  (pageNumber >= currentPage - 1 &&
                    pageNumber <= currentPage + 1)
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
                  (pageNumber === currentPage + 2 &&
                    pageNumber < totalPages - 1)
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
                  Access Zones {data?.accessZones.accessZones.length} out of{' '}
                  {totalAccessZones}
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
    </>
  );
};

export default AccessZoneTable;
