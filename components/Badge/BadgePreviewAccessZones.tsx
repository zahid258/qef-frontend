import Image from 'next/image';
import styled from 'styled-components';
import { getTextColor } from '@/utils/access-zone-Text-color';
import { BadgeInfinityIconSize, BadgePaperTypes } from './Badge.helper';

type Props = {
  otherSize: any;
  textSize: any;
  badge?: any;
  paperSize: BadgePaperTypes;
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
  $paperSize?: BadgePaperTypes;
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
        ? 'rgba(0, 0, 0, 0.3)'
        : 'rgba(255, 255, 255, 0.3)';

    return (
      <AccessZoneItem
        key={index}
        $fontSize={textSize.access_zones}
        $color={textColor}
        $bg={zone.icon ? textBackgroundColor : backgroundColor}
        $bgIcon={zone.icon}
        $main_gap={otherSize.main_gap}
        $paperSize={paperSize}
      >
        <AccessZoneItemOverlay
          $zone_padding={otherSize.zone_padding}
          style={zone.icon ? { backgroundColor: textBackgroundColor } : {}}
        >
          {zone?.abbreviation || '-'}
        </AccessZoneItemOverlay>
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
        <div className="flex items-center justify-center bg-[#000]">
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
  color: ${(props) => (props?.$color ? props.$color : '#fff')};
  font-size: ${(props) => props.$fontSize};
  background-color: ${(props) => (props?.$bg ? props.$bg : '#6b7280')};
  font-weight: 600;
  ${(props) =>
    props.$bgIcon &&
    `
      background-image: url(${props?.$bgIcon});
      background-size: contain;
  `}
`;

const AccessZoneItemOverlay = styled.div<StyledProps>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: ${(props) => props?.$zone_padding};
  line-height: 1;
`;

export default BadgePreviewAccessZones;
