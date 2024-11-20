'use client';
import { SupervisorSubRoleText } from '@/constants/StaticText/supervisor';
import { supervisorITRoom, supervisorRolestexts } from '@/constants/supervisor';
import { X } from 'lucide-react';

interface SupervisorSubRoleCategoriesProps {
  onClose: () => void;
  activeTab: string;
  addUsers: (users: any[]) => void;
  viewUsers: (users: any[]) => void;
  activeUser: {
    users: any[];
  };
}

const SupervisorSubRoleCategories: React.FC<
  SupervisorSubRoleCategoriesProps
> = ({ onClose, activeTab, addUsers, viewUsers, activeUser }) => {
  const btn = [
    { text: 'View Users', onclick: viewUsers },
    { text: 'Add Users', onclick: addUsers }
  ];
  return (
    <div className=" w-full max-w-[450px] ">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <h2 className="pt-2 text-lg text-black">
          {SupervisorSubRoleText.SubRoleCategories}
        </h2>
        <button onClick={onClose} className="focus:outline-none">
          <X className="text-gray-500" />
        </button>
      </div>

      <div className="flex flex-col gap-y-[10px] rounded-xl bg-white p-4 shadow-md">
        {supervisorRolestexts.map((text, num) => (
          <p
            key={num}
            className={`text-sm font-normal uppercase leading-normal ${
              num % 2 === 0 ? 'text-black50' : 'text-black'
            }`}
          >
            {text}
          </p>
        ))}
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
                className={`rounded-sm px-2 text-center text-sm font-normal uppercase leading-normal ${
                  num === supervisorITRoom.length - 1
                    ? 'text-black'
                    : 'text-white'
                } ${bgColor}`}
              >
                {text}
              </p>
            );
          })}
        </div>
        <div className=" flex flex-col items-start justify-between gap-4 font-normal leading-normal ">
          <span className=" text-sm uppercase text-black50">
            {SupervisorSubRoleText.MaximumNumberOfUsers}
          </span>
          <div className="flex w-full items-center justify-between">
            <span className="text-base text-black ">
              {activeUser?.users?.length} Users
            </span>
            <div className="flex items-end   justify-end gap-3  ">
              {btn.map((item, index) => {
                return (
                  <button
                    key={index}
                    className="text-maroon"
                    onClick={() => item.onclick(activeUser?.users)}
                  >
                    {item.text}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupervisorSubRoleCategories;
