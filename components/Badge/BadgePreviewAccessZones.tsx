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
  allAccessZones?: any[];
};

type StyledProps = {
  $border_radius?: string;
  $main_gap?: string;
  $image_footer_height?: string;
  $isInfinity?: boolean;
  $fontSize?: string;
  $color?: string;
  $bg?: string;
  $bgIcon?: any;
  $zone_padding?: string;
  $paperSize?: BadgePaperTypes;
  $isActive?: boolean;
};

const BadgePreviewAccessZones = ({
  otherSize,
  textSize,
  badge,
  paperSize,
  allAccessZones
}: Props) => {
  const renderAccessZones = (zone: any) => {
    const isAssigned = badge?.accessZoneList?.some(
      (userZone: any) => userZone.zone_id === zone.zone_id
    );

    // Unassigned Access Zones
    if (!isAssigned) {
      return (
        <AccessZoneItem
          key={zone.zone_id}
          $bg="#FFFFFF"
          $border_radius={otherSize.access_zone_border_radius}
          style={{ border: '1px solid #c1c1c1' }}
        />
      );
    }

    // Active Access Zone
    const textColor = getTextColor(zone.access_zone_color || '#ffffff');
    const backgroundColor = zone.icon ? 'transparent' : zone.access_zone_color;
    const textBackgroundColor =
      textColor === '#FFFFFF'
        ? 'rgba(0, 0, 0, 0.3)'
        : 'rgba(255, 255, 255, 0.3)';

    return (
      <AccessZoneItem
        key={zone.zone_id}
        $fontSize={textSize.access_zones}
        $color={textColor}
        $bg={backgroundColor}
        $bgIcon={zone.icon}
        $border_radius={otherSize.access_zone_border_radius}
      >
        <AccessZoneItemOverlay
          $zone_padding={otherSize.zone_padding}
          $border_radius={otherSize.access_zone_border_radius}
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
      $border_radius={otherSize.access_zone_border_radius}
    >
      {badge?.isInfinity ? (
        <Image
          src="/infinity.svg"
          alt="infinity"
          width={BadgeInfinityIconSize[paperSize]}
          height={BadgeInfinityIconSize[paperSize]}
        />
      ) : allAccessZones ? (
        allAccessZones.map(renderAccessZones)
      ) : (
        [...Array(13)].map((_, index) => (
          <AccessZoneItem
            key={index}
            $fontSize={textSize.access_zones_placeholder}
            $border_radius={otherSize.access_zone_border_radius}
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
          justify-items: center;
          background-color: #000000;
          align-items: center;
          border-radius: ${props?.$border_radius};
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
  text-align: center;
  color: ${(props) => (props?.$color ? props.$color : '#fff')};
  font-size: ${(props) => props.$fontSize};
  background-color: ${(props) => (props?.$bg ? props.$bg : '#6b7280')};
  font-weight: 600;
  border-radius: ${(props) => props?.$border_radius};
  ${(props) =>
    props.$bgIcon &&
    `
      background-image: url(${props?.$bgIcon});
      background-size: contain;
      background-repeat: repeat;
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
  border-radius: ${(props) => props?.$border_radius};
`;

export default BadgePreviewAccessZones;
