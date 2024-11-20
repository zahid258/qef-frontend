// utils/hasPermission.ts
export const hasPermission = (
  permissions: string[] | undefined,
  requiredPermissions: string | string[]
): boolean => {
  if (!permissions || permissions.length === 0) return false;

  if (permissions.includes('All Permissions')) return true;

  // Handle single string permission
  if (typeof requiredPermissions === 'string') {
    return permissions.includes(requiredPermissions);
  }

  // Handle array of required permissions
  return requiredPermissions.some((perm) => permissions.includes(perm));
};
