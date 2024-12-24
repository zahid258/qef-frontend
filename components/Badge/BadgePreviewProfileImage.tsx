import Image from 'next/image';
import styled from 'styled-components';

type Props = {
  otherSize: any;
  profileImage?: string | null;
  textSize: any;
};

type StyledProps = {
  $main_gap?: string;
  $image_footer_height?: string;
  $info_gap?: string;
};

const BadgePreviewProfileImage = ({
  otherSize,
  profileImage,
  textSize
}: Props) => {
  return (
    <ProfileWrapper $main_gap={otherSize.main_gap}>
      {profileImage ? (
        <ProfileImage
          src={profileImage}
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
          fontSize: textSize.image_footer
        }}
      >
        ID: 000000000 Badge #000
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
