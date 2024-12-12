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
  const [activeCategory, setActiveCategory] = useState('Madic');
  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);

  const { data: userCountStatusWise } = useGetUserCountStatusWise({
    token,
    roleId: activeCategoryId
  });

  useEffect(() => {
    if (roleCategories?.data) {
      if (roleCategories?.data?.length >= 1) {
        setActiveCategoryId(roleCategories?.data?.[0]?.role_category_id);
        setActiveCategory(roleCategories?.data?.[0]?.eng_name);
      }
    }
  }, [roleCategories]);

  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl bg-gray-100 p-4 text-black">
      <span className={cssSmallText}>People in Role Categories</span>

      <div className="grid h-[450px] w-full grid-cols-1 justify-between gap-4 md:grid-cols-12">
        <div className="selectscroll col-span-1 flex flex-col gap-4 overflow-y-auto rounded-[8px] bg-gray-200 p-4 sm:col-span-12 lg:col-span-5">
          {roleCategories?.data.map((item, index) => (
            <div
              key={index}
              onClick={() => {
                setActiveCategoryId(item.role_category_id);
                setActiveCategory(item.eng_name);
              }}
              className={` ${
                activeCategory === item.eng_name ? 'bg-gray-300' : 'bg-gray-100'
              } w-full cursor-pointer gap-2.5 rounded-[8px] p-4`}
            >
              <span>{item.eng_name}</span>
            </div>
          ))}
        </div>

        <div className="col-span-1 flex flex-col gap-4 rounded-[8px] bg-gray-200 p-4 sm:col-span-12 lg:col-span-7">
          {userCountStatusWise?.data?.map((stat: any, index: number) => (
            <div key={index} className="flex items-center justify-center gap-3">
              <p className="text-center text-[14px]">{stat?.eng_name}</p>
              <div
                className={`flex ${
                  stat?.total_user ?? 0
                } items-center justify-center bg-darkmaroon p-4 ${
                  stat?.total_user ?? 0
                } w-full rounded-xl`}
              >
                <span className="text-[32px] text-white">
                  {stat?.total_user}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardRolesCard;
