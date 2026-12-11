'use client';

import { useState } from 'react';

export default function ChatPage() {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const tier = typeof document !== 'undefined' ? document.cookie.match(/demo-tier=(\w+)/)?.[1] : null;

  if (tier !== 'pro') {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Pro Feature</h2>
        <p>Interactive chat is available on the Pro plan.</p>
        <a href="/login">Upgrade</a>
      </div>
    );
  }

  async function send() {
    if (!input.trim()) return;
    const userMsg = { role: 'user', content: input };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setLoading(true);

    // Placeholder — wire to Grok API later
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'assistant', content: 'Pro chat response placeholder. Wire to Grok with user context + performance history next.' }]);
      setLoading(false);
    }, 800);
  }

  return (
    <div style={{ padding: '2rem', maxWidth: 700, margin: '0 auto', fontFamily: 'system-ui' }}>
      <h1>Personalized Chat</h1>
      <div style={{ border: '1px solid #ddd', borderRadius: 8, height: 400, overflowY: 'auto', padding: '1rem', marginBottom: '1rem' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ margin: '0.5rem 0', textAlign: msg.role === 'user' ? 'right' : 'left' }}>
            <strong>{msg.role === 'user' ? 'You' : 'Super Bot'}:</strong> {msg.content}
          </div>
        ))}
        {loading && <p>Thinking...</p>}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Ask for a personalized parlay..."
          style={{ flex: 1, padding: '0.5rem' }}
        />
        <button onClick={send} disabled={loading}>Send</button>
      </div>
    </div>
  );
}
