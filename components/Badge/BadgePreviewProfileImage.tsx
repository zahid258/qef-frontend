import Image from 'next/image';
import styled from 'styled-components';
import { BadgePaperSizesTypes, BadgeProfileImageMaxHeight  } from './Badge.helper';

type Props = {
  otherSize: any;
  textSize: any;
  badge?: any;
  paperSize: BadgePaperSizesTypes;
}

type StyledProps = {
  $main_gap?: string;
  $image_footer_height?: string;
  $info_gap?: string;
  $paperSize: BadgePaperSizesTypes;
}

const BadgePreviewProfileImage = ({ otherSize, textSize, badge, paperSize }: Props) => {
  return (
    <ProfileWrapper $main_gap={otherSize.main_gap} $paperSize={paperSize}>
      {badge?.profileImage ? (
        <ProfileImage
          src={badge?.profileImage}
          alt="Profile"
          width={205}
          height={250}
        />
      ) : (
        <div
          className="relative flex items-center justify-center bg-gray-500 text-black"
          style={{
            height: `100%`,
            width: '100%',
            fontSize: textSize.access_zones
          }}
        >
          Uploaded Image
        </div>
      )}

      <p
        className="pt-[2px] text-gray-500"
        style={{
          height: otherSize.image_footer_height,
          fontSize: textSize.image_footer,
          textAlign: 'center'
        }}
      >
        {badge?.regNumber || 'REG - 00000000'}
      </p>
    </ProfileWrapper>
  );
};

const ProfileWrapper = styled.div<StyledProps>`
  width: calc(40% - ${(props) => props.$main_gap} / 2);
  aspect-ratio: 205/250;
  max-height: ${(props) => BadgeProfileImageMaxHeight[props.$paperSize]};
`;

const ProfileImage = styled(Image)`
  width: 100%;
  height: 100%;
  object-fit: cover;
  margin: auto;
`;
export default BadgePreviewProfileImage;
