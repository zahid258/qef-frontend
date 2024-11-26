'use client';
import React from 'react';
import { X } from 'lucide-react';
import { useGetRoleCategoriesByTournament } from '@/react-query/hooks/roleCategories/useGetAllRoleCategoriesForTournament';
import { useSession } from 'next-auth/react';
import { CustomUser } from '@/auth.config';
import { supervisorITRoom } from '@/constants/supervisor';

interface SupervisorSubRoleCategoriesProps {
  onClose: () => void;
  activeTab: string;
  addUsers: (details: any) => void;
  viewUsers: (details: any) => void;
  activeTournament: any;
}

const SupervisorSubRoleCategories: React.FC<
  SupervisorSubRoleCategoriesProps
> = ({ onClose, addUsers, viewUsers, activeTournament }) => {
  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { data } =
    useGetRoleCategoriesByTournament({
      token,
      tournamentId: String(activeTournament.tournament_id),
      page: 1,
      limit: 10,
    });

  const roleCategories = data?.data?.data || [];

  return (
    <>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="pt-2 text-lg text-black">Sub-Role Categories</h2>
        <button onClick={onClose} className="focus:outline-none">
          <X className="text-gray-500" />
        </button>
      </div>

      <div className="flex flex-col gap-y-[10px] selectscroll max-h-screen pr-3 overflow-y-auto">
        {Object.entries(roleCategories).map(([key, roleCategory]: [string, any]) => {
          return (
            <div
              key={roleCategory.role_category_id}
              className="rounded-xl bg-white p-4 shadow-md"
            >
              {/* Role Category Details */}
              <div className="mb-4">
                <p className="text-sm font-normal uppercase leading-normal text-black50">
                  Role Category Name
                </p>
                <p className="pt-2 text-sm font-normal uppercase leading-normal text-black">
                  {roleCategory.eng_name || 'N/A'}
                </p>
              </div>

              {/* Sub-Role Categories */}
              <div
                className="mb-4 border-t pt-4"
              >
                <p className="text-sm font-normal uppercase leading-normal text-black50">
                  Sub-Role Category Name
                </p>
                <p className="pt-2 text-sm font-normal uppercase leading-normal text-black">
                  {roleCategory.arb_name || 'N/A'}
                </p>

                <p className="pt-2 text-sm font-normal uppercase leading-normal text-black50">
                  ASSIGNED ACCESS ZONES
                </p>
                {/* Access Zones */}
                <div className="flex items-center justify-start gap-2">
                  {supervisorITRoom.map((text, num) => {
                    const bgColor =
                      num === 0
                        ? 'bg-customCyan'
                        : num === 1
                          ? 'bg-customSlate'
                          : num === 2
                            ? 'bg-customGreen'
                            : 'bg-black50';
                    return (
                      <p
                        key={num}
                        className={`rounded-sm px-2 py-1 text-center text-xs font-normal uppercase leading-normal ${num === supervisorITRoom.length - 1
                          ? 'text-black'
                          : 'text-white'
                          } ${bgColor}`}
                      >
                        {text}
                      </p>
                    );
                  })}
                </div>

                <p className="pt-2 text-sm font-normal uppercase leading-normal text-black50">
                  Maximum Number of Users
                </p>
                <p className="pt-2 text-sm font-normal uppercase leading-normal text-black">
                  {roleCategory?.SubRoleCategories.length || 0} Users
                </p>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-3">
                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-3">
                    <button
                      className="text-maroon"
                      onClick={() =>
                        addUsers({
                          roleCategoryId: roleCategory?.role_category_id,
                          subRoleCategoryId: roleCategory?.SubRoleCategories
                        })
                      }
                    >
                      Add Users
                    </button>
                    <button
                      className="text-maroon"
                      onClick={() =>
                        viewUsers({
                          roleCategoryId: roleCategory.role_category_id,
                        })
                      }
                    >
                      View Users
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </>
  );
};

export default SupervisorSubRoleCategories;
