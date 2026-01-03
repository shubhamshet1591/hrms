import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';

export const { auth, signIn, signOut, handlers } = NextAuth({
    ...authConfig,
    providers: [
        Credentials({
            async authorize(credentials) {
                // TODO: Implement actual database verification using Prisma
                const parsedCredentials = z
                    .object({ email: z.string().email(), password: z.string().min(6) })
                    .safeParse(credentials);

                if (parsedCredentials.success) {
                    // Placeholder for dev:
                    const { email, password } = parsedCredentials.data;
                    if (email === 'admin@hrms.com' && password === 'admin123') {
                        return { id: 'admin-id', name: 'Admin User', email: email, role: 'ADMIN' };
                    }
                }
                return null;
            },
        }),
    ],
});
