/* eslint-disable max-lines */
'use client';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import DuplicateTournamentTable from '@/components/tables/duplicate-tournament-table';
import { Button } from '@/components/ui/button';
import { duplicateSteps } from '@/constants/steps';
import { cn } from '@/lib/utils';
import 'react-phone-input-2/lib/style.css';
import tick from '../../../public/tick-circle.svg';

import DuplicateRoleCategoryForm from '../duplicate-role-category-form';
import DuplicateTournamentForm from '../duplicate-tournament-form';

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
  const [discardModal, setDiscardModal] = useState(false);
  const [disable, setIsDisable] = useState(true);
  const searchParams = useSearchParams();
  const [redirectPotal, setRedirectPortal] = useState(false);
  useEffect(() => {
    const tournament = searchParams.get('selectedTournament');

    if (tournament) {
      const parsedData = JSON.parse(decodeURIComponent(tournament));
      setIsTableRowData(parsedData);
      setCurrentStep(1);
      setRedirectPortal(true);
    }
  }, [searchParams]);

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

  const onRowData = (tableRowData: any) => {
    setIsTableRowData(tableRowData);
  };
  const router = useRouter();

  const goBack = () => {
    router.push('/portal');
  };

  // If the user does not have the required permission, redirect them
  // if (!hasPermission('Duplicate Tournaments')) {
  //   router.push('/portal');
  //   return null;
  // }
  return (
    <div className="mx-auto flex w-full flex-col  ">
      {/* Stepper */}
      <div className="mb-4 flex flex-wrap items-center justify-between lg:flex-nowrap">
        <p className="font-poppins mr-3 w-full min-w-[412px] max-w-[412px] text-[28px] font-normal leading-normal text-[#212529]">
          Duplicate New Tournament
        </p>
        <div className="flex w-full  items-center justify-start">
          {duplicateSteps.map((step, index) => (
            <>
              {step.step === 'Select a tournament' && currentStep === 0 && (
                <div
                  key={index}
                  className="flex w-full items-center gap-[12px]"
                >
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
                    <span className=" text-nowrap text-[16px] text-black">
                      {step.step}
                    </span>
                  )}
                  {(currentStep === index ||
                    (currentStep === 0 && index === 0)) && (
                    <div className="h-[3px] w-full bg-white" />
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
                    <div className="h-[3px] w-full bg-white" />
                  )}
                </div>
              )}
              {step.step ===
                'General Information, Access Zones & Default Rider Settings' &&
                currentStep === 1 && (
                  <div
                    key={index}
                    className="flex w-full items-center gap-[12px]"
                  >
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
                      <div className="h-[3px] w-full bg-[#881439]" />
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
                      <span className=" text-nowrap  text-[16px] font-normal text-black">
                        {step.step}
                      </span>
                    )}
                    {(currentStep === index ||
                      (currentStep === 1 && index === 0)) && (
                      <div className="h-[3px] w-full bg-white" />
                    )}
                  </div>
                )}
              {step.step === 'Role Categories & Sub Role Categories' &&
                currentStep === 2 && (
                  <div
                    key={index}
                    className="flex w-full items-center gap-[12px]"
                  >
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
                      <div className="h-[3px] w-full bg-[#881439]" />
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
                        <div className="h-[3px] w-full bg-[#881439]" />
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
                        <span className="text-nowrap  text-[16px] font-normal text-black">
                          {step.step}
                        </span>
                      </div>
                    )}
                  </div>
                )}
            </>
          ))}
        </div>
      </div>

      {currentStep === 0 ? (
        <DuplicateTournamentTable
          onRowClick={onRowData}
          tableRowData={tableRowData}
        />
      ) : tableRowData && currentStep === 1 ? (
        <DuplicateTournamentForm
          tableRowData={tableRowData}
          modelOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          checkValidation={checkValidation}
          discardModal={discardModal}
          setDiscardModal={setDiscardModal}
          setcheckValidation={setcheckValidation}
          setIsDisable={setIsDisable}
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
            className="bg-black40 text-black hover:bg-black50"
            onClick={() => setDiscardModal(true)}
            disabled={currentStep === 0 || disable}
          >
            Discard
          </Button>
        )}

        {currentStep !== duplicateSteps.length && (
          <div className="flex gap-5">
            <Button
              className="bg-black40 text-black hover:bg-black50"
              onClick={
                redirectPotal
                  ? goBack
                  : tableRowData && currentStep === 0
                  ? () => setIsTableRowData(undefined)
                  : prevStep
              }
              disabled={tableRowData ? false : true}
            >
              {currentStep ? 'Back' : 'Discard'}
            </Button>
            <Button
              className="bg-maroon text-white hover:bg-darkmaroon"
              onClick={nextStep}
            >
              {currentStep ? 'Duplicate' : 'Next'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
