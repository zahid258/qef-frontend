import styled from 'styled-components';
import { getBadgeName } from './Badge.helper';

type Props = {
  otherSize: any;
  textSize: any;
  infoList: any;
};

type StyledProps = {
  $main_gap?: string;
  $info_gap?: string;
  $fontSize?: string;
  $hasMore?: boolean;
  $isDefault?: boolean;
};

const BadgePreviewInfos = ({ otherSize, textSize, infoList }: Props) => {
  const defaultInfo = [
    'Full Name',
    'Designation',
    'Role Category',
    'Sub-Role Category'
  ];
  const defaultSet = new Set(defaultInfo);

  const info = infoList || defaultInfo;

  const [nameInfo, ...restInfo] = info;

  const displayName = getBadgeName(nameInfo);

  // Filter out "Unassigned role" and "Unassigned subrole"
  const filteredRestInfo = restInfo.filter(
    (field: string) =>
      field !== 'Unassigned role' && field !== 'Unassigned subrole'
  );

  return (
    <InfoWrapper
      $info_gap={otherSize.info_gap}
      $main_gap={otherSize.main_gap}
      $hasMore={filteredRestInfo?.length > 2}
    >
      {displayName.map((namePart: string, index: number) => (
        <InfoText
          key={index}
          $isDefault={defaultSet.has(namePart)}
          $fontSize={textSize.info_title}
        >
          {namePart.toUpperCase()}
        </InfoText>
      ))}
      {filteredRestInfo.map((field: string, index: number) => (
        <InfoText
          key={index}
          $fontSize={textSize.info}
          $isDefault={defaultSet.has(field)}
        >
          {field || ''}
        </InfoText>
      ))}
    </InfoWrapper>
  );
};

const InfoWrapper = styled.div<StyledProps>`
  display: flex;
  flex-direction: column;
  gap: ${(props) =>
    props?.$hasMore ? `calc(${props.$info_gap} - 1%)` : props.$info_gap};
  justify-content: flex-start;
  width: calc(60% - ${(props) => props.$main_gap} / 2);
  max-height: 100%;
`;

const InfoText = styled.p<StyledProps>`
  color: ${(props) => (props.$isDefault ? 'white' : '#881439')};
  font-weight: bold;
  font-size: ${(props) => props.$fontSize};
  line-height: 1.3;
`;

export default BadgePreviewInfos;
