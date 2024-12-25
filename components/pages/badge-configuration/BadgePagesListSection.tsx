import { useSession } from 'next-auth/react';
import { BadgeTemplate } from '@/interface/badges/getBadgeTemplates';
import { cssSmallText } from '@/utils/CSS.util';
import { CustomUser } from '@/auth.config';
import BadgePageListDropdown from './BadgePageListDropdown';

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
  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const role = user?.role;

  return (
    <div className="no-scrollbar flex h-[calc(100vh-10rem)] flex-row gap-4 overflow-auto rounded-md border bg-gray-50 p-4 lg:flex-col">
      <div className="flex min-w-[300px] flex-col gap-3 rounded-md bg-white p-4 shadow-sm lg:min-w-full">
        <div className="flex items-center justify-between">
          <h3 className={cssSmallText}>Badge Information</h3>
          {role !== 'Admin' && (
            <BadgePageListDropdown
              isActive={isActive}
              handleEditClick={handleEditClick}
              handleDisableClick={handleDisableClick}
              handleEnableClick={handleEnableClick}
              handleDeleteClick={handleDeleteClick}
            />
          )}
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
      </div>

      {templates?.templates.map((template: BadgeTemplate) => (
        <div
          key={template.badge_template_id}
          className={`relative min-w-[200px] cursor-pointer rounded-md bg-white p-4 shadow-sm lg:min-w-full ${
            selectedTemplate?.badge_template_id === template.badge_template_id
              ? 'bg-maroon/5'
              : ''
          }`}
          onClick={() => handlePreviewClick(template)}
        >
          <h4
            className={`${cssSmallText} mb-2 text-sm font-normal text-gray-500`}
          >{`${template.fields.size} Sized Badge`}</h4>
          <p className="text-sm text-black">
            File Name: {`${template.template_name} Image` || 'No File Uploaded'}
          </p>
        </div>
      ))}
    </div>
  );
};

export default BadgePagesListSection;
