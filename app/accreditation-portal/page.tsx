'use client';
import AccreditationStatus from '@/components/accreditation-status';
import Banner from '@/components/banner';
import Header from '@/components/layout/header';
import AccreditationTable from '@/components/tables/accreditation-table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { accreditationPortalTabs } from '@/constants/tabs';
import { useState } from 'react';

const AccreditationPortal = () => {
  const [activeTab, setActiveTab] = useState('');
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
        <div className="w-full gap-4  py-4   md:flex ">
          <div className="w-full  pb-4">
            <Tabs defaultValue="account" className="w-full">
              <TabsList className="!h-auto !bg-transparent ">
                {accreditationPortalTabs.map((tab: string, index: number) => (
                  <TabsTrigger
                    key={index}
                    onClick={() => {
                      setActiveTab(tab);
                      setActiveModal(null);
                    }}
                    activeColor=""
                    className={`rounded-xl bg-none px-4 py-2 !text-black ${
                      activeTab === tab ? '!bg-white' : ''
                    }`}
                    value={tab}
                  >
                    {tab}
                  </TabsTrigger>
                ))}
              </TabsList>
              {accreditationPortalTabs.map((activeTab, index) => (
                <TabsContent key={index} value={activeTab}>
                  <AccreditationTable
                    activeTab={activeTab}
                    onStatusClick={handleModalOpen}
                  />
                </TabsContent>
              ))}
            </Tabs>
          </div>
          {activeModal && (
            <AccreditationStatus
              activeTab={activeTab}
              onClose={handleModalClose}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AccreditationPortal;
