import { Metadata } from 'next';
import ActivityLogs from '@/components/pages/activity-log/ActivityLogs';

export const metadata: Metadata = {
  title: 'Tournament Management Portal - Super Admin',
  description: 'Tournament Management Portal - Super Admin'
};

const ActivityLog = () => {
  return <ActivityLogs />;
};

export default ActivityLog;
