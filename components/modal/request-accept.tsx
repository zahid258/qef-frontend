'use client'
import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';

type RequestUserProps = {
    title: string;
    desc: string;
    btnName: string;
    isModalOpen: boolean;
    denied?: boolean;
    reason?: boolean;
    closeModal: () => void;
    onConfirm: () => void;
};

const RequestUser = ({
    title,
    desc,
    btnName,
    isModalOpen,
    closeModal,
    onConfirm,
    denied,
    reason
}: RequestUserProps) => {
    const [isReasons, setReasons] = useState('');
    const reasons = [
        { id: 1, label: 'User does not meet the criteria' },
        { id: 2, label: 'User provided incorrect details' },
        { id: 3, label: 'Tournament is full' },
        { id: 4, label: 'Other' },
    ];

    const handleReasonChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setReasons(event.target.value);
        console.log('Selected Reason:', event.target.value);
    };
    return (
        <Dialog open={isModalOpen} onOpenChange={closeModal}>
            <DialogContent className="bg-white text-black">
                <DialogHeader>
                    <DialogTitle className="text-2xl  text-start font-medium text-black">
                        {title}
                    </DialogTitle>
                </DialogHeader>
                <div className="text-sm text-gray-700">
                    {desc}
                </div>
                <div className="mt-6 flex flex-col space-y-4">
                    {reason && (
                        <select value={isReasons} onChange={handleReasonChange} className="border p-2 border-gray-300 rounded-xl rounded">
                            <option value="" disabled>Select a reason</option>
                            {reasons.map((item) => (
                                <option key={item.id} value={item.label}>
                                    {item.label}
                                </option>
                            ))}
                        </select>
                    )}
                    {
                        !denied &&
                        <Button onClick={onConfirm} className="w-full text-white">
                            {btnName}
                        </Button>

                    }
                    <Button variant="faded" onClick={closeModal} className="w-full">
                        Cancel
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default RequestUser;
