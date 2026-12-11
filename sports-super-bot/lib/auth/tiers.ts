// Simple auth + tier gating skeleton
// Expand with NextAuth, Clerk, or Supabase Auth later

export type UserTier = 'lite' | 'pro';

export interface User {
  id: string;
  email: string;
  tier: UserTier;
}

// Mock for now — replace with real session
export function getCurrentUser(): User | null {
  // In real app: check cookies / session
  return { id: 'demo', email: 'demo@example.com', tier: 'lite' };
}

export function canAccessPro(user: User | null): boolean {
  return user?.tier === 'pro';
}

export function gateFeature(user: User | null, feature: 'full-card' | 'chat' | 'history') {
  if (feature === 'full-card' && user?.tier === 'lite') {
    return { allowed: false, message: 'Upgrade to Pro for real-time full cards' };
  }
  return { allowed: true };
}
