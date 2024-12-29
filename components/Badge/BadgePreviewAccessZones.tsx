import Image from 'next/image';
import styled, { css } from 'styled-components';
import { getTextColor } from '@/utils/access-zone-Text-color';
import {
  BadgeInfinityIconSize,
  BadgeOtherSizes,
  BadgePaperTypes
} from './Badge.helper';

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
  $border_radius?: string;
  $isActive?: boolean;
};

const BadgePreviewAccessZones = ({
  otherSize,
  textSize,
  badge,
  paperSize
}: Props) => {
  const renderAccessZones = (zone: any, index: number) => {
    const isActive = zone.status === 'active';
    const textColor = isActive ? getTextColor(zone.access_zone_color || '#ffffff') : '#000';
    const backgroundColor = isActive 
      ? (zone.icon ? 'transparent' : zone.access_zone_color)
      : '#ffffff';
    const textBackgroundColor = isActive && textColor === '#FFFFFF'
      ? 'rgba(0, 0, 0, 0.3)'
      : 'rgba(255, 255, 255, 0.3)';

    return (
      <AccessZoneItem
        key={index}
        $fontSize={textSize.access_zones}
        $color={textColor}
        $bg={zone.icon && isActive ? textBackgroundColor : backgroundColor}
        $bgIcon={isActive ? zone.icon : undefined}
        $main_gap={otherSize.main_gap}
        $border_radius={otherSize.access_zone_border_radius}
        $paperSize={paperSize}
        $isActive={isActive}
      >
        <AccessZoneItemOverlay
          $zone_padding={otherSize.zone_padding}
          style={zone.icon && isActive ? { backgroundColor: textBackgroundColor } : {}}
        >
          {isActive && (
            <>
              {zone?.abbreviation || '-'}
              {zone.is_protected && (
                <ProtectedSymbol>×</ProtectedSymbol>
              )}
            </>
          )}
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
        [...Array(13)].map((_, index) => (
          <AccessZoneItem
            key={index}
            $fontSize={textSize.access_zones_placeholder}
            $main_gap={otherSize.main_gap}
            $border_radius={otherSize.access_zone_border_radius}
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
  ${(props) =>
    props?.$isInfinity
      ? css`
          grid-template-columns: repeat(1, 1fr);
        `
      : css`
          grid-template-columns: repeat(5, 1fr);
          grid-template-rows: repeat(3, 1fr);
        `};
  gap: ${(props) => props?.$main_gap};
  justify-content: flex-start;
  height: ${BadgeOtherSizes.Information.height};
`;

const AccessZoneItem = styled.div<StyledProps>`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  text-align: center;
  color: ${(props) => (props?.$color ? props.$color : '#fff')};
  font-size: ${(props) => props.$fontSize};
  background-color: ${(props) => (props?.$bg ? props.$bg : '#6b7280')};
  font-weight: 600;
  border-radius: ${(props) => props?.$border_radius};
  border: ${(props) => (!props.$isActive ? '1px solid #6b7280' : 'none')};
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

const ProtectedSymbol = styled.span`
  position: absolute;
  bottom: 2px;
  right: 2px;
  font-size: 1.2em;
  font-weight: bold;
  color: white;
`;

export default BadgePreviewAccessZones;
