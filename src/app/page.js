'use client';
import { useState, useEffect } from 'react';

export default function Home() {
  const [name, setName] = useState('');
  const [pass, setPass] = useState('');
  const [mode, setMode] = useState('login');
  const [auth, setAuth] = useState(false);

  useEffect(() => {
    const cookies = document.cookie.split(';').map(c => c.trim());
    const authCookie = cookies.find(c => c.startsWith('auth='));
    setAuth(authCookie === 'auth=loggedin');
  }, []);

  const handleSubmit = async () => {
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, pass }),
      });

      let data;
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (res.ok) {
        setAuth(true);
      } else {
        alert(data.error || 'Unknown error');
      }
    } catch {
      alert('Network error or server down');
    }
  };

  const logout = () => {
    document.cookie = 'auth=; Path=/; Max-Age=0';
    setAuth(false);
    setName('');
    setPass('');
  };

  return (
    <main className="p-6 max-w-md mx-auto text-center">
      {auth ? (
        <>
          <h1 className="text-2xl mb-4">Welcome, {name}!</h1>
          <button
            className="px-4 py-2 bg-red-600 text-white rounded"
            onClick={logout}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <h2 className="text-xl mb-4">{mode === 'login' ? 'Login' : 'Signup'}</h2>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="border p-2 w-full mb-3"
          />
          <input
            type="password"
            placeholder="Pass"
            value={pass}
            onChange={e => setPass(e.target.value)}
            className="border p-2 w-full mb-3"
          />
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded w-full"
            onClick={handleSubmit}
          >
            {mode === 'login' ? 'Login' : 'Signup'}
          </button>
          <p
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            className="mt-4 text-blue-600 cursor-pointer"
          >
            Switch to {mode === 'login' ? 'Signup' : 'Login'}
          </p>
        </>
      )}
    </main>
  );
}
