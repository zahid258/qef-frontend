import { NextAuthConfig, User } from 'next-auth';
import CredentialProvider from 'next-auth/providers/credentials';
import GithubProvider from 'next-auth/providers/github';

export interface CustomUser extends User {
  token: string;
  role: string;
  first_name: string;
  last_name: string;
  email: string;
  created_at: string;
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
        password: { type: 'password' }
      },
      async authorize(credentials, req) {
        // Bypassing the login for development purposes
        const devUser: CustomUser = {
          token: 'dev-token',
          role: 'super-admin',
          first_name: 'Dev',
          last_name: 'User',
          email: 'superadmin@example.com',
          created_at: new Date().toISOString()
        };

        console.log('Bypassing login - returning dev user:', devUser);
        return devUser;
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
        token.first_name = customUser.first_name;
        token.last_name = customUser.last_name;
        token.email = customUser.email;
        token.created_at = customUser.created_at;
        token.role = customUser.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        (session.user as unknown as CustomUser).token = token.token as string;
        (session.user as unknown as CustomUser).first_name =
          token.first_name as string;
        (session.user as unknown as CustomUser).last_name =
          token.last_name as string;
        (session.user as unknown as CustomUser).email = token.email as string;
        (session.user as unknown as CustomUser).created_at =
          token.created_at as string;
        (session.user as unknown as CustomUser).role = token.role as string;
      }
      return session;
    }
  }
};

export default authConfig;
