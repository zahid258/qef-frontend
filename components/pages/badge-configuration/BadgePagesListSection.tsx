import { DropdownMenu } from '@radix-ui/react-dropdown-menu';
import { BanIcon, CircleEllipsis, Edit, Trash } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import enableDisable from '@/public/enable-Disable.svg';
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { BadgeTemplate } from '@/interface/badges/getBadgeTemplates';

type Props = {
  isActive: boolean;
  templates?: any;
  selectedTemplate: any;
  handleEditClick: () => void;
  handleDisableClick: () => void;
  handleEnableClick: () => void;
  handleDeleteClick: () => void;
  handlePreviewClick: (template: BadgeTemplate) => void;
};

const BadgePagesListSection = ({
  isActive,
  templates,
  selectedTemplate,
  handleEditClick,
  handleDisableClick,
  handleEnableClick,
  handleDeleteClick,
  handlePreviewClick
}: Props) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between">
        <h3 className="text-md font-normal text-black">Badge Information</h3>
        <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
          <DropdownMenuTrigger asChild>
            <CircleEllipsis className="cursor-pointer" />
          </DropdownMenuTrigger>

          {isActive ? (
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                className="text-md flex cursor-pointer gap-3 p-2 hover:bg-gray-100"
                onClick={handleEditClick}
              >
                <Edit className="h-5 w-5" />
                Edit
              </DropdownMenuItem>

              <DropdownMenuItem
                className="text-md flex cursor-pointer gap-3 p-2 hover:bg-gray-100"
                onClick={handleDisableClick}
              >
                <BanIcon className="h-5 w-5" />
                Disable
              </DropdownMenuItem>
            </DropdownMenuContent>
          ) : (
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                className="text-md flex cursor-pointer gap-3 p-2 hover:bg-gray-100"
                onClick={handleEnableClick}
              >
                <Image src={enableDisable} alt="" className="h-5 w-5" />
                Enable
              </DropdownMenuItem>

              <DropdownMenuItem
                className="text-md flex cursor-pointer gap-3 p-2 hover:bg-gray-100"
                onClick={handleDeleteClick}
              >
                <Trash className="h-5 w-5" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          )}
        </DropdownMenu>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <p className="text-gray-600">Badge Status</p>
        <span
          className={`rounded-full px-3 py-1 text-sm ${
            isActive
              ? 'bg-green-200 text-green-700'
              : 'bg-gray-300 text-[#6C757D]'
          }`}
        >
          {isActive ? 'Active' : 'Inactive'}
        </span>
      </div>

      {templates?.templates.map((template: BadgeTemplate) => (
        <div
          key={template.badge_template_id}
          className={`relative cursor-pointer rounded-md bg-white p-3 shadow-sm ${
            selectedTemplate?.badge_template_id === template.badge_template_id
              ? 'border border-blue-500'
              : ''
          }`}
          onClick={() => handlePreviewClick(template)}
        >
          <h4 className="font-medium text-gray-500">{`${template.fields.size} Sized Badge`}</h4>
          <p className="text-sm text-black">
            File Name: {`${template.template_name} Image` || 'No File Uploaded'}
          </p>
        </div>
      ))}
    </>
  );
};

export default BadgePagesListSection;
