'use client';
import { useEffect, useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { Field } from './field';
import { Button } from './ui/button';
export function AccountSecurity() {
  const session = authClient.useSession();
  const [devices, setDevices] = useState<
    { id: string; token: string; userAgent?: string | null; updatedAt: Date }[]
  >([]);
  const [password, setPassword] = useState(''),
    [code, setCode] = useState(''),
    [uri, setUri] = useState(''),
    [codes, setCodes] = useState<string[]>([]),
    [message, setMessage] = useState(''),
    [pending, setPending] = useState(false);
  async function reload() {
    const r = await authClient.listSessions();
    if (r.error) throw new Error(r.error.message);
    setDevices(r.data || []);
  }
  useEffect(() => {
    let active = true;
    authClient.listSessions().then(r => {
      if (!active) return;
      if (r.error) setMessage(r.error.message || "Could not load sessions.");
      else setDevices(r.data || []);
    }).catch(e => { if (active) setMessage(e.message); });
    return () => { active = false; };
  }, []);
  async function run(fn: () => Promise<void>) {
    setPending(true);
    setMessage('');
    try {
      await fn();
    } catch (e) {
      setMessage((e as Error).message);
    } finally {
      setPending(false);
    }
  }
  const enabled = session.data?.user.twoFactorEnabled;
  return (
    <section className="panel">
      <h2>Account security</h2>
      <p>Two-factor authentication is {enabled ? 'on' : 'off'}.</p>
      <Field
        label="Current password (if your account has one)"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="current-password"
      />
      <Button
        disabled={pending}
        onClick={() =>
          run(async () => {
            if (enabled) {
              const r = await authClient.twoFactor.disable({ password });
              if (r.error) throw new Error(r.error.message);
              setCodes([]);
              setUri('');
            } else {
              const r = await authClient.twoFactor.enable({ password, method: 'totp' });
              if (r.error) throw new Error(r.error.message);
              if (r.data.method === 'totp') {
                setUri(r.data.totpURI);
                setCodes(r.data.backupCodes);
              }
            }
            setPassword('');
            await session.refetch();
          })
        }
      >
        {enabled ? 'Disable authenticator' : 'Set up authenticator'}
      </Button>
      {uri && (
        <>
          <p>
            Add this setup key to your authenticator:{' '}
            <code>{new URL(uri).searchParams.get('secret')}</code>
          </p>
          <Field
            label="Authenticator code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <Button
            disabled={pending}
            onClick={() =>
              run(async () => {
                const r = await authClient.twoFactor.verifyTotp({ code });
                if (r.error) throw new Error(r.error.message);
                setUri('');
                setCode('');
                await session.refetch();
                await reload();
              })
            }
          >
            Confirm setup
          </Button>
        </>
      )}
      {codes.length > 0 && (
        <>
          <p>Save these single-use recovery codes somewhere private.</p>
          <pre>{codes.join('\n')}</pre>
          <Button variant="outline" onClick={() => setCodes([])}>
            I saved the codes
          </Button>
        </>
      )}
      <h2>Signed-in devices</h2>
      {devices.map((d) => (
        <div key={d.id} className="row">
          <p>{d.userAgent || 'Unknown device'}</p>
          <small>{new Date(d.updatedAt).toLocaleDateString()}</small>
          {d.id === session.data?.session.id ? (
            <p>This session</p>
          ) : (
            <Button
              variant="outline"
              disabled={pending}
              onClick={() =>
                run(async () => {
                  const r = await authClient.revokeSession({ token: d.token });
                  if (r.error) throw new Error(r.error.message);
                  await reload();
                })
              }
            >
              Sign out device
            </Button>
          )}
        </div>
      ))}
      <Button
        variant="outline"
        disabled={pending}
        onClick={() =>
          run(async () => {
            const r = await authClient.revokeOtherSessions();
            if (r.error) throw new Error(r.error.message);
            await reload();
            setMessage('Other sessions signed out.');
          })
        }
      >
        Sign out all other devices
      </Button>
      {message && <p role="status">{message}</p>}
    </section>
  );
}
