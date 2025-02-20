import { X } from 'lucide-react';
import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

interface FloatingMenuProps {
  onClose: () => void;
  onPrint: () => void;
  onDelete: () => void;
  onSelectAll: () => void;
  onUnselectAll: () => void;
  isAllSelected: boolean;
  activeTab: string;
  onApprove: () => void;
}

const FloatingMenuUser: React.FC<FloatingMenuProps> = ({
  onClose,
  onPrint,
  onDelete,
  onSelectAll,
  onUnselectAll,
  isAllSelected,
  activeTab,
  onApprove
}) => {
  // Create portal container on mount
  useEffect(() => {
    const portalContainer = document.getElementById('floating-menu-portal');

    if (!portalContainer) {
      const div = document.createElement('div');
      div.id = 'floating-menu-portal';
      document.body.appendChild(div);
    }

    // Cleanup on unmount
    return () => {
      const portalContainer = document.getElementById('floating-menu-portal');

      if (portalContainer && portalContainer.childNodes.length === 0) {
        document.body.removeChild(portalContainer);
      }
    };
  }, []);

  const handleSelectToggle = () => {
    if (isAllSelected) {
      onUnselectAll();
    } else {
      onSelectAll();
    }
  };

  const menuContent = (
    <div className="fixed bottom-10 left-1/2 z-50 flex -translate-x-1/2 transform items-center gap-4 rounded-lg bg-[#CED4DA] px-4 py-2 shadow-[27px_42px_14px_0px_rgba(0,0,0,0.00),_18px_27px_13px_0px_rgba(0,0,0,0.01),_10px_15px_11px_0px_rgba(0,0,0,0.05),_4px_7px_8px_0px_rgba(0,0,0,0.09),_1px_2px_4px_0px_rgba(0,0,0,0.10)]">
      <button
        onClick={handleSelectToggle}
        className="text-sm font-medium text-gray-800 transition-colors hover:text-gray-600"
      >
        {isAllSelected ? 'Unselect All' : 'Select All'}
      </button>
      {(activeTab === 'Active' || activeTab === "All Users") && (
        <button
          onClick={onPrint}
          className="text-sm font-medium text-gray-800 transition-colors hover:text-gray-600"
        >
          Print Badge/s
        </button>
      )}

      {activeTab === 'Disabled' && (
        <>
          <button
            onClick={onApprove}
            className="text-sm font-medium text-gray-800 transition-colors hover:text-gray-600"
          >
            Enable User/s
          </button>
          <button
            onClick={onDelete}
            className="text-sm font-medium text-gray-800 transition-colors hover:text-gray-600"
          >
            Delete User/s
          </button>
        </>
      )}

      <button
        onClick={onClose}
        className="ml-auto rounded-full p-1 text-gray-800 transition-colors hover:bg-gray-200"
      >
        <X className="size-4" />
      </button>
    </div>
  );

  // Check if we're in a browser environment
  if (typeof window === 'undefined') return null;

  // Get or create portal container
  let portalContainer = document.getElementById('floating-menu-portal');

  if (!portalContainer) {
    portalContainer = document.createElement('div');
    portalContainer.id = 'floating-menu-portal';
    document.body.appendChild(portalContainer);
  }

  return createPortal(menuContent, portalContainer);
};

export default FloatingMenuUser;
