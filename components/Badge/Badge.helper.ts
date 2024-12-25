export const PaperSizes = {
  A4: { width: '297mm', height: '210mm' }, // Landscape dimensions
  A5: { width: '210mm', height: '148mm' },
  A6: { width: '148mm', height: '105mm' },
  A7: { width: '105mm', height: '74mm' }
};

export const PaperScaleSize = {
  A4: 0.55,
  A5: 0.7,
  A6: 0.9,
  A7: 1
};

export const BadgeTextSizes = {
  A4: {
    image_footer: '9px',
    access_zones: '12px',
    info_title: '26px',
    info: '18px'
  },
  A5: {
    image_footer: '8px',
    access_zones: '10px',
    info_title: '22px',
    info: '14px'
  },
  A6: {
    image_footer: '5px',
    access_zones: '8px',
    info_title: '14px',
    info: '10px'
  },
  A7: {
    image_footer: '4px',
    access_zones: '6px',
    info_title: '12px',
    info: '7px'
  }
};

export const BadgeOtherSizes = {
  // General
  MainContent: { width: '50%', height: '70%' },
  ProfileAndAccessZone: { height: '60%', width: '100%' },
  Information: { height: '40%', width: '100%' },

  // Paper based
  A4: {
    main_gap: '8px',
    zone_padding: '8px',
    image_footer_height: '20px',
    info_gap: '5%'
  },
  A5: {
    main_gap: '6px',
    zone_padding: '6px',
    image_footer_height: '15px',
    info_gap: '4%'
  },
  A6: {
    main_gap: '4px',
    zone_padding: '4px',
    image_footer_height: '12px',
    info_gap: '3%'
  },
  A7: {
    main_gap: '2px',
    zone_padding: '2px',
    image_footer_height: '8px',
    info_gap: '2%'
  }
};
