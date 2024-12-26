import styled from 'styled-components';
import { useMemo } from 'react';
import {
  BadgeOtherSizes,
  BadgeTextSizes,
  BadgePaperTypes,
  PaperSizes,
  formatBadgeNameString
} from './Badge.helper';
import BadgePreviewAccessZones from './BadgePreviewAccessZones';
import BadgePreviewInfos from './BadgePreviewInfos';
import BadgePreviewProfileImage from './BadgePreviewProfileImage';

type Props = {
  printRef: any;
  isBadgeConfiguration?: boolean;
  bgImage?: string | null;
  paperSize: BadgePaperTypes;
  user?: any;
};

type StyledProps = {
  $main_gap?: string;
  $fillSpace?: boolean;
  $content_gap?: string;
};

const BadgePreview = ({
  isBadgeConfiguration,
  bgImage,
  printRef,
  paperSize,
  user
}: Props) => {
  const { width, height } = PaperSizes[paperSize];
  const otherSize = BadgeOtherSizes[paperSize];
  const textSize = BadgeTextSizes[paperSize];

  const formattedNameString = useMemo(
    () => formatBadgeNameString(user?.firstName, user?.lastName),
    [user?.firstName, user?.lastName]
  );

  const hasInfiniteSpace = useMemo(
    () => user.accessZones?.some((zone: any) => zone.name === 'Infinity'),
    [user.accessZones]
  );

  const badge = useMemo(
    () => ({
      infoList: [
        formattedNameString,
        user.designation,
        user.affiliation,
        user.nationality,
        user.passportNumber
      ].filter(Boolean),
      isInfinity: hasInfiniteSpace,
      accessZoneList: user.accessZones || [],
      profileImage: user.profileImage,
      regNumber: user.regNumber
    }),
    [formattedNameString, user, hasInfiniteSpace]
  );

  // To fill access zones completely in the available area
  const fillSpaceInAccessZone = isBadgeConfiguration || badge?.isInfinity;

  return (
    <Paper
      ref={printRef}
      className="badge-preview-paper"
      style={{ width, height }}
    >
      <MainWrapper
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundColor: 'transparent',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Left Side Content */}
        <ContentWrapper
          className="px-5 py-3"
          $content_gap={otherSize.content_gap}
        >
          {/* Row 1 : Profile Picture and Access Zone */}
          <Row1Wrapper
            $main_gap={otherSize.main_gap}
            $fillSpace={fillSpaceInAccessZone}
          >
            <BadgePreviewProfileImage
              otherSize={otherSize}
              textSize={textSize}
              badge={badge}
              paperSize={paperSize}
            />

            <BadgePreviewAccessZones
              otherSize={otherSize}
              textSize={textSize}
              badge={badge}
              paperSize={paperSize}
            />
          </Row1Wrapper>

          {/* Row 2 : Information */}
          <BadgePreviewInfos
            otherSize={otherSize}
            textSize={textSize}
            infoList={badge?.infoList}
          />
        </ContentWrapper>
      </MainWrapper>
    </Paper>
  );
};

const Paper = styled.div`
  overflow: hidden;
  /* border: 1px solid #eee; */
  /* clip-path: inset(0 50% 0 0);  */
`;

const MainWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  width: 100%;
  height: 100%;
`;

const ContentWrapper = styled.div<StyledProps>`
  display: flex;
  flex-direction: column;
  height: ${BadgeOtherSizes.MainContent.height};
  width: ${BadgeOtherSizes.MainContent.width};
  gap: ${(props) => props.$content_gap};
`;

const Row1Wrapper = styled.div<StyledProps>`
  display: flex;
  height: ${BadgeOtherSizes.ProfileAndAccessZone.height};
  gap: ${(props) => props.$main_gap};
  ${(props) => (props.$fillSpace ? `` : `align-items: flex-start;`)};
  justify-content: space-between;
`;

export default BadgePreview;
