import styled from 'styled-components';
import { BadgeSize } from '../pages/badge-configuration/badge-preview';
import BadgePreviewInfos from './BadgePreviewInfos';
import BadgePreviewAccessZones from './BadgePreviewAccessZones';
import BadgePreviewProfileImage from './BadgePreviewProfileImage';
import { BadgeOtherSizes, BadgeTextSizes, PaperSizes } from './Badge.helper';

type Props = {
  printRef: any;
  isBadgeConfiguration?: boolean;
  isAccreditation?: boolean;
  bgImage?: string | null;
  paperSize: BadgeSize;
  infoList?: any;
  isInfinity?: boolean;
  accessZoneList?: any;
  profileImage?: string | null;
  // hideTitle?: boolean;
  // isEditing?: boolean;
};

const BadgePreview = ({
  isBadgeConfiguration,
  isAccreditation,
  bgImage,
  printRef,
  paperSize,
  isInfinity,
  profileImage,
  infoList,
  accessZoneList
}: Props) => {
  const { width, height } = PaperSizes[paperSize];
  const textSize = BadgeTextSizes[paperSize];
  const otherSize = BadgeOtherSizes[paperSize];

  // To fill access zones completely in the available area
  const fillSpaceInAccessZone = isBadgeConfiguration || isInfinity;

  return (
    <Paper ref={printRef} style={{ width, height }}>
      <div
        className="flex flex-col items-start justify-center"
        style={{
          backgroundImage: isAccreditation ? 'none' : `url(${bgImage})`,
          backgroundColor: isAccreditation ? '#374151' : 'transparent',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          width: '100%',
          height: '100%'
        }}
      >
        <div
          className={`flex h-[${BadgeOtherSizes.MainContent.height}] w-[${BadgeOtherSizes.MainContent.width}] flex-col px-5 py-3`}
        >
          <div
            className={`flex h-[${
              BadgeOtherSizes.ProfileAndAccessZone.height
            }] flex-row gap-[${otherSize.main_gap}] ${
              fillSpaceInAccessZone ? '' : 'items-start'
            } justify-between`}
          >
            <BadgePreviewProfileImage
              otherSize={otherSize}
              textSize={textSize}
              profileImage={profileImage}
            />

            <BadgePreviewAccessZones
              otherSize={otherSize}
              textSize={textSize}
              isInfinity={isInfinity}
              accessZoneList={accessZoneList}
            />
          </div>

          <BadgePreviewInfos
            otherSize={otherSize}
            textSize={textSize}
            infoList={infoList}
          />
        </div>
      </div>
    </Paper>
  );
};

const Paper = styled.div`
  overflow: hidden;
  border: 1px solid #eee;
`;

export default BadgePreview;
