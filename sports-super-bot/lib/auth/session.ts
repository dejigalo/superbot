// Simple mock auth for development
// Replace with Clerk, NextAuth, or Supabase Auth in production

import { cookies } from 'next/headers';

export type UserTier = 'lite' | 'pro';

export interface User {
  id: string;
  email: string;
  name: string;
  tier: UserTier;
}

const DEMO_USERS: Record<string, User> = {
  lite: { id: 'lite-user', email: 'lite@example.com', name: 'Lite User', tier: 'lite' },
  pro: { id: 'pro-user', email: 'pro@example.com', name: 'Pro User', tier: 'pro' },
};

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const tier = cookieStore.get('demo-tier')?.value as UserTier | undefined;
  if (tier && DEMO_USERS[tier]) return DEMO_USERS[tier];
  return null;
}

export async function loginAs(tier: UserTier) {
  // In real app this sets a secure session cookie
  return { success: true, tier };
}

export function canAccessPro(user: User | null): boolean {
  return user?.tier === 'pro';
}
