'use client';
import DisableRoleCategoryModal from '@/components/modal/disable-role-catergory-modal';
import VerifyIdentityModal from '@/components/modal/verify-identity-modal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BanIcon, Copy, Edit, Search, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

const staticRoleCategories = [
  {
    name: 'Media',
    subRole: 'Press, TV',
    formLink: '/media/form',
    status: 'Active'
  },
  {
    name: 'Security',
    subRole: 'Guards, Cameras',
    formLink: '/security/form',
    status: 'Active'
  },
  {
    name: 'Catering',
    subRole: 'Food, Service',
    formLink: '/catering/form',
    status: 'Inactive'
  },
  {
    name: 'Logistics',
    subRole: 'Transport, Supplies',
    formLink: '/logistics/form',
    status: 'Active'
  }
];

type RoleCategoryTableProps = {
  onCreateClick: () => void;
  onEditClick: () => void;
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
  const [roleCategories, setRoleCategories] = useState(staticRoleCategories);
  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const [searchActive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isDisableModalOpen, setIsDisableModalOpen] = useState(false);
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

  const openVerifyIdentifyModal = () => {
    setIsVerifyModalOpen(true);
  };

  const handleDisable = () => {
    setIsDisableModalOpen(false);
    toast.success('The Role Category was successfully disabled.');
  };

  const copyToClipboard = (link: string) => {
    navigator.clipboard.writeText(link);
    toast.success('Link copied to clipboard!');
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
        <p className="text-xl font-normal text-black">Role Categories</p>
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
          <Link href={'/dashboard/create-role-category'}>
            <Button className="bg-red-600 text-xs text-white md:text-sm">
              Create Role Category
            </Button>
          </Link>
        </div>
      </div>
      <div className="w-full rounded-xl bg-white p-5">
        <div className="mt-6 overflow-x-auto rounded-xl border border-gray-300 bg-white">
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
              {roleCategories.map((category, index) => (
                <tr
                  onClick={onRoleClick}
                  key={index}
                  className="border-t border-gray-300 hover:cursor-pointer hover:bg-gray-200"
                >
                  <td className="p-4 text-black">{category.name}</td>
                  <td className="p-4 text-black">{category.subRole}</td>
                  <td className="p-4 text-center text-black">
                    <Copy
                      onClick={() => copyToClipboard(category.formLink)}
                      className="size-5 cursor-pointer text-gray-600"
                    />
                  </td>
                  <td className="w-32 p-4 text-center">
                    <Badge
                      variant={
                        category.status === 'Active' ? 'secondary' : 'inactive'
                      }
                    >
                      {category.status}
                    </Badge>
                  </td>
                  <td className="relative p-4 text-right">
                    <div ref={(ref) => (dropdownRefs.current[index] = ref)}>
                      <button
                        className="flex h-10 w-10 items-start justify-center rounded-lg border-2 border-gray-700 text-xl font-bold text-gray-700 focus:outline-none"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleDropdown(index);
                        }}
                      >
                        <span className="text-xl font-bold">...</span>
                      </button>

                      {dropdownStates[index] && (
                        <div className="absolute right-0 z-10 mt-2 w-48 rounded-2xl border border-gray-300 bg-white shadow-md">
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
                                  onEditClick();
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
                                  openVerifyIdentifyModal();
                                  closeAllDropdowns();
                                }}
                                className="flex w-full items-center justify-start space-x-2 p-2 text-left text-gray-600"
                              >
                                <Edit className="h-4 w-4" />
                                <span>Delete</span>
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
      <DisableRoleCategoryModal
        handleSave={handleDisable}
        isModalOpen={isDisableModalOpen}
        closeModal={() => setIsDisableModalOpen(false)}
      />
      <VerifyIdentityModal
        entityName="Role Category"
        isModalOpen={isVerifyModalOpen}
        closeModal={() => setIsVerifyModalOpen(false)}
      />
    </div>
  );
};

export default RoleCategoryTable;
