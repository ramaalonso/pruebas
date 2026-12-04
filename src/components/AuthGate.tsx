import React, { useEffect, useState } from 'react';
import { PRUEBAS } from '../pruebas';
import { describeLoginError, getIdToken, hasStoredSession, signIn } from '../services/firebaseAuth';

type Estado = 'verificando' | 'fuera' | 'dentro';

/** Shows a login screen until the owner signs in with Firebase; then renders the app. */
export const AuthGate: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [estado, setEstado] = useState<Estado>(() => (hasStoredSession() ? 'verificando' : 'fuera'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (estado !== 'verificando') return;
    getIdToken().then(token => setEstado(token ? 'dentro' : 'fuera'));
  }, [estado]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnviando(true);
    setError(null);
    try {
      await signIn(email.trim(), password);
      setPassword('');
      setEstado('dentro');
    } catch (err: any) {
      setError(describeLoginError(String(err?.message)));
    } finally {
      setEnviando(false);
    }
  };

  if (PRUEBAS || estado === 'dentro') return <>{children}</>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0a351a] to-[#0f4b25] p-5">
      <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-10 w-full max-w-sm text-center">
        <img src="logo.webp" alt="Yerbazo" className="w-16 h-16 rounded-full mx-auto mb-4 shadow" />
        <h1 className="text-2xl font-black text-[#0f4b25] font-display">Yerbazo Analytics</h1>
        {estado === 'verificando' ? (
          <p className="text-sm text-stone-500 mt-4">Verificando sesión…</p>
        ) : (
          <>
            <p className="text-sm text-stone-500 mt-1 mb-6">Ingresá con tu usuario de Firebase.</p>
            <form onSubmit={handleSubmit} className="space-y-3 text-left">
              <div>
                <label htmlFor="login-email" className="text-xs font-bold text-[#0f4b25]">Email</label>
                <input
                  id="login-email"
                  type="email"
                  required
                  autoFocus
                  autoComplete="username"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="mt-1 w-full border border-stone-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f4b25]"
                />
              </div>
              <div>
                <label htmlFor="login-password" className="text-xs font-bold text-[#0f4b25]">Contraseña</label>
                <input
                  id="login-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="mt-1 w-full border border-stone-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f4b25]"
                />
              </div>
              {error && <p className="text-xs font-bold text-rose-700 bg-rose-50 rounded-lg px-3 py-2">{error}</p>}
              <button
                type="submit"
                disabled={enviando}
                className="w-full bg-[#0f4b25] text-[#ece7d7] font-bold rounded-lg py-3 text-sm disabled:opacity-60 cursor-pointer"
              >
                {enviando ? 'Ingresando…' : 'Iniciar sesión'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthGate;
