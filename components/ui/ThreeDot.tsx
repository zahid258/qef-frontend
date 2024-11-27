import Image from 'next/image';
import moreSqure from '@/public/more-square.svg';

const ThreeDot = () => {
  return (
    <Image
      src={moreSqure}
      alt=""
      className="min-h-h-[24px] h-[24px] w-[24px] min-w-[24px] object-cover"
    />
  );
};

export default ThreeDot;
