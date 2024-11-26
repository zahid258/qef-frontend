import { CreateRoleCategory } from '@/components/forms/role-category-stepper/create-role-category';
import ContainerRoleCategories from '@/components/layout/container-role-stepper';

export default function page() {
  return (
    <ContainerRoleCategories scrollable={true}>
      <CreateRoleCategory />
    </ContainerRoleCategories>
  );
}
