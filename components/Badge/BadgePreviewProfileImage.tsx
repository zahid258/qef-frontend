import Image from 'next/image';
import styled from 'styled-components';

type Props = {
  otherSize: any;
  textSize: any;
  badge?: any;
};

type StyledProps = {
  $main_gap?: string;
  $image_footer_height?: string;
  $info_gap?: string;
};

const BadgePreviewProfileImage = ({ otherSize, textSize, badge }: Props) => {
  return (
    <ProfileWrapper $main_gap={otherSize.main_gap}>
      {badge?.profileImage ? (
        <ProfileImage
          src={badge?.profileImage}
          alt="Profile"
          width={130}
          height={165.3}
        />
      ) : (
        <div
          className="relative flex items-center justify-center bg-gray-500 text-black"
          style={{
            height: `calc(100% - ${otherSize.image_footer_height})`,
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
  height: 100%;
`;

const ProfileImage = styled(Image)`
  width: 100%;
  max-height: 100%;
  object-fit: cover;
  margin: auto;
`;
export default BadgePreviewProfileImage;
