import styled from 'styled-components';
import { BadgeSize } from '../pages/badge-configuration/badge-preview';
import { BadgeOtherSizes, BadgeTextSizes, PaperSizes } from './Badge.helper';
import BadgePreviewAccessZones from './BadgePreviewAccessZones';
import BadgePreviewInfos from './BadgePreviewInfos';
import BadgePreviewProfileImage from './BadgePreviewProfileImage';

type Props = {
  printRef: any;
  isBadgeConfiguration?: boolean;
  isAccreditation?: boolean;
  bgImage?: string | null;
  paperSize: BadgeSize;
  user?: any;
};

type StyledProps = {
  $main_gap?: string;
  $fillSpace?: boolean;
};

const BadgePreview = ({
  isBadgeConfiguration,
  isAccreditation,
  bgImage,
  printRef,
  paperSize,
  user
}: Props) => {
  const { width, height } = PaperSizes[paperSize];
  const textSize = BadgeTextSizes[paperSize];
  const otherSize = BadgeOtherSizes[paperSize];

  // Data for the badge
  const badge = user
    ? {
        infoList: [
          [user.firstName, user.lastName].filter(Boolean).join('|'),
          user.designation,
          user.roleCategory,
          user.subRoleCategory
        ],
        isInfinity: user.accessZones?.some(
          (zone: any) => zone.name === 'Infinity'
        ),
        accessZoneList: user.accessZones,
        profileImage: user.profileImage,
        regNumber: user.regNumber
      }
    : {};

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
          backgroundImage: isAccreditation ? 'none' : `url(${bgImage})`,
          backgroundColor: isAccreditation ? '#374151' : 'transparent',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Left Side Content */}
        <ContentWrapper
          className="px-5 py-3"
          style={{ gap: otherSize.content_gap }}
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

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: ${BadgeOtherSizes.MainContent.height};
  width: ${BadgeOtherSizes.MainContent.width};
`;

const Row1Wrapper = styled.div<StyledProps>`
  display: flex;
  height: ${BadgeOtherSizes.ProfileAndAccessZone.height};
  gap: ${(props) => props.$main_gap};
  ${(props) => (props.$fillSpace ? `` : `align-items: flex-start;`)};
  justify-content: space-between;
`;

export default BadgePreview;
