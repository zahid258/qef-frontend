'use client';
import DisableAccessZoneModal from '@/components/modal/disable-access-zone-modal';
import EnableAccessZoneModal from '@/components/modal/enable-access-zone-modal';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { BanIcon, Edit, MoreHorizontal, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

const staticAccessZones = [
  {
    icon: 'infinity', // Add the corresponding icon classes or paths
    abbreviation: 'INF',
    name: 'Infinity',
    protected: true,
    status: 'Active'
  },
  {
    icon: 'vip',
    abbreviation: 'VIP',
    name: 'VIP Room',
    protected: true,
    status: 'Active'
  },
  {
    icon: 'm',
    abbreviation: 'M',
    name: 'Media Lounge',
    protected: false,
    status: 'Active'
  },
  {
    icon: 'sec',
    abbreviation: 'SEC',
    name: 'Security Room',
    protected: true,
    status: 'Active'
  },
  {
    icon: 'ser',
    abbreviation: 'SER',
    name: 'Server Room',
    protected: true,
    status: 'Active'
  },
  {
    icon: 'pad',
    abbreviation: 'PAD',
    name: 'Paddock',
    protected: false,
    status: 'Active'
  },
  {
    icon: 'stbl',
    abbreviation: 'STBL',
    name: 'Stables',
    protected: false,
    status: 'Active'
  },
  {
    icon: 'vet',
    abbreviation: 'VET',
    name: 'Veterinarian',
    protected: false,
    status: 'Active'
  },
  {
    icon: 'cafe',
    abbreviation: 'CAFE',
    name: 'Cafeteria',
    protected: false,
    status: 'Active'
  },
  {
    icon: 'mx',
    abbreviation: 'MX',
    name: 'Massage Room',
    protected: false,
    status: 'Active'
  }
];

type AccessZoneTableProps = {
  onCreateClick: () => void;
  onEditClick: () => void;
};

const AccessZoneTable = ({
  onEditClick,
  onCreateClick
}: AccessZoneTableProps) => {
  const [dropdownStates, setDropdownStates] = useState<{
    [key: number]: boolean;
  }>({});
  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isDisableModalOpen, setIsDisableModalOpen] = useState(false);
  const [isEnableModalOpen, setIsEnableModalOpen] = useState(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);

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
  };

  const openDisableModal = () => {
    setIsDisableModalOpen(true);
  };

  const openEnableModal = () => {
    setIsEnableModalOpen(true);
  };

  const handleDisable = () => {
    setIsDisableModalOpen(false);
    toast.success(
      'The Access Zone was successfully disabled. All Users with access to this zone have been revoked.'
    );
  };

  const handleEnable = () => {
    setIsEnableModalOpen(false);
    toast.success(
      'The Access Zone was successfully enabled. You can now assign Role Categories, Sub-Role Categories, and Users to it.'
    );
  };

  const openVerifyIdentityModal = () => {
    setIsVerifyModalOpen(true);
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

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between md:flex-row md:items-center">
        <p className="text-xl font-normal text-black">Access Zones</p>
        <div className="flex items-center space-x-4">
          {searchActive && (
            <input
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
                ? 'bg-red-600 text-white'
                : 'bg-transparent text-gray-500'
            }`}
          >
            {searchActive ? <X /> : <Search />}
          </button>
          <Button
            onClick={onCreateClick}
            className="bg-red-600 text-xs text-white md:text-sm"
          >
            Create Access Zone
          </Button>
        </div>
      </div>
      <div className="w-full rounded-xl bg-white p-5">
        <div className="mt-6 overflow-x-auto rounded-xl border border-gray-300 bg-white">
          <table className="w-full bg-white">
            <thead>
              <tr className="font-medium uppercase text-gray-400">
                <th className="p-4 text-left">Icon</th>
                <th className="p-4 text-left">Abrv.</th>
                <th className="p-4 text-left">Name</th>
                <th className="w-32 p-4 text-center">Prot.Zone</th>
                <th className="w-32 p-4 text-center">Status</th>
                <th className="p-4 text-right"></th>
              </tr>
            </thead>
            <tbody>
              {staticAccessZones.map((zone, index) => (
                <tr key={index} className="border-t border-gray-300">
                  <td className="p-4 text-black">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200">
                      {/* Placeholder for icons, you can replace this div with actual icons */}
                      {zone.icon.toUpperCase().slice(0, 1)}
                    </div>
                  </td>
                  <td className="p-4 text-black">{zone.abbreviation}</td>
                  <td className="p-4 text-black">{zone.name}</td>
                  <td className="w-32 p-4 text-center">
                    <Checkbox checked={zone.protected} />
                  </td>
                  <td className="w-32 p-4 text-center">
                    <Badge variant="secondary">{zone.status}</Badge>
                  </td>
                  <td className="p-4 text-right">
                    <div ref={(ref) => (dropdownRefs.current[index] = ref)}>
                      <button
                        className="rounded-full"
                        onClick={() => toggleDropdown(index)}
                      >
                        <MoreHorizontal className="h-4 w-4 text-black" />
                      </button>
                      {dropdownStates[index] && (
                        <div className="absolute right-0 mt-2 w-48 rounded-lg border border-gray-300 bg-white shadow-md">
                          <ul className="flex flex-col">
                            <li className="hover:bg-gray-100">
                              <button
                                onClick={() => {
                                  onEditClick();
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
                                  openEnableModal();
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
                                  openVerifyIdentityModal();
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
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <DisableAccessZoneModal
        handleSave={handleDisable}
        isModalOpen={isDisableModalOpen}
        closeModal={() => setIsDisableModalOpen(false)}
      />
      <VerifyIdentityModal
        isModalOpen={isVerifyModalOpen}
        closeModal={() => setIsVerifyModalOpen(false)}
      />
      <EnableAccessZoneModal
        handleSave={handleEnable}
        isModalOpen={isEnableModalOpen}
        closeModal={() => setIsEnableModalOpen(false)}
      />
    </div>
  );
};

export default AccessZoneTable;
