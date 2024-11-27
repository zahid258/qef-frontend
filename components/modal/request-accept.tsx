'use client';
import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useGetAllRejectionReasons } from '@/react-query/hooks/rejection-reasons/useGetAllRejectionReasons';
import { CustomUser } from '@/auth.config';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import ButtonLoader from '../loaders/ButtonLoader';

type RequestUserProps = {
  title: string;
  desc: string;
  btnName: string;
  isModalOpen: boolean;
  denied?: boolean;
  reason?: boolean;
  closeModal: () => void;
  onConfirm: () => void;
  isPending?: boolean;
  onReasonChange?: (reason: string) => void;
};

const RequestUser = ({
  title,
  desc,
  btnName,
  isModalOpen,
  closeModal,
  onConfirm,
  denied,
  reason,
  isPending,
  onReasonChange
}: RequestUserProps) => {
  const [isReasons, setReasons] = useState('');

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const {
    data: reasons,
    isLoading,
    isError
  } = useGetAllRejectionReasons(token);

  const handleReasonChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedReason = event.target.value;
    setReasons(selectedReason);
    console.log('Selected Reason:', selectedReason);

    if (onReasonChange) {
      onReasonChange(selectedReason);
    }
  };
  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="bg-white text-black">
        <DialogHeader>
          <DialogTitle className="text-start  text-2xl font-medium text-black">
            {title}
          </DialogTitle>
        </DialogHeader>
        <div className="text-sm text-gray-700">{desc}</div>
        <div className="mt-6 flex flex-col space-y-4">
          {reason && (
            <>
              {!isLoading && !isError && (
                <select
                  value={isReasons}
                  onChange={handleReasonChange}
                  className="rounded-xl border border-gray-300 p-2"
                >
                  <option value="" disabled>
                    Select a reason
                  </option>
                  {reasons?.reasons.map((item) => (
                    <option key={item.id} value={item.label}>
                      {item.label}
                    </option>
                  ))}
                </select>
              )}
            </>
          )}
          {!denied && (
            <Button onClick={onConfirm} className="w-full text-white">
              {isPending ? <ButtonLoader /> : btnName}
            </Button>
          )}
          <Button variant="faded" onClick={closeModal} className="w-full">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RequestUser;
