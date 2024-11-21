import React from 'react';
import Image from 'next/image';
import moreSqure from '@/public/more-square.svg';

interface ThreeDotsButtonProps {
  onClick: () => void;
}

const ThreeDotsButton: React.FC<ThreeDotsButtonProps> = ({ onClick }) => {
  return (
    <button className="flex  items-start justify-center" onClick={onClick}>
      <Image
        src={moreSqure}
        alt=""
        className="min-h-h-[24px] h-[24px] w-[24px] min-w-[24px] object-cover"
      />
    </button>
  );
};

export default ThreeDotsButton;
