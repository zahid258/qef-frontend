'use client';
import { X } from 'lucide-react';
import React from 'react';
import { getTextColor } from '@/utils/access-zone-Text-color';
import TruncatedName from '@/utils/truncatedText';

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

      <div className="selectscroll flex max-h-screen flex-col gap-y-[10px] overflow-y-auto pr-3">
        {activeTournament.roleCategories.map((roleCategory: any) => {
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
              {roleCategory?.subRoleCategories.map((subRole: any) => (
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
                  <div className="flex max-w-full justify-between overflow-x-auto">
                    <div
                      className="scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 max-h-[100px] w-full cursor-grab overflow-y-auto active:cursor-grabbing"
                      onMouseDown={(e) => {
                        const ele = e.currentTarget;
                        const pos = { left: ele.scrollLeft, x: e.clientX };

                        const mouseMoveHandler = (e: MouseEvent) => {
                          const dx = e.clientX - pos.x;
                          ele.scrollLeft = pos.left - dx;
                        };

                        const mouseUpHandler = () => {
                          document.removeEventListener(
                            'mousemove',
                            mouseMoveHandler
                          );
                          document.removeEventListener(
                            'mouseup',
                            mouseUpHandler
                          );
                        };

                        document.addEventListener(
                          'mousemove',
                          mouseMoveHandler
                        );
                        document.addEventListener('mouseup', mouseUpHandler);
                      }}
                    >
                      <div className="flex flex-wrap gap-4 pb-2 pr-4">
                        {subRole?.AccessZones?.map((zone: any) => (
                          <div
                            key={zone.zone_id}
                            className="w-[120px] flex-shrink-0 rounded-sm border px-2 py-1 text-center text-xs font-normal uppercase"
                            style={{
                              backgroundColor:
                                zone.access_zone_color || '#FFFFFF',
                              color: getTextColor(
                                String(zone.access_zone_color || '#FFFFFF')
                              )
                            }}
                          >
                            <TruncatedName name={zone.name} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="pt-2 text-sm font-normal uppercase leading-normal text-black50">
                    Maximum Number of People
                  </p>
                  <p className="pt-2 text-sm font-normal uppercase leading-normal text-black">
                    {subRole.max_users || 0} People
                  </p>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-3">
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
                        Add People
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
                        View People
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default SupervisorSubRoleCategories;
