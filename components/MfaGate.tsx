'use client';

import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { supabase } from '@/lib/supabase';

type State = 'loading' | 'enroll' | 'verify' | 'ok' | 'error';

// Shows children only after the admin has passed the 6-digit authenticator code (aal2).
export default function MfaGate({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>('loading');
  const [factorId, setFactorId] = useState('');
  const [qr, setQr] = useState('');
  const [secret, setSecret] = useState('');
  const [code, setCode] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    init();
  }, []);

  async function init() {
    const { data: aal, error } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (error || !aal) {
      setErr(error?.message ?? 'Could not check security status.');
      setState('error');
      return;
    }
    if (aal.currentLevel === 'aal2') {
      setState('ok');
      return;
    }
    const { data: factors } = await supabase.auth.mfa.listFactors();
    const verified = factors?.totp.find((f) => f.status === 'verified');
    if (verified) {
      setFactorId(verified.id);
      setState('verify');
      return;
    }
    const { data, error: enrollErr } = await supabase.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'Admin' });
    if (enrollErr || !data) {
      setErr(enrollErr?.message ?? 'Could not set up authenticator.');
      setState('error');
      return;
    }
    setFactorId(data.id);
    setQr(data.totp.qr_code);
    setSecret(data.totp.secret);
    setState('enroll');
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setErr('');
    const { data: challenge, error: chErr } = await supabase.auth.mfa.challenge({ factorId });
    if (chErr || !challenge) {
      setErr(chErr?.message ?? 'Could not start verification.');
      return;
    }
    const { error } = await supabase.auth.mfa.verify({ factorId, challengeId: challenge.id, code });
    if (error) {
      setErr('Wrong or expired code. Try the newest 6-digit code.');
      return;
    }
    await supabase.auth.refreshSession();
    setState('ok');
  }

  if (state === 'ok') return <>{children}</>;
  if (state === 'loading') return <p className="p-10 text-zinc-400">Checking security...</p>;
  if (state === 'error') return <p className="p-10 text-red-300">{err}</p>;

  return (
    <form onSubmit={submit} className="glass mx-auto mt-16 w-[min(100%-2rem,28rem)] space-y-4 p-8">
      <h2 className="text-xl font-black">Two-step verification</h2>
      {state === 'enroll' && (
        <>
          <p className="text-sm text-zinc-300">Scan this QR code with Google Authenticator or Microsoft Authenticator, then enter the 6-digit code.</p>
          <img src={qr} alt="Authenticator QR code" className="mx-auto h-44 w-44 rounded bg-white p-2" />
          <p className="break-all text-xs text-zinc-400">Backup key: {secret}</p>
        </>
      )}
      {state === 'verify' && <p className="text-sm text-zinc-300">Enter the 6-digit code from your authenticator app.</p>}
      <input
        className="w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-center text-lg tracking-widest"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        value={code}
        onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
        required
      />
      {err && <p className="text-sm text-red-400">{err}</p>}
      <button className="w-full rounded-lg bg-accent px-4 py-2 font-bold text-black hover:bg-accent2">Verify</button>
    </form>
  );
}
