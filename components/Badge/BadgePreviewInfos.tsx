import styled from 'styled-components';
import { BadgeOtherSizes, getBadgeName } from './Badge.helper';

type Props = {
  otherSize: any;
  textSize: any;
  infoList: any;
};

type StyledProps = {
  $main_gap?: string;
  $image_footer_height?: string;
  $info_gap?: string;
  $fontSize?: string;
};

const BadgePreviewInfos = ({ otherSize, textSize, infoList }: Props) => {
  const info = infoList
    ? infoList
    : ['Full Name', 'Designation', 'Role Category', 'Sub-Role Category'];

  const [nameInfo, ...restInfo] = info;
  
  const displayName = getBadgeName(nameInfo);

  return (
    <InfoWrapper $info_gap={otherSize.info_gap}>
      {displayName.map((namePart: string, index: number) => (
        <InfoText key={index} $fontSize={textSize.info_title}>
          {namePart}
        </InfoText>
      ))}
      {restInfo.map((field: string, index: number) => (
        <InfoText key={index} $fontSize={textSize.info}>
          {field || ''}
        </InfoText>
      ))}
    </InfoWrapper>
  );
};

const InfoWrapper = styled.div<StyledProps>`
  display: flex;
  flex-direction: column;
  gap: ${(props) => props.$info_gap};
  height: ${BadgeOtherSizes.Information.height};
  justify-content: flex-start;
`;

const InfoText = styled.p<StyledProps>`
  color: #881439;
  font-weight: bold;
  font-size: ${(props) => props.$fontSize};
  width: 100%;
  margin: 0;
`;

export default BadgePreviewInfos;
