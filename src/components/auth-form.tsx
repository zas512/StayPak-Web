'use client';
import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import { Field } from './field';
import { Button } from './ui/button';

export function AuthForm({
  register = false,
  challenge = false,
}: {
  register?: boolean;
  challenge?: boolean;
}) {
  const router = useRouter();
  const [name,setName]=useState("");
  const [step, setStep] = useState<'email' | 'password' | 'code' | 'factor'>(
    challenge ? 'factor' : 'email',
  );
  const [email, setEmail] = useState(''),
    [code, setCode] = useState(''),
    [backup, setBackup] = useState(false);
  const [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setError('');
    setBusy(true);
    try {
      if (step === 'email') {
        const result = await authClient.emailOtp.sendVerificationOtp({ email, type: 'sign-in' });
        if (result.error) throw new Error(result.error.message);
        setStep('code');
        return;
      }
      const result =
        step === 'password'
          ? await authClient.signIn.email({ email, password: String(fields.get('password')) })
          : step === 'code'
            ? await authClient.signIn.emailOtp({ email, otp: code, name:name.trim()||undefined })
            : backup
              ? await authClient.twoFactor.verifyBackupCode({ code })
              : await authClient.twoFactor.verifyTotp({ code });
      if (result.error) throw new Error(result.error.message);
      if (result.data && 'twoFactorRedirect' in result.data) {
        setCode('');
        setStep('factor');
        return;
      }
      router.replace('/'); router.refresh();
    } catch (e) {
      setError((e as Error).message || 'Sign-in failed. Please try again.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <section>
      <h1>
        {step === 'factor'
          ? 'Two-factor verification'
          : register
            ? 'Create your account'
            : 'Sign in'}
      </h1>
      <form onSubmit={submit}>{register && step==="email" && <Field label="Full name" value={name} onChange={e=>setName(e.target.value)} required autoComplete="name"/>}
        {step !== 'factor' && (
          <Field
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            readOnly={step === 'code'}
            required
            autoComplete="email"
          />
        )}
        {step === 'password' && (
          <Field
            label="Password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
          />
        )}
        {(step === 'code' || step === 'factor') && (
          <Field
            label={
              step === 'code'
                ? 'Code from your email'
                : backup
                  ? 'Recovery code'
                  : 'Authenticator code'
            }
            value={code}
            onChange={(e) => setCode(e.target.value.trim())}
            required
            autoComplete="one-time-code"
          />
        )}
        {error && <p role="alert">{error}</p>}
        <Button disabled={busy}>
          {step === 'email' ? 'Email me a code' : step === 'password' ? 'Sign in' : 'Verify code'}
        </Button>
      </form>
      {step === 'factor' ? (
        <Button
          variant="ghost"
          onClick={() => {
            setBackup(!backup);
            setCode('');
          }}
        >
          {backup ? 'Use authenticator' : 'Use a recovery code'}
        </Button>
      ) : (
        <div className="cluster mt-4">
          {step === 'code' ? (
            <Button
              variant="outline"
              onClick={() => {
                setCode('');
                setStep('email');
              }}
            >
              Request another code
            </Button>
          ) : (
            <>
              <Button
                variant="outline"
                disabled={busy}
                onClick={async () => {
                  setError('');
                  try {
                    const r = await authClient.signIn.social({
                      provider: 'google',
                      callbackURL: '/auth/complete',
                    });
                    if (r.error) setError(r.error.message || 'Google sign-in failed');
                  } catch {
                    setError('Could not start Google sign-in.');
                  }
                }}
              >
                Continue with Google
              </Button>
              <Button
                variant="ghost"
                onClick={() => setStep(step === 'password' ? 'email' : 'password')}
              >
                {step === 'password' ? 'Use an email code' : 'Use existing password'}
              </Button>
            </>
          )}
        </div>
      )}
      {step === 'email' && (
        <p className="mt-3">
          <Link href={register ? '/auth/login' : '/auth/register'}>
            {register ? 'Already registered? Sign in' : 'Create an account'}
          </Link>
        </p>
      )}
    </section>
  );
}
