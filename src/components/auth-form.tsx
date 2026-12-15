import Link from 'next/link';
import { ActionForm } from './form';
import { Field } from './field';
import { authenticate } from '@/lib/auth-actions';
export function AuthForm({ register = false }: { register?: boolean }) {
  return (
    <>
      <h1>{register ? 'Create your account' : 'Welcome back'}</h1>
      <ActionForm
        action={authenticate.bind(null, register ? 'register' : 'login')}
        submit={register ? 'Create account' : 'Sign in'}
      >
        {register && (
          <>
            <Field name="fullName" label="Full name" required autoComplete="name" />
            <Field
              name="phone"
              label="Phone number"
              type="tel"
              required
              placeholder="03001234567"
            />
          </>
        )}
        <Field name="email" label="Email" type="email" required autoComplete="email" />
        <Field
          name="password"
          label="Password"
          type="password"
          minLength={register ? 8 : 1}
          required
          autoComplete={register ? 'new-password' : 'current-password'}
        />
      </ActionForm>
      <a href="/auth/google">Continue with Google</a>
      <Link href={register ? '/auth/login' : '/auth/register'}>
        {register ? 'Already registered? Sign in' : 'Create an account'}
      </Link>
    </>
  );
}
