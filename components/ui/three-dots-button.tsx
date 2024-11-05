import React from 'react';

interface ThreeDotsButtonProps {
  onClick: () => void;
}

const ThreeDotsButton: React.FC<ThreeDotsButtonProps> = ({ onClick }) => {
  return (
    <button
      className="flex h-10 w-10 items-start justify-center rounded-lg border-2 border-gray-700 text-xl font-bold text-gray-700 focus:outline-none"
      onClick={onClick}
    >
      <span className="text-xl font-bold">...</span>
    </button>
  );
};

export default ThreeDotsButton;
