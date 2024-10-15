'use client';
import { createContext, useContext } from 'react';
import { useGetUserByEmail } from '@/react-query/hooks/adminUser/useGetUserByEmail';
import { useSession } from 'next-auth/react';
import { CustomUser } from '@/auth.config';

interface UserResponse {
  first_name: string;
  last_name: string;
  created_on: string;
  role: string;
  email: string;
  ok: boolean;
}

interface UserContextType {
  user: UserResponse | null;
  loading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const { data: session } = useSession();
  const person = session?.user as CustomUser;
  const token = person?.token;
  const email = person?.email || '';

  const {
    data: userData,
    isLoading: isUserLoading,
    isError: userError,
    isSuccess: userSuccess
  } = useGetUserByEmail({
    token,
    email
  });

  return (
    <UserContext.Provider
      value={{ user: userData || null, loading: isUserLoading }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
