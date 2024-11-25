import React from 'react';
import { Button } from '@/components/ui/button';
import { BadgeTemplate } from '@/interface/badges/getBadgeTemplates';
import { cssSmallText } from '@/utils/CSS.util';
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
      className="flex max-w-[400px] flex-col space-y-2 rounded-md border bg-gray-50 p-4 lg:max-w-full"
    >
      <h3
        className={`${cssSmallText} mb-2 font-normal capitalize text-gray-500`}
      >{`Update ${template.fields.size} Badge Background`}</h3>
      <input
        type="file"
        accept=".jpg, .jpeg, .png"
        onChange={(e) =>
          handleFileChange(e, template.fields.size as BadgeSize, template)
        }
        className="text-13px mb-2"
      />

      <div className="h-5 w-full overflow-hidden">
        {template.fields.logo ? (
          <a
            href={template.fields.logo}
            target="_blank"
            rel="noopener noreferrer"
            className="max-w-full truncate text-sm text-maroon hover:underline"
          >
            Selected File: {template.fields.logo}
          </a>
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
