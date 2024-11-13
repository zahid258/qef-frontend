import React from 'react';
import { IUser } from '@/interface/role-categories/getRoleCategories';

interface BadgePreviewConstantProps {
  user?: IUser;
  previewImage?: string;
}

const BadgePreviewConstant = React.forwardRef<
  HTMLDivElement,
  BadgePreviewConstantProps
>(({ user, previewImage }) => {
  const defaultUser = {
    name: 'DEMETRIA VIRGOE',
    supervisor: 'NOVALABS',
    designation: 'JUNIOR IT TECHNICIAN',
    roleCategory: 'IT Support',
    subRoleCategory: 'NovaLabs',
    affiliation: 'Affiliation',
    accessZones: [
      { name: 'Zone A', access_zone_color: '#4CAF50' },
      { name: 'Zone B', access_zone_color: '#FFC107' }
    ],
    profileImageUrl: 'https://via.placeholder.com/150',
    regNumber: '0123456789'
  };

  const displayUser = user || defaultUser;

  return (
    <div
      className="flex h-full w-96 flex-col items-center justify-center space-y-4 rounded-lg bg-gray-800 p-6 text-center text-white"
      style={{
        backgroundImage: `url(${previewImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="flex space-x-2">
        <div className="flex flex-wrap space-x-2">
          {displayUser?.accessZones?.map((zone, index) => (
            <button
              key={index}
              style={{ backgroundColor: zone.access_zone_color }}
              className={`rounded-md px-4 py-2 text-white`}
            >
              {zone.name}
            </button>
          ))}
        </div>
      </div>

      {/* Profile Image with ID and Badge */}
      <div className="relative">
        <img
          src="https://via.placeholder.com/150"
          alt="Profile"
          className="h-40 w-32 rounded-lg object-cover"
        />
        <div className="mt-2 flex w-full justify-between text-xs text-gray-400">
          <span>ID: 0123456789</span>
          <span>BADGE #8</span>
        </div>
      </div>

      {/* User Details */}
      <div className="space-y-1">
        <h1 className="text-lg font-bold">{displayUser.name}</h1>
        <p className="text-sm">{displayUser.supervisor}</p>
        <p className="text-sm font-semibold">{displayUser.designation}</p>
        <p className="text-xs text-gray-400">{displayUser.roleCategory}</p>
        <p className="text-xs text-gray-400">{displayUser.subRoleCategory}</p>
        <p className="text-xs text-gray-400">{displayUser.affiliation}</p>
      </div>
    </div>
  );
});

BadgePreviewConstant.displayName = 'BadgePreviewConstant';

export default BadgePreviewConstant;
