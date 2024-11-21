// context/UserPermissionsContext.tsx
'use client';
import { CustomUser } from '@/auth.config';
import { signOut, useSession } from 'next-auth/react';
import React, {
  createContext,
  useContext,
  ReactNode,
  useEffect,
  useState
} from 'react';

type UserPermissionsContextType = {
  permissions: string[];
  loading: boolean;
  hasPermission: (permission: string | string[]) => boolean;
};

const UserPermissionsContext = createContext<
  UserPermissionsContextType | undefined
>(undefined);

export const UserPermissionsProvider: React.FC<{ children: ReactNode }> = ({
  children
}) => {
  const [permissions, setPermissions] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const userPermissions = user?.permissions || [];

  useEffect(() => {
    const fetchPermissions = async () => {
      try {
        if (!userPermissions || userPermissions.length === 0) {
          console.warn('No permissions found for the user, signing out...');
          await signOut();
          return;
        }
        setPermissions(userPermissions || []);
      } catch (error) {
        console.error('Failed to fetch user session:', error);
        await signOut();
      } finally {
        setLoading(false);
      }
    };

    fetchPermissions();
  }, [userPermissions]);
  const hasPermission = (permission: string | string[]) => {
    if (permissions.includes('All Permissions')) return true;

    if (Array.isArray(permission)) {
      return permission.some((perm) => permissions.includes(perm));
    }
    return permissions.includes(permission);
  };

  return (
    <UserPermissionsContext.Provider
      value={{ permissions, loading, hasPermission }}
    >
      {children}
    </UserPermissionsContext.Provider>
  );
};

// Custom hook to use the user permissions context
export const useUserPermissions = (): UserPermissionsContextType => {
  const context = useContext(UserPermissionsContext);
  if (!context) {
    throw new Error(
      'useUserPermissions must be used within a UserPermissionsProvider'
    );
  }
  return context;
};
