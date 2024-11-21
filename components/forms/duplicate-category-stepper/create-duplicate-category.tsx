/* eslint-disable max-lines */
'use client';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import 'react-phone-input-2/lib/style.css';
import DuplicateTournamentTable from '@/components/tables/duplicate-tournament-table';
import { duplicateSteps } from '@/constants/steps';
import DuplicateTournamentForm from '../duplicate-tournament-form';
import DuplicateRoleCategoryForm from '../duplicate-role-category-form';
import tick from '../../../public/tick-circle.svg';
import CreateDuplicateTournamentModal from '@/components/modal/create-duplicate-trournament-modal';
import DuplicateTournamentTable from '@/components/tables/duplicate-tournament-table';
import { duplicateSteps } from '@/constants/steps';
import toast from 'react-hot-toast';
import { useUserPermissions } from '@/context/UserPermissionsContext';
import { useRouter } from 'next/navigation';

interface TableRowData {
  name: string;
  location: string;
  startDate: Date;
  endDate: Date;
  status: string;
}

export const CreateDuplicateCategory: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tableRowData, setIsTableRowData] = useState<TableRowData>();
  const [checkValidation, setcheckValidation] = useState(false);

  const nextStep = async () => {
    if (tableRowData) {
      if (currentStep === 0) {
        setCurrentStep(1);
      } else if (currentStep === 1 && isModalOpen === false) {
        setcheckValidation(true);
        return;
      } else {
        setIsModalOpen(false);
      }
    } else {
      toast.error('Please select the Duplicate Tournament');
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }

    if (currentStep > 0 && currentStep < 2) {
      setIsTableRowData(undefined);
    }
  };

  const handleSkip = () => {
    setIsTableRowData(undefined);
    setCurrentStep(0);
  };

  const onRowData = (tableRowData: any) => {
    setIsTableRowData(tableRowData);
  };
  const formRef = useRef<{ handleDuplicate: () => void }>(null);

  const submitDuplicate = () => {
    console.log('clicked in parent');
  };

  const { hasPermission } = useUserPermissions();
  const router = useRouter();

  // If the user does not have the required permission, redirect them
  if (!hasPermission('Duplicate Tournaments')) {
    router.push('/portal');
    return null;
  }
  return (
    <div className="mx-auto flex w-full flex-col  ">
      {/* Stepper */}
      <div className="mb-4 flex items-center justify-between">
        <p className="font-poppins mr-3 w-full min-w-[412px] max-w-[412px] text-[28px] font-normal leading-normal text-[#212529]">
          Duplicate New Tournament
        </p>
        <div className="flex w-full max-w-[994px] items-center justify-start">
          {duplicateSteps.map((step, index) => (
            <div key={index} className="flex w-full items-center gap-[12px]">
              {step.step === 'Select a tournament' && currentStep === 0 && (
                <>
                  <div
                    className={cn(
                      'flex size-8 min-w-8 items-center justify-center rounded-full',
                      currentStep === index
                        ? 'bg-[#881439] text-white'
                        : 'bg-white text-black'
                    )}
                  >
                    {index + 1}
                  </div>
                  {(currentStep === index ||
                    (currentStep === 0 && index === 0)) && (
                    <div className="flex w-full items-center justify-start gap-[12px]">
                      <span className="w-full max-w-[164px] text-[16px] text-black">
                        {step.step}
                      </span>
                      <div className="h-[3px] w-[256px] bg-white" />
                    </div>
                  )}
                  <div
                    className={cn(
                      'flex size-8 min-w-8 items-center justify-center rounded-full',
                      currentStep !== index
                        ? 'bg-[#881439] text-white'
                        : 'bg-white text-black'
                    )}
                  >
                    2
                  </div>
                  {(currentStep === index ||
                    (currentStep === 0 && index === 0)) && (
                    <div className="flex w-full items-center justify-start gap-[12px]">
                      <div className="h-[3px] w-[256px] bg-white" />
                    </div>
                  )}
                </>
              )}
              {step.step ===
                'General Information, Access Zones & Default Rider Settings' &&
                currentStep === 1 && (
                  <>
                    <div
                      className={cn(
                        'flex size-8 min-w-8 items-center justify-center rounded-full',
                        currentStep === index
                          ? 'bg-[#881439] text-white'
                          : 'bg-white text-black'
                      )}
                    >
                      <Image src={tick} alt="" width={20} height={20} />
                    </div>
                    {(currentStep === index ||
                      (currentStep === 1 && index === 0)) && (
                      <div className="flex w-full items-center  justify-start gap-[12px]">
                        <div className="h-[3px] w-[120px] bg-[#881439]" />
                      </div>
                    )}
                    <div
                      className={cn(
                        'flex size-8 min-w-8 items-center justify-center rounded-full',
                        currentStep === index
                          ? 'bg-[#881439] text-white'
                          : 'bg-white text-black'
                      )}
                    >
                      {index + 1}
                    </div>
                    {(currentStep === index ||
                      (currentStep === 1 && index === 0)) && (
                      <div className="flex w-full items-center  justify-start gap-[12px]">
                        <span className="w-[500px]  text-[16px] font-normal text-black">
                          {step.step}
                        </span>
                        <div className="h-[3px] w-[230px] bg-white" />
                      </div>
                    )}
                  </>
                )}
              {step.step === 'Role Categories & Sub Role Categories' &&
                currentStep === 2 && (
                  <>
                    <div
                      className={cn(
                        'flex size-8 min-w-8 items-center justify-center rounded-full',
                        currentStep === index
                          ? 'bg-[#881439] text-white'
                          : 'bg-white text-black'
                      )}
                    >
                      <Image src={tick} alt="" width={20} height={20} />
                    </div>
                    {(currentStep === index ||
                      (currentStep === 2 && index === 0)) && (
                      <div className="flex w-full items-center  justify-start gap-[12px]">
                        <div className="h-[3px] w-[200px] bg-[#881439]" />
                      </div>
                    )}
                    <div
                      className={cn(
                        'flex size-8 min-w-8 items-center justify-center rounded-full',
                        currentStep === index
                          ? 'bg-[#881439] text-white'
                          : 'bg-white text-black'
                      )}
                    >
                      <Image src={tick} alt="" width={25} height={25} />
                    </div>
                    {(currentStep === index ||
                      (currentStep === 2 && index === 0)) && (
                      <div className="flex w-full items-center  justify-start gap-[12px]">
                        <div className="h-[3px] w-[200px] bg-[#881439]" />
                      </div>
                    )}
                    <div
                      className={cn(
                        'flex size-8 min-w-8 items-center justify-center rounded-full',
                        currentStep === index
                          ? 'bg-[#881439] text-white'
                          : 'bg-white text-black'
                      )}
                    >
                      {index + 1}
                    </div>
                    {(currentStep === index ||
                      (currentStep === 2 && index === 0)) && (
                      <div className="flex w-full items-center  justify-start gap-[12px]">
                        <span className="w-[500px]  text-[16px] font-normal text-black">
                          {step.step}
                        </span>
                      </div>
                    )}
                  </>
                )}
            </div>
          ))}
        </div>
      </div>

      {currentStep === 0 ? (
        <DuplicateTournamentTable onRowClick={onRowData} />
      ) : currentStep === 1 ? (
        <DuplicateTournamentForm
          tableRowData={tableRowData}
          modelOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          checkValidation={checkValidation}
          setcheckValidation={setcheckValidation}
        />
      ) : currentStep === 2 ? (
        <DuplicateRoleCategoryForm />
      ) : null}
      <div
        className={`mt-8 flex ${
          currentStep == 0 ? 'items-end justify-end' : 'justify-between'
        } `}
      >
        {currentStep > 0 && (
          <Button
            className="bg-gray-300 text-black"
            onClick={handleSkip}
            disabled={currentStep === 0}
          >
            Discard
          </Button>
        )}

        {currentStep !== duplicateSteps.length && (
          <div className="flex gap-5">
            <Button
              className="bg-gray-300 text-black"
              onClick={prevStep}
              disabled={currentStep === 0}
            >
              {currentStep ? 'Back' : 'Discard'}
            </Button>
            <Button className="bg-maroon text-white" onClick={nextStep}>
              {currentStep ? 'Duplicate' : 'Next'}
            </Button>
          </div>
        )}
      </div>
      {/* Cropper Dialog */}
      {/* <CreateDuplicateTournamentModal
        NextStep={nextStep}
        isModalOpen={isModalOpen}
        closeModal={closeModalFunc}
        onDuplicate={handleDuplicateClick}
      /> */}
    </div>
  );
};
