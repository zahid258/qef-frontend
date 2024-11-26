'use client';
import React from 'react';
import { X } from 'lucide-react';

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
  return (
    <>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="pt-2 text-lg text-black">Sub-Role Categories</h2>
        <button onClick={onClose} className="focus:outline-none">
          <X className="text-gray-500" />
        </button>
      </div>

      <div className="flex flex-col gap-y-[10px]">
        {activeTournament.roleCategories?.map((roleCategory: any) => (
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
            {roleCategory.subRoleCategories.map((subRole: any) => (
              <div
                key={subRole.sub_role_category_id}
                className="mb-4 border-t pt-4"
              >
                <p className="text-sm font-normal uppercase leading-normal text-black50">
                  Sub-Role Category Name
                </p>
                <p className="pt-2 text-sm font-normal uppercase leading-normal text-black">
                  {subRole.eng_name || 'N/A'}
                </p>

                <p className="pt-2 text-sm font-normal uppercase leading-normal text-black50">
                  ASSIGNED ACCESS ZONES
                </p>
                {/* Access Zones */}
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {subRole.AccessZones.map((zone: any) => (
                    <div
                      key={zone.zone_id}
                      className="rounded-sm px-2 py-1 text-xs font-normal uppercase text-white"
                      style={{ backgroundColor: zone.access_zone_color }}
                    >
                      {zone.name}
                    </div>
                  ))}
                </div>

                <p className="pt-2 text-sm font-normal uppercase leading-normal text-black50">
                  Maximum Number of Users
                </p>
                <p className="pt-2 text-sm font-normal uppercase leading-normal text-black">
                  {subRole.max_users || 0} Users
                </p>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-3">
                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-3">
                    <button
                      className="text-maroon"
                      onClick={() =>
                        addUsers({
                          roleCategoryId: roleCategory.role_category_id,
                          subRoleCategoryId: subRole.sub_role_category_id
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
                          subRoleCategoryId: subRole.sub_role_category_id
                        })
                      }
                    >
                      View Users
                    </button>
                  </div>
                  {/* {btn.map((item, btnIndex) => (
                      <button
                        key={btnIndex}
                        className="text-maroon"
                        onClick={() => item.onclick([])}
                      >
                        {item.text}
                      </button>
                    ))} */}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
};

export default SupervisorSubRoleCategories;
