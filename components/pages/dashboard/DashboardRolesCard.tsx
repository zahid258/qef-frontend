import { useEffect, useState } from 'react';
import { useGetUserCountStatusWise } from '@/react-query/hooks/roleCategories/useGetUserCountStatusWise';
import { cssSmallText } from '@/utils/CSS.util';

type RoleCategory = {
  role_category_id: number;
  eng_name: string;
};

type Props = {
  token: string;
  roleCategories?: {
    data: RoleCategory[];
  };
};

const DashboardRolesCard = ({ token, roleCategories }: Props) => {
  const [selectedCategory, setSelectedCategory] = useState<{
    id: number | null;
    name: string;
  }>({ id: null, name: 'Madic' });

  const { data: userCountStatusWise } = useGetUserCountStatusWise({
    token,
    roleId: selectedCategory.id
  });

  useEffect(() => {
    if (roleCategories?.data && roleCategories.data.length > 0) {
      const firstCategory = roleCategories.data[0];
      setSelectedCategory({
        id: firstCategory.role_category_id,
        name: firstCategory.eng_name
      });
    }
  }, [roleCategories]);

  const roleData = [userCountStatusWise?.data?.data].filter(Boolean)[0];

  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl bg-gray-100 p-4 text-black">
      <span className={cssSmallText}>People in Role Categories</span>

      <div className="grid h-[450px] w-full grid-cols-1 md:grid-cols-12 gap-4">
        {/* Left column: list of role categories */}
        <div className="selectscroll col-span-1 flex flex-col gap-4 overflow-y-auto rounded-[8px] bg-gray-200 p-4 sm:col-span-12 lg:col-span-5">
          {roleCategories?.data?.map((item, index) => (
            <div
              key={index}
              onClick={() => {
                setSelectedCategory({
                  id: item.role_category_id,
                  name: item.eng_name
                });
              }}
              className={`${
                selectedCategory.name === item.eng_name
                  ? 'bg-gray-300'
                  : 'bg-gray-100'
              } w-full cursor-pointer gap-2.5 rounded-[8px] p-4`}
            >
              <span>{item.eng_name}</span>
            </div>
          ))}
        </div>

        {/* Right column: funnel-like bars */}
        <div className="col-span-1 flex flex-col items-center justify-center gap-6 rounded-[8px] bg-gray-200 p-4 sm:col-span-12 lg:col-span-7">
          {roleData && (
            <div className="w-full flex flex-col items-center justify-center gap-6">
              {/* Registered Users (top bar - widest) */}
              <div className="flex w-full items-center">
                <div className="w-1/4 text-right pr-4">
                  <p className="text-[14px]">Registered People</p>
                </div>
                <div className="w-3/4 flex justify-center">
                  <div className="bg-darkmaroon text-white text-[32px] flex items-center justify-center rounded-xl p-4 w-[90%] max-w-full">
                    {roleData.total_users}
                  </div>
                </div>
              </div>

              {/* Pending Users (second bar) */}
              <div className="flex w-full items-center">
                <div className="w-1/4 text-right pr-4">
                  <p className="text-[14px]">Pending People</p>
                </div>
                <div className="w-3/4 flex justify-center">
                  <div className="bg-maroon text-white text-[32px] flex items-center justify-center rounded-xl p-4 w-[75%] max-w-full">
                    {roleData.pending_users}
                  </div>
                </div>
              </div>

              {/* Accepted Users (third bar) */}
              <div className="flex w-full items-center">
                <div className="w-1/4 text-right pr-4">
                  <p className="text-[14px]">Accepted People</p>
                </div>
                <div className="w-3/4 flex justify-center">
                  <div className="bg-maroon/30 text-black text-[32px] flex items-center justify-center rounded-xl p-4 w-[60%] max-w-full">
                    {roleData.accepted_users}
                  </div>
                </div>
              </div>

              {/* Badges Printed (fourth bar - narrowest) */}
              <div className="flex w-full items-center">
                <div className="w-1/4 text-right pr-4">
                  <p className="text-[14px]">Badges Printed</p>
                </div>
                <div className="w-3/4 flex justify-center">
                  <div className="bg-maroon/10 text-black text-[32px] flex items-center justify-center rounded-xl p-4 w-[45%] max-w-full">
                    {roleData.total_badges_printed}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardRolesCard;
