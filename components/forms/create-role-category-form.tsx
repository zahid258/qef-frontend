'use client';
import { X } from 'lucide-react';

interface CreateRoleCategoryFormProps {
  onClose: () => void;
}

const CreateRoleCategoryForm = ({ onClose }: CreateRoleCategoryFormProps) => {
  return (
    <div className="px-5 pb-5 md:w-2/5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-normal text-black">
          Create New Role Category
        </h2>
        <button className="focus:outline-none" onClick={onClose}>
          <X className="text-black" />
        </button>
      </div>

      <form className="space-y-4">
        <div className="text-center">hi</div>
      </form>
    </div>
  );
};

export default CreateRoleCategoryForm;
