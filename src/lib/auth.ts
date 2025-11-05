import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { supabase } from '@/lib/supabase';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: 'wallet',
      name: 'Solana Wallet',
      credentials: {
        message: { label: 'Message', type: 'text' },
        signature: { label: 'Signature', type: 'text' },
        walletAddress: { label: 'Wallet Address', type: 'text' },
      },
      async authorize(credentials) {
        if (!credentials?.message || !credentials?.signature || !credentials?.walletAddress) {
          return null;
        }

        try {
          // In a real implementation, you would verify the signature here
          // For now, we'll just validate the format
          if (!credentials.message || !credentials.signature || !credentials.walletAddress) {
            return null;
          }

          // Find or create user
          let { data: user, error: findError } = await supabase
            .from('users')
            .select('*')
            .eq('wallet_address', credentials.walletAddress)
            .single();

          if (findError && findError.code === 'PGRST116') {
            // User not found, create new user
            const { data: newUser, error: createError } = await supabase
              .from('users')
              .insert({
                wallet_address: credentials.walletAddress,
                email: `${credentials.walletAddress}@wallet.local`, // Placeholder email
                role: 'CONSUMER',
              })
              .select()
              .single();

            if (createError) {
              console.error('Error creating user:', createError);
              return null;
            }
            user = newUser;
          } else if (findError) {
            console.error('Error finding user:', findError);
            return null;
          }

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            image: user.image,
            role: user.role,
            walletAddress: user.wallet_address || undefined,
            verified: user.verified,
          };
        } catch (error) {
          console.error('Wallet auth error:', error);
          return null;
        }
      },
    }),
    CredentialsProvider({
      id: 'email',
      name: 'Email',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // In a real app, you'd verify the password hash
        // For now, we'll just find the user by email
        const { data: user, error } = await supabase
          .from('users')
          .select('*')
          .eq('email', credentials.email)
          .single();

        if (error || !user) {
          return null;
        }

        // TODO: Implement proper password verification
        // const isValidPassword = await bcrypt.compare(credentials.password, user.password);

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role,
          walletAddress: user.wallet_address || undefined,
          verified: user.verified,
        };
      },
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.walletAddress = user.walletAddress;
        token.verified = user.verified;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub!;
        session.user.role = token.role as string;
        session.user.walletAddress = token.walletAddress as string;
        session.user.verified = token.verified as boolean;
      }
      return session;
    },
  },
  pages: {
    signIn: '/auth/signin',
  },
};
