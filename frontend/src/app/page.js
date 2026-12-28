'use client';

import { useEffect, useState } from 'react';

export default function HomePage() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    fetch(`${apiUrl}/api/health`)
      .then((res) => res.json())
      .then((data) => setHealth(data))
      .catch(() => setError('Backend server is not reachable'));
  }, []);

  return (
    <main style={{ maxWidth: '640px', margin: '80px auto', padding: '0 16px' }}>
      <h1 style={{ fontSize: '28px', marginBottom: '12px' }}>
        Indian Healthcare At Home
      </h1>
      <p style={{ color: '#4b5563', marginBottom: '24px' }}>
        Next.js frontend starter connected to Node.js and MySQL backend.
      </p>
      <div
        style={{
          padding: '16px',
          background: '#ffffff',
          border: '1px solid #e5e7eb',
          borderRadius: '8px',
        }}
      >
        <strong>API Status: </strong>
        {error ? (
          <span style={{ color: '#dc2626' }}>{error}</span>
        ) : health ? (
          <span style={{ color: health.status === 'ok' ? '#16a34a' : '#d97706' }}>
            {health.status} (database: {health.database})
          </span>
        ) : (
          <span>Checking...</span>
        )}
      </div>
    </main>
  );
}
