export const getTextColor = (backgroundColor: string): string => {
  const color = backgroundColor.startsWith('#')
    ? backgroundColor.slice(1)
    : backgroundColor;

  const r = parseInt(color.substring(0, 2), 16);
  const g = parseInt(color.substring(2, 4), 16);
  const b = parseInt(color.substring(4, 6), 16);

  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

  return luminance > 0.179 ? '#000000' : '#FFFFFF';
};
