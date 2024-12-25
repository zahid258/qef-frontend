import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useTournament } from '@/context/TournamentContext';
import { BadgeTemplate } from '@/interface/badges/getBadgeTemplates';
import { useGetAllBadgeTemplates } from '@/react-query/hooks/badges/useGetBadgeTemplates';
import { useGetUserById } from '@/react-query/hooks/users/useGetUserById';
import { CustomUser } from '@/auth.config';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import PrintViewSingle from '../Badge/PrintViewSingle';

interface PrintUserBadgeModalProps {
  isModalOpen: boolean;
  onClose: () => void;
  onPrint: () => void;
  userId: string;
}

const PrintBadgeModal: React.FC<PrintUserBadgeModalProps> = ({
  isModalOpen,
  onClose,
  userId
}) => {
  const [isMounted, setIsMounted] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<
    BadgeTemplate | undefined
  >();

  const { tournamentId } = useTournament();

  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const token = person?.token;

  const { data: templates } = useGetAllBadgeTemplates(tournamentId, token);

  const { data, error, isLoading } = useGetUserById({
    token,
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
      <DialogContent className="max-w-3xl bg-white text-black md:max-w-4xl xl:max-w-6xl">
        <DialogHeader className="!flex-row">
          <DialogTitle className="text-xl font-medium text-black" />
        </DialogHeader>

        <div className="flex space-x-0 overflow-scroll md:!flex-row lg:space-x-4">
          {/* Left Section */}
          <div className="flex w-[40%] flex-col space-y-4 rounded-lg">
            <h1 className="text-xl font-medium text-gray-900">
              Print Individual Badge
            </h1>

            <div className="flex min-w-[266px] max-w-[715px] flex-col items-start self-stretch">
              <div className="relative w-full">
                <select
                  className="w-full appearance-none rounded-lg border border-gray-300 bg-charcoal p-3 pt-6 text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-300"
                  value={selectedTemplate?.template_name || ''}
                  onChange={handleTemplateChange}
                >
                  <option value="" disabled>
                    Select a template
                  </option>
                  {templates?.templates.map((template, index) => (
                    <option key={index} value={template.template_name}>
                      {template.template_name}
                    </option>
                  ))}
                </select>
                <label className="absolute left-3 top-2 text-sm text-gray-400">
                  Badge Configuration
                </label>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              </div>
            </div>
            <div className="space-y-2 rounded-lg bg-charcoal p-4">
              <h3 className="text-xs text-gray-500">INDIVIDUAL DETAILS</h3>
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
          <div className="w-[60%]">
            <PrintViewSingle
              user={user}
              selectedTemplate={selectedTemplate}
              onClose={onClose}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PrintBadgeModal;
