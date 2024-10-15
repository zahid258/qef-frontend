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
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/login`,
            {
              email: credentials?.email,
              password: credentials?.password,
              role: 'super-admin'
            }
          );

          const user: CustomUser = response.data;

          if (response.status === 200 && user?.token) {
            return {
              email: credentials?.email as string,
              token: user.token,
              role: user.role
            } as CustomUser;
          } else {
            return null;
          }
        } catch (error) {
          throw new Error(`Login error: ${error}`);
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
