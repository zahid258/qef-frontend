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
};

const BadgePreviewInfos = ({ otherSize, textSize, infoList }: Props) => {
  const info = infoList
    ? infoList
    : [
        'Full Name',
        'Affiliation',
        'Designation',
        'Role Category',
        'Sub-Role Category'
      ];

  return (
    <InfoWrapper $info_gap={otherSize.info_gap}>
      {info.map((field: string, index: number) => (
        <InfoText key={index} style={{ fontSize: textSize?.info }}>
          {field}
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

const InfoText = styled.p`
  color: #881439;
  text-align: center;
  font-weight: bold;
`;

export default BadgePreviewInfos;
