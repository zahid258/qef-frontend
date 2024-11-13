'use client';
import React, { useState } from 'react';
import { Switch } from '../ui/switch';
import RadioGray from '../../public/inputs/RadioGray.svg';
import RadioYellow from '../../public/inputs/RadioYellow.svg';
import Image from 'next/image';

const DuplicateRoleCategoryForm = () => {
  const [selectedYesNo, setSelectedYesNo] = useState<{
    [key: string]: boolean;
  }>(
    // Initialize with all role categories set to 'yes' by default
    {
      'media-press': true,
      vendors: true,
      'tournament-judges': true,
      'food-beverage': true,
      support: true,
      Security: true,
      'crowd-control': true
    }
  );

  const [roleCategories, setRoleCategories] = useState([
    {
      id: 'media-press',
      name: 'Media & Press',
      check: true,
      subName: 'Duplicate Sub Role Categories'
    },
    {
      id: 'vendors',
      name: 'Vendors',
      check: true,
      subName: 'Duplicate Sub Role Categories'
    },
    {
      id: 'tournament-judges',
      name: 'Tournament Judges',
      check: false,
      subName: 'Duplicate Sub Role Categories'
    },
    {
      id: 'food-beverage',
      name: 'Food & Beverage',
      check: true,
      subName: 'Duplicate Sub Role Categories'
    },
    {
      id: 'support',
      name: 'Support',
      check: true,
      subName: 'Duplicate Sub Role Categories'
    },
    {
      id: 'Security',
      name: 'Security',
      check: true,
      subName: 'Duplicate Sub Role Categories'
    },
    {
      id: 'crowd-control',
      name: 'Crowd Control',
      check: true,
      subName: 'Duplicate Sub Role Categories'
    }
  ]);

  // Handle the radio button change for Yes/No
  const handleRadioChange = (id: string, value: boolean) => {
    setSelectedYesNo((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  // Handle the switch change (on/off)
  const handleSwitchChange = (id: string, checked: boolean) => {
    setRoleCategories((prev) =>
      prev.map((role) => (role.id === id ? { ...role, check: checked } : role))
    );
  };

  return (
    <div className="flex w-full flex-col gap-6">
      <p className="font-poppins mr-3 w-full min-w-[412px] max-w-[412px] text-[28px] font-normal leading-normal text-[#212529]">
        Role Categories
      </p>
      {roleCategories.map(({ id, name, subName, check }) => (
        <div key={id} className="flex w-full items-center justify-start gap-10">
          <div className="flex h-[59px] w-full max-w-[701px] items-center justify-between rounded-[8px] bg-white p-2">
            <p className="text-[16px] font-normal leading-normal">{name}</p>
            {/* Handle Switch Change */}
            <Switch
              checked={check}
              onCheckedChange={(checked) => handleSwitchChange(id, checked)}
            />
          </div>

          <div className="flex h-[59px] items-center justify-start gap-5">
            <p className="text-[16px] font-normal leading-normal">{subName}</p>

            {/* Yes / No Radio Buttons with Custom Images */}
            {['no', 'yes'].map((option) => (
              <div
                key={option}
                className="flex items-center justify-center gap-2"
              >
                <input
                  type="radio"
                  id={`${id}-${option}`}
                  name={`${id}-radio`}
                  checked={selectedYesNo[id] === (option === 'yes')}
                  onChange={() => handleRadioChange(id, option === 'yes')}
                  className="hidden"
                />
                <label htmlFor={`${id}-${option}`} className="cursor-pointer">
                  <Image
                    src={
                      selectedYesNo[id] === (option === 'yes')
                        ? RadioYellow
                        : RadioGray
                    }
                    width={30}
                    height={30}
                    quality={100}
                    alt="Radio Image"
                  />
                </label>
                <label className="text-[16px] font-normal capitalize">
                  {option}
                </label>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DuplicateRoleCategoryForm;
