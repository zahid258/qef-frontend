import React from 'react';
import { X } from 'lucide-react';

type CtaToastProps = {
  unSelected: () => void;
  printBadge: () => void;
  closeToast: () => void;
};

const CtaToast: React.FC<CtaToastProps> = ({
  unSelected,
  printBadge,
  closeToast
}) => {
  const buttons = [
    { text: 'unSelected', onClick: unSelected },
    { text: 'Print Badge/s', onClick: printBadge },
    { text: 'X', onClick: closeToast }
  ];

  return (
    <div className="absolute bottom-4 left-1/2 flex w-fit -translate-x-1/2 transform items-center justify-between gap-4 rounded-xl bg-[#CED4DA]  p-4">
      {buttons.map((button, index) => (
        <button
          key={index}
          onClick={button.onClick}
          className="text-sm font-semibold text-black"
        >
          {button.text}
        </button>
      ))}
    </div>
  );
};

export default CtaToast;
