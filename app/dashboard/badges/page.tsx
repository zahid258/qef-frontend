'use client';
import BadgeConfigurationTable from '@/components/tables/badges-table/index';

export default function BadgeConfiguration() {
  const handleCreateClick = () => {
    console.log('Create new configuration clicked');
  };

  return (
    <div className="h-screen w-full flex-grow ps-6 md:flex">
      <div className="flex-grow">
        <BadgeConfigurationTable onCreateClick={handleCreateClick} />
      </div>
    </div>
  );
}
