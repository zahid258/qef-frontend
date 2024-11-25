import React from 'react';
import { Button } from '@/components/ui/button';
import { BadgeTemplate } from '@/interface/badges/getBadgeTemplates';
import { BadgeSize } from './badge-preview';

type Props = {
  templates?: any;
  updating: boolean;
  handleFileChange: (e: any, size: BadgeSize, template: BadgeTemplate) => void;
  handleSaveSingleTemplate: (template: BadgeTemplate) => void;
  handlePreview: (size: BadgeSize, template: BadgeTemplate) => void;
};

const BadgeEditSection: React.FC<Props> = ({
  templates,
  updating,
  handleFileChange,
  handleSaveSingleTemplate,
  handlePreview
}) => {
  return templates?.templates.map((template: BadgeTemplate) => (
    <div
      key={template.badge_template_id}
      className="flex flex-col space-y-2 rounded-md border bg-gray-50 p-4"
    >
      <h3 className="font-medium text-gray-400">{`Update Badge Background for ${template.fields.size} Badge`}</h3>
      <input
        type="file"
        accept=".jpg, .jpeg, .png"
        onChange={(e) =>
          handleFileChange(e, template.fields.size as BadgeSize, template)
        }
        className="mb-2"
      />

      <div className="h-5 w-full overflow-hidden">
        {template.fields.logo ? (
          <p className="max-w-full truncate text-sm text-black">
            {template.fields.logo}
          </p>
        ) : (
          <p className="text-sm text-gray-500">No File Chosen</p>
        )}
      </div>
      <Button
        variant="maroon"
        disabled={updating}
        onClick={() => handleSaveSingleTemplate(template)}
      >
        Upload
      </Button>
      <Button
        variant="faded"
        className="mt-2"
        onClick={() =>
          handlePreview(template.fields.size as BadgeSize, template)
        }
        disabled={!template.fields.logo}
      >
        Preview
      </Button>
    </div>
  ));
};

export default BadgeEditSection;
