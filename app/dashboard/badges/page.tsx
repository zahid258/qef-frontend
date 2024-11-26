'use client';
import BadgeConfigurationTable from '@/components/tables/badges-table';

export default function BadgeConfiguration() {
  const handleCreateClick = () => { };

  return <BadgeConfigurationTable onCreateClick={handleCreateClick} />;
}
