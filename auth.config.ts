import axios from 'axios';
import { NextAuthConfig, User } from 'next-auth';
import CredentialProvider from 'next-auth/providers/credentials';
import GithubProvider from 'next-auth/providers/github';
import jwt from 'jsonwebtoken';

export interface CustomUser extends User {
  token: string;
  user_id: string;
  role: string;
  first_name: string;
  last_name: string;
  email: string;
  created_at: string;
  permissions: string[];
  expires: string;
}

const authConfig: NextAuthConfig = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID ?? '',
      clientSecret: process.env.GITHUB_SECRET ?? ''
    }),
    CredentialProvider({
      credentials: {
        email: { type: 'email' },
        password: { type: 'password' },
        reg_num: { type: 'text' }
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
              reg_num: credentials?.reg_num
            }
          );

          const { token, user } = response.data;
          const {
            user_id,
            first_name,
            last_name,
            email,
            created_at,
            role,
            permissions
          } = user;

          console.log('Response status:', response.status);
          console.log('Response data:', response.data);

          if (response.status === 200 && token) {
            const decodedToken: any = jwt.decode(token);
            const expires = new Date(decodedToken.exp * 1000).toISOString();

            return {
              token,
              role,
              user_id,
              first_name,
              last_name,
              email,
              created_at,
              permissions,
              expires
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
        token.user_id = customUser.user_id;
        token.first_name = customUser.first_name;
        token.last_name = customUser.last_name;
        token.email = customUser.email;
        token.created_at = customUser.created_at;
        token.role = customUser.role;
        token.permissions = customUser.permissions;
        token.expires = customUser.expires;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        (session.user as unknown as CustomUser).token = token.token as string;
        (session.user as unknown as CustomUser).user_id =
          token.user_id as string;
        (session.user as unknown as CustomUser).first_name =
          token.first_name as string;
        (session.user as unknown as CustomUser).last_name =
          token.last_name as string;
        (session.user as unknown as CustomUser).email = token.email as string;
        (session.user as unknown as CustomUser).created_at =
          token.created_at as string;
        (session.user as unknown as CustomUser).role = token.role as string;
        (session.user as unknown as CustomUser).permissions =
          token.permissions as string[];
        (session.user as unknown as CustomUser).expires =
          token.expires as string;
      }
      return session;
    }
  },

  session: {
    strategy: 'jwt',
    maxAge: 2 * 24 * 60 * 60
  },
  trustHost: true
};

export default authConfig;
