import React from 'react';

interface TruncatedNameProps {
  name: string;
  maxLength?: number;
}

const TruncatedName: React.FC<TruncatedNameProps> = ({
  name,
  maxLength = 14
}) => {
  const truncateName = (name: string, maxLength: number): string => {
    if (!name) return '';
    return name.length > maxLength
      ? name.substring(0, maxLength).concat('...')
      : name;
  };

  return truncateName(name, maxLength);
};

export default TruncatedName;
