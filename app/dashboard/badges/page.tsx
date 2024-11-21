'use client';
import BadgeConfigurationTable from '@/components/tables/badges-table';

export default function BadgeConfiguration() {
  const handleCreateClick = () => {};

  return (
    <div className="h-screen w-full flex-grow ps-6 md:flex">
      <div className="flex-grow">
        <BadgeConfigurationTable onCreateClick={handleCreateClick} />
      </div>
    </div>
  );
}
