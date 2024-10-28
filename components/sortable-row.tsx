// components/SortableRow.tsx
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { MenuIcon, MinusIcon, PlusIcon } from 'lucide-react';
import React from 'react';
import { StaticFormFields } from './forms/role-category-stepper/create-role-category';

interface SortableRowProps {
  id: string;
  field: (typeof StaticFormFields)[0];
  isSelected: boolean;
  onToggle: (fieldId: number) => void;
}

export const SortableRow: React.FC<SortableRowProps> = ({
  id,
  field,
  isSelected,
  onToggle
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    cursor: 'move' // Indicate that the row is draggable
  };

  return (
    <tr
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="border-t hover:bg-gray-100"
    >
      <td className="px-2 py-2">
        <MenuIcon className="text-gray-500" /> {/* Drag Handle */}
      </td>
      <td className="px-2 py-2">
        <p>{field.field_name}</p>
        {field.field_id < 3 && (
          <span className="text-xs text-gray-400">As per Passport/ID</span>
        )}
      </td>
      <td className="px-2 py-2">{field.input_type}</td>
      <td className="flex items-center px-2 py-2">
        <button
          onClick={() => onToggle(field.field_id)}
          className={`mr-2 rounded-full p-1 text-white ${
            isSelected ? 'bg-red-600' : 'bg-green-600'
          }`}
          aria-label={
            isSelected
              ? `Deselect ${field.field_name}`
              : `Select ${field.field_name}`
          }
        >
          {isSelected ? <MinusIcon size={16} /> : <PlusIcon size={16} />}
        </button>
      </td>
    </tr>
  );
};
