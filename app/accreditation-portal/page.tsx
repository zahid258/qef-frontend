'use client';
import AccreditationStatus from '@/components/accreditation-status';
import Header from '@/components/layout/header';
import AccreditationTable from '@/components/tables/accreditation-table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { accreditationPortalTabs } from '@/constants/tabs';
import { useState } from 'react';

const AccreditationPortal = () => {
  const [activeModalTab, setActiveModalTab] = useState('All Tournaments');
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const handleModalOpen = (statuType: string) => {
    setActiveModal(statuType);
  };

  const handleModalClose = () => {
    setActiveModal(null);
  };

  return (
    <div className="relative min-h-screen p-4 md:p-8">
      <div className="rounded-xl bg-white/50 p-5 backdrop-blur-md md:p-10">
        <Header pageTitle={'QEF Accreditation Portal'} />
        <div className="mt-4 w-full  gap-4   md:flex ">
          <div className="w-full ">
            <Tabs defaultValue={activeModalTab} className="w-full">
              <TabsList className="!h-auto !bg-transparent ">
                {accreditationPortalTabs.map((tab: string, index: number) => (
                  <TabsTrigger
                    key={index}
                    onClick={() => {
                      setActiveModalTab(tab);
                      setActiveModal(null);
                    }}
                    className={`rounded-xl !bg-transparent  bg-none px-4 py-2 !text-black ${
                      activeModalTab === tab ? '!bg-white' : ''
                    }`}
                    value={tab}
                  >
                    {tab}
                  </TabsTrigger>
                ))}
              </TabsList>
              {accreditationPortalTabs.map((tab, index) => (
                <TabsContent key={index} value={tab}>
                  <AccreditationTable
                    activeTab={tab}
                    onStatusClick={handleModalOpen}
                  />
                </TabsContent>
              ))}
            </Tabs>
          </div>
          {activeModal && (
            <AccreditationStatus
              activeTab={activeModalTab}
              onClose={handleModalClose}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AccreditationPortal;
