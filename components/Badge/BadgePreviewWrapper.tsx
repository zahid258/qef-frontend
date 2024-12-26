import styled from 'styled-components';
import { BreakPoints, screenLessThan } from '@/utils/CSS.util';
import { PaperScaleSize } from './Badge.helper';

type Props = {
  children: any;
  height?: string;
  width?: string;
  scale?: number;
  paperSize: 'A4' | 'A5' | 'A6' | 'A7';
};

type StyledProps = {
  $scale?: any;
};

// Only for Single View
const BadgePreviewWrapper = ({
  height,
  width,
  scale,
  children,
  paperSize
}: Props) => {
  const scaleValue = scale
    ? scale
    : paperSize
    ? PaperScaleSize?.[paperSize]
    : 1;

  return (
    <PreviewWrapper
      $scale={scaleValue}
      style={{ height: height || '100%', width: width || '100%' }}
    >
      {children}
    </PreviewWrapper>
  );
};

const PreviewWrapper = styled.div<StyledProps>`
  position: relative;
  background-color: rgba(0, 0, 0, 0.01);
  overflow: scroll;
  .badge-preview-paper {
    position: absolute;
    ${screenLessThan(BreakPoints.LG)} {
      transform: ${(props) =>
        props.$scale ? `scale(${props.$scale})` : `scale(1)`};
      transform-origin: top left;
      float: left;
    }
  }

  scrollbar-color: rgba(4, 4, 4, 0.115) transparent;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    background: transparent;
    width: 5px;
    height: 5px;
    scrollbar-width: 5px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(4, 4, 4, 0.115);
    border-radius: 20px;
  }
`;

export default BadgePreviewWrapper;
