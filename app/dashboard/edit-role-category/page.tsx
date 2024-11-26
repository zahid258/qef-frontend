import { EditRoleCategory } from '@/components/forms/edit-role-category-stepper/edit-role-category-stepper';
import ContainerRoleCategories from '@/components/layout/container-role-stepper';

export default function page() {
  return (
    <ContainerRoleCategories scrollable={true}>
      <EditRoleCategory />
    </ContainerRoleCategories>
  );
}
