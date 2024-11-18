import React from 'react';
import moreSqure from '@/public/more-square.svg';
import Image from 'next/image';
interface ThreeDotsButtonProps {
  onClick: () => void;
}

const ThreeDotsButton: React.FC<ThreeDotsButtonProps> = ({ onClick }) => {
  return (
    <button
      className="flex  items-start justify-center   font-bold  focus:outline-none"
      onClick={onClick}
    >
      <Image src={moreSqure} alt="" width={54} height={54} />
    </button>
  );
};

export default ThreeDotsButton;
