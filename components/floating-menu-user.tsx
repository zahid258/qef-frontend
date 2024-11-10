import { X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import PrintBadgeModal from './modal/print-badge-modal';

interface FloatingMenuProps {
  onClose: () => void;
  onPrint: () => void;
  onSelectAll: () => void;
}

const sampleUser = {
  registrationNo: 'REG123',
  name: 'John Doe',
  printCount: 2,
  roleCategory: 'Employee',
  subRoleCategory: 'Developer',
  supervisor: 'Jane Smith',
  accessZones: ['Zone A', 'Zone B', 'Zone C'],
  badgeId: 'BADGE001',
  profileImageUrl: '/api/placeholder/96/96'
};

const FloatingMenuUser: React.FC<FloatingMenuProps> = ({
  onClose,
  onPrint,
  onSelectAll
}) => {
  const [showPrintBadgeModal, setShowPrintBadgeModal] = useState(false);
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

  const menuContent = (
    <div className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 transform items-center justify-between rounded-lg bg-gray-300 px-3 py-2 shadow-2xl">
      <button
        onClick={onSelectAll}
        className="text-xs font-medium text-gray-800 transition-colors hover:text-gray-600"
      >
        Select All
      </button>
      <button
        onClick={() => setShowPrintBadgeModal(true)}
        className="rounded-md px-4 text-xs font-medium text-gray-800 transition-colors hover:text-gray-600"
      >
        Print Badge/s
      </button>
      <button
        onClick={onClose}
        className="rounded-full text-gray-800 transition-colors hover:bg-gray-100"
      >
        <X className="size-4" />
      </button>
      <PrintBadgeModal
        isModalOpen={showPrintBadgeModal}
        onClose={() => setShowPrintBadgeModal(false)}
        onPrint={onPrint}
        user={sampleUser}
      />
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
