import Image from 'next/image';
import styled from 'styled-components';
import { getTextColor } from '@/utils/access-zone-Text-color';
import { BadgeInfinityIconSize, BadgePaperSizesTypes } from './Badge.helper';

type Props = {
  otherSize: any;
  textSize: any;
  badge?: any;
  paperSize: BadgePaperSizesTypes;
};

type StyledProps = {
  $main_gap?: string;
  $image_footer_height?: string;
  $isInfinity?: boolean;
  $fontSize?: string;
  $color?: string;
  $bg?: string;
  $bgIcon?: any;
  $zone_padding?: string;
  $paperSize: BadgePaperSizesTypes;
};

const BadgePreviewAccessZones = ({
  otherSize,
  textSize,
  badge,
  paperSize
}: Props) => {
  const renderAccessZones = (zone: any, index: number) => {
    const textColor = getTextColor(zone.access_zone_color || '#ffffff');
    const backgroundColor = zone.icon ? 'transparent' : zone.access_zone_color;
    const textBackgroundColor =
      textColor === '#FFFFFF'
        ? 'rgba(0, 0, 0, 0.4)'
        : 'rgba(255, 255, 255, 0.4)';

    return (
      <AccessZoneItem
        key={index}
        $fontSize={textSize.access_zones}
        $color={textColor}
        $bg={backgroundColor}
        $bgIcon={zone.icon}
        $main_gap={otherSize.main_gap}
        $zone_padding={otherSize.zone_padding}
        $paperSize={paperSize}
      >
        <span
          style={
            zone.icon
              ? { padding: '1px', backgroundColor: textBackgroundColor }
              : {}
          }
        >
          {zone?.abbreviation || '-'}
        </span>
      </AccessZoneItem>
    );
  };

  return (
    <AccessZoneWrapper
      $main_gap={otherSize.main_gap}
      $image_footer_height={otherSize.image_footer_height}
      $isInfinity={badge?.isInfinity}
      $paperSize={paperSize}
    >
      {badge?.isInfinity ? (
        <div className="flex items-center justify-center bg-[#F5C54B]">
          <Image
            src="/infinity.svg"
            alt="infinity"
            width={BadgeInfinityIconSize[paperSize]}
            height={BadgeInfinityIconSize[paperSize]}
            className="brightness-0 invert"
          />
        </div>
      ) : badge?.accessZoneList ? (
        badge?.accessZoneList.map(renderAccessZones)
      ) : (
        [...Array(10)].map((_, index) => (
          <AccessZoneItem
            key={index}
            $fontSize={textSize.access_zones}
            $zone_padding={otherSize.zone_padding}
            $paperSize={paperSize}
          >
            Access Zone
          </AccessZoneItem>
        ))
      )}
    </AccessZoneWrapper>
  );
};

const AccessZoneWrapper = styled.div<StyledProps>`
  display: grid;
  grid-template-columns: ${(props) =>
    props?.$isInfinity ? `repeat(1, 1fr)` : `repeat(2, 1fr)`};
  width: calc(60% - ${(props) => props.$main_gap} / 2);
  max-height: 100%;
  gap: ${(props) => props?.$main_gap};
  justify-content: flex-start;
`;

const AccessZoneItem = styled.div<StyledProps>`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => (props?.$color ? props.$color : '#000')};
  font-size: ${(props) => props.$fontSize};
  background-color: ${(props) => (props?.$bg ? props.$bg : '#6b7280')};
  padding: ${(props) => props?.$zone_padding};
  ${(props) =>
    props.$bgIcon &&
    `
      background-image: url(${props?.$bgIcon});
      background-size: contain;
      background-position: contain;
  `}
`;

export default BadgePreviewAccessZones;
