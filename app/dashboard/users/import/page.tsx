'use client';
import ImportUsers from '@/components/import-user';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const ImportUsersPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="p-6">
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Import Users</h1>
      <Button onClick={openModal} className="bg-maroon text-white">
        Open Import Users Modal
      </Button>

      {isModalOpen && (
        <ImportUsers isModalOpen={isModalOpen} closeModal={closeModal} />
      )}
    </div>
  );
};

export default ImportUsersPage;
