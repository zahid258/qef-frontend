import { CreateRoleCategory } from '@/components/forms/role-category-stepper/create-role-category';
import PageContainer from '@/components/layout/page-container';

export default function page() {
  return (
    <PageContainer scrollable={true}>
      <CreateRoleCategory />
    </PageContainer>
  );
}
