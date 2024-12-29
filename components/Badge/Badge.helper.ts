export const PaperSizes = {
  A4: { width: '297mm', height: '210mm' },
  A5: { width: '210mm', height: '148mm' },
  A6: { width: '148mm', height: '105mm' },
  A7: { width: '105mm', height: '74mm' }
};

export type BadgePaperTypes = keyof typeof PaperSizes;

export const PaperScaleSize = {
  A4: 0.7,
  A5: 0.9,
  A6: 1.1,
  A7: 1.4
};

export const BadgeProfileImageMaxHeight = {
  A4: '220px',
  A5: '168px',
  A6: '110px',
  A7: '78px'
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
    access_zones: '25px',
    access_zones_placeholder: '16px',
    info_title: '32px',
    info: '22px'
  },
  A5: {
    image_footer: '10px',
    access_zones: '19px',
    access_zones_placeholder: '12px',
    info_title: '22px',
    info: '14px'
  },
  A6: {
    image_footer: '8px',
    access_zones: '14px',
    access_zones_placeholder: '8px',
    info_title: '16px',
    info: '11px'
  },
  A7: {
    image_footer: '6px',
    access_zones: '9px',
    access_zones_placeholder: '6px',
    info_title: '12px',
    info: '8px'
  }
};

export const BadgeOtherSizes = {
  // General
  MainContent: { width: '50%', height: '70%' },
  ProfileAndAccessZone: { height: '50%', width: '100%' },
  Information: { height: '50%', width: '100%' },

  // Paper based
  A4: {
    main_gap: '8px',
    zone_padding: '2px',
    image_footer_height: '28px',
    info_gap: '3%',
    main_content_gap: '24px',
    main_content_margin_top: '4%',
    access_zone_border_radius: '10px'
  },
  A5: {
    main_gap: '6px',
    zone_padding: '2px',
    image_footer_height: '24px',
    info_gap: '4%',
    main_content_gap: '20px',
    main_content_margin_top: '3%',
    access_zone_border_radius: '8px'
  },
  A6: {
    main_gap: '4px',
    zone_padding: '2px',
    image_footer_height: '20px',
    info_gap: '3%',
    main_content_gap: '16px',
    main_content_margin_top: '2%',
    access_zone_border_radius: '6px'
  },
  A7: {
    main_gap: '2px',
    zone_padding: '1.5px',
    image_footer_height: '16px',
    info_gap: '2%',
    main_content_gap: '12px',
    main_content_margin_top: '1%',
    access_zone_border_radius: '3px'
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
