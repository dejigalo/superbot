'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function login(tier: 'lite' | 'pro') {
    setLoading(true);
    // Demo: set cookie via API or client
    document.cookie = `demo-tier=${tier}; path=/; max-age=86400`;
    router.push('/picks');
    router.refresh();
  }

  return (
    <main style={{ padding: '2rem', maxWidth: 400, margin: '0 auto', fontFamily: 'system-ui' }}>
      <h1>Login</h1>
      <p>Demo login — choose a tier:</p>
      <button onClick={() => login('lite')} disabled={loading} style={{ display: 'block', margin: '1rem 0', padding: '0.75rem' }}>
        Continue as Lite (free)
      </button>
      <button onClick={() => login('pro')} disabled={loading} style={{ display: 'block', margin: '1rem 0', padding: '0.75rem' }}>
        Continue as Pro
      </button>
      <p style={{ color: '#666', fontSize: 14 }}>Replace with real auth (Clerk / Supabase / NextAuth) later.</p>
    </main>
  );
}
