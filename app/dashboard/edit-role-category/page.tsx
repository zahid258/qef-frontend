import { EditRoleCategory } from '@/components/forms/edit-role-category-stepper/edit-role-category-stepper';
import PageContainer from '@/components/layout/page-container';

export default function page() {
  return (
    <PageContainer scrollable={true}>
      <EditRoleCategory />
    </PageContainer>
  );
}
