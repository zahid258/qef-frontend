import styled from 'styled-components';
import { BadgeOtherSizes } from './Badge.helper';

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
    : ['Full Name', 'Designation', 'Role Category', 'Sub Role Category'];

  const [firstInfo, ...restInfo] = info;

  return (
    <InfoWrapper $info_gap={otherSize.info_gap}>
      <InfoText $fontSize={textSize.info_title}>{firstInfo || ''}</InfoText>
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
  justify-content: flex-end;
`;

const InfoText = styled.p<StyledProps>`
  color: #881439;
  font-weight: bold;
  font-family: 'Poppins', Arial, sans-serif;
  font-size: ${(props) => props.$fontSize};
`;

export default BadgePreviewInfos;
