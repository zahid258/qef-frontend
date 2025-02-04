import styled from 'styled-components';
import { useCallback } from 'react';
import { useSession } from 'next-auth/react';
import { useGetAllAccessZones } from '@/react-query/hooks/accessZone/useGetAllAccessZone';
import { CustomUser } from '@/auth.config';
import { useTournament } from '@/context/TournamentContext';
import {
  BadgeOtherSizes,
  BadgeTextSizes,
  BadgePaperTypes,
  PaperSizes
} from './Badge.helper';
import BadgePreviewAccessZones from './BadgePreviewAccessZones';
import BadgePreviewInfos from './BadgePreviewInfos';
import BadgePreviewProfileImage from './BadgePreviewProfileImage';

type Props = {
  printRef: any;
  bgImage?: string | null;
  paperSize: BadgePaperTypes;
  user?: any;
  tournamentId?: string;
  component?: string;
};

type StyledProps = {
  $row_1_col_gap?: string;
  $rows_gap?: string;
  $fillSpace?: boolean;
  $content_gap?: string;
  $margin_top?: string;
};

const BadgePreview = ({
  bgImage,
  printRef,
  paperSize,
  user,
  tournamentId,
  component
}: Props) => {
  const { tournamentId: contextTournamentId } = useTournament();
  const { data: session } = useSession();
  const sessionUser = session?.user as CustomUser;
  const token = sessionUser?.token;

  const TournamentId = tournamentId || contextTournamentId?.toString() || '';

  const { data } = useGetAllAccessZones({
    token,
    tournamentId: TournamentId,
    page: 1,
    limit: 100
  });

  const allAccessZones =
    data?.accessZones.accessZones
      ?.filter((zone) => zone.status === 'active')
      ?.slice(0, 15) || [];

  const { width, height } = PaperSizes[paperSize];
  const otherSize = BadgeOtherSizes[paperSize];
  const textSize = BadgeTextSizes[paperSize];

  const getBadge = useCallback(() => {
    if (!user) return {};

    const name = [user?.firstName, user?.lastName].filter(Boolean).join('|');
    const hasInfiniteSpace = user?.accessZones?.some(
      (zone: any) => zone.name === 'Infinity'
    );

    return {
      infoList: [
        name,
        user.roleCategory,
        user.subRoleCategory,
        user.designation
      ].filter(Boolean),
      isInfinity: hasInfiniteSpace,
      accessZoneList: user.accessZones || [],
      profileImage: user.profileImage,
      regNumber: user.regNumber
    };
  }, [user]);

  const badge = getBadge();

  // To fill access zones completely in the available area
  const fillSpaceInAccessZone = badge?.isInfinity;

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
          $rows_gap={otherSize.main_content_rows_gap}
          $margin_top={otherSize.main_content_margin_top}
        >
          {/* Row 1 : Profile Picture and Information */}
          <Row1Wrapper
            $row_1_col_gap={otherSize.main_gap}
            $fillSpace={fillSpaceInAccessZone}
          >
            <BadgePreviewProfileImage
              otherSize={otherSize}
              textSize={textSize}
              badge={badge}
              paperSize={paperSize}
            />

            <BadgePreviewInfos
              otherSize={otherSize}
              textSize={textSize}
              infoList={badge?.infoList}
            />
          </Row1Wrapper>

          {/* Row 2 : Access Zones */}
          <BadgePreviewAccessZones
            otherSize={otherSize}
            textSize={textSize}
            badge={badge}
            allAccessZones={allAccessZones}
            paperSize={paperSize}
            component={component}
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
  gap: ${(props) => props.$rows_gap};
  ${(props) => (props.$margin_top ? `margin-top: ${props.$margin_top};` : '')};
`;

const Row1Wrapper = styled.div<StyledProps>`
  display: flex;
  height: ${BadgeOtherSizes.ProfileAndAccessZone.height};
  gap: ${(props) => props.$row_1_col_gap};
  ${(props) => (props.$fillSpace ? `` : `align-items: flex-start;`)};
`;

export default BadgePreview;
