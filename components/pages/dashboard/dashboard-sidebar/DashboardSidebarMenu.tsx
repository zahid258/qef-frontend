import { DashboardSidebarMenuItems } from './DashboardSidebarMenuItems';
import {
  dashboardFirstMenuItems,
  dashboardSecondMenuItems
} from './DashboardSidebar.helper';

const DashboardSidebarMenu = () => {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-4 py-4">
        <DashboardSidebarMenuItems items={dashboardFirstMenuItems} />
      </div>
      <div className="space-y-4 pb-4">
        <DashboardSidebarMenuItems items={dashboardSecondMenuItems} />
      </div>
    </div>
  );
};

export default DashboardSidebarMenu;
