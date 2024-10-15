import axios from 'axios';
import { NextAuthConfig, User } from 'next-auth';
import CredentialProvider from 'next-auth/providers/credentials';
import GithubProvider from 'next-auth/providers/github';

export interface CustomUser extends User {
  token: string;
  role: string;
}

const authConfig: NextAuthConfig = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID ?? '',
      clientSecret: process.env.GITHUB_SECRET ?? ''
    }),
    CredentialProvider({
      credentials: {
        email: {
          type: 'email'
        },
        password: {
          type: 'password'
        }
      },
      async authorize(credentials, req) {
        try {
          console.log('Starting authorization...');
          console.log('Credentials:', credentials);

          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/login`,
            {
              email: credentials?.email,
              password: credentials?.password,
              role: 'super-admin'
            }
          );

          const user: CustomUser = response.data;

          console.log('Response status:', response.status);
          console.log('Response data:', user);

          if (response.status === 200 && user?.token) {
            return {
              email: credentials?.email as string,
              token: user.token,
              role: user.role
            } as CustomUser;
          } else {
            console.log('Authorization failed: Invalid response');
            return null;
          }
        } catch (error) {
          console.error('Login error:', error);
          const typedError = error as any;
          console.error('Error response data:', typedError.response?.data);
          console.error('Error config:', (error as any).config);
          console.error('Error request:', (error as any).request);
          if (error instanceof Error) {
            throw new Error(`Login error: ${error.message}`);
          } else {
            throw new Error('Login error: Unknown error');
          }
        }
      }
    })
  ],
  pages: {
    signIn: '/'
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const customUser = user as unknown as CustomUser;
        token.token = customUser.token;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        (session.user as unknown as CustomUser).token = token.token as string;
      }
      return session;
    }
  }
};

export default authConfig;
