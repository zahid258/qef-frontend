import { useTournament } from '@/context/TournamentContext';
import { BadgeTemplate } from '@/interface/badges/getBadgeTemplates';
import { useGetAllBadgeTemplates } from '@/react-query/hooks/badges/useGetBadgeTemplates';
import { useGetUserById } from '@/react-query/hooks/users/useGetUserById';
import { useEffect, useRef, useState } from 'react';
import BadgePreview, { badgeDimensions } from '../badge-preview';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

interface PrintUserBadgeModalProps {
  isModalOpen: boolean;
  onClose: () => void;
  onPrint: () => void;
  userId: string;
}

const PrintBadgeModal: React.FC<PrintUserBadgeModalProps> = ({
  isModalOpen,
  onClose,
  onPrint,
  userId
}) => {
  const [isMounted, setIsMounted] = useState(false);
  const badgeRef = useRef(null);
  const [selectedTemplate, setSelectedTemplate] = useState<
    BadgeTemplate | undefined
  >();

  const { tournamentId } = useTournament();

  const { data: templates } = useGetAllBadgeTemplates(tournamentId);

  const { data, error, isLoading } = useGetUserById({
    token: 'token',
    userId: userId,
    tournamentId: String(tournamentId)
  });

  const user = data?.user;

  useEffect(() => {
    if (templates?.templates && templates.templates.length > 0) {
      setSelectedTemplate(templates.templates[0]);
    }
  }, [templates]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted || isLoading || error || !user) {
    return null;
  }

  const handleTemplateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedTemplateName = e.target.value;
    const selected = templates?.templates.find(
      (template) => template.template_name === selectedTemplateName
    );
    setSelectedTemplate(selected);
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-xl font-medium text-black">
            Print User Badge
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col space-x-0 lg:flex-row lg:space-x-4">
          {/* Left Section */}
          <div className="flex w-[40%] flex-col space-y-4 rounded-lg">
            <div className="mb-5">
              <label className="mb-1 block text-sm text-gray-400">
                Badge Configuration
              </label>
              <select
                className="w-full rounded-lg border border-gray-300 bg-charcoal p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-300"
                value={selectedTemplate?.template_name || ''}
                onChange={handleTemplateChange}
              >
                {templates?.templates.map((template, index) => (
                  <option key={index} value={template.template_name}>
                    {template.template_name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2 rounded-lg bg-charcoal p-4">
              <h3 className="text-xs text-gray-500">USER DETAILS</h3>
              <div>
                <p>Registration No.: {user?.regNumber || ''}</p>
                <p>Name: {user?.name}</p>
                <p>Print Count: {user?.printCount}</p>
              </div>
            </div>

            <div className="space-y-2 rounded-lg bg-charcoal p-4">
              <h3 className="text-xs text-gray-500">ROLE CATEGORY</h3>
              <div>
                <p>Role Category: {user?.roleCategory}</p>
                <p>Sub-Role Category: {user?.subRoleCategory}</p>
                <p>Supervisor: {user?.supervisor}</p>
              </div>
            </div>

            <div className="space-y-2 rounded-lg bg-charcoal p-4">
              <h3 className="text-xs text-gray-500">ASSIGNED ACCESS ZONES</h3>
              <div className="flex flex-wrap gap-2">
                {user?.accessZones?.map((zone, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-green-200 px-4 py-1 text-gray-700"
                  >
                    {zone.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex w-[60%] flex-col items-center">
            {/* BadgePreview Component */}
            <BadgePreview
              ref={badgeRef}
              previewImage={user.badge.logo}
              isEditing={false}
              selectedSize="A4"
              badgeDimensions={badgeDimensions}
              user={user}
              hide={true}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PrintBadgeModal;
