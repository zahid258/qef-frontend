export const PaperSizes = {
  A4: { width: '297mm', height: '210mm' },
  A5: { width: '210mm', height: '148mm' },
  A6: { width: '148mm', height: '105mm' },
  A7: { width: '105mm', height: '74mm' }
};

export type BadgePaperSizesTypes = keyof typeof PaperSizes;

export const PaperScaleSize = {
  A4: 0.7,
  A5: 0.9,
  A6: 1.1,
  A7: 1.4
};

export const BadgeProfileImageMaxHeight = {
  A4: '250px',
  A5: '171px',
  A6: '114px',
  A7: '76px'
};

export const BadgeInfinityIconSize = {
  A4: 65,
  A5: 45,
  A6: 35,
  A7: 25
};

export const BadgeTextSizes = {
  A4: {
    image_footer: '12px',
    access_zones: '12px',
    info_title: '32px',
    info: '22px'
  },
  A5: {
    image_footer: '10px',
    access_zones: '10px',
    info_title: '22px',
    info: '14px'
  },
  A6: {
    image_footer: '8px',
    access_zones: '8px',
    info_title: '16px',
    info: '11px'
  },
  A7: {
    image_footer: '6px',
    access_zones: '6px',
    info_title: '12px',
    info: '8px'
  }
};

export const BadgeOtherSizes = {
  // General
  MainContent: { width: '50%', height: '70%' },
  ProfileAndAccessZone: { height: '50%', width: '100%' },
  Information: { height: '40%', width: '100%' },

  // Paper based
  A4: {
    main_gap: '8px',
    zone_padding: '14.5px',
    image_footer_height: '28px',
    info_gap: '5%',
    content_gap: '24px'
  },
  A5: {
    main_gap: '6px',
    zone_padding: '8.5px',
    image_footer_height: '24px',
    info_gap: '4%',
    content_gap: '20px'
  },
  A6: {
    main_gap: '4px',
    zone_padding: '5px',
    image_footer_height: '20px',
    info_gap: '3%',
    content_gap: '16px'
  },
  A7: {
    main_gap: '2px',
    zone_padding: '3px',
    image_footer_height: '16px',
    info_gap: '2%',
    content_gap: '12px'
  }
};

export const getBadgeName = (nameInfo?: string): string[] => {
  if (!nameInfo) return [];

  const [firstName = '', lastName = ''] = nameInfo.split('|');

  if (firstName === lastName && firstName.includes(' ')) {
    const nameParts = firstName.split(' ');
    return [nameParts[0], nameParts.slice(1).join(' ')];
  }

  if (firstName === lastName) {
    return [firstName];
  }

  return [firstName, lastName].filter(Boolean);
};

export const formatBadgeNameString = (firstName?: string, lastName?: string): string => {
  if (!firstName && !lastName) return '';
  return [firstName, lastName].filter(Boolean).join('|');
};

interface BadgeData {
  infoList: string[];
  isInfinity: boolean;
  accessZoneList: any[];
  profileImage?: string;
  regNumber?: string;
}

export const createBadgeData = (
  user: any,
  formattedNameString: string
): BadgeData | Record<string, never> => {
  if (!user) return {};

  return {
    infoList: [
      formattedNameString,
      user.designation,
      user.affiliation,
      user.nationality,
      user.passportNumber
    ].filter(Boolean),
    isInfinity: user.accessZones?.some(
      (zone: any) => zone.name === 'Infinity'
    ),
    accessZoneList: user.accessZones || [],
    profileImage: user.profileImage,
    regNumber: user.regNumber
  };
};
