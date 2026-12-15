'use client';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
export type Action = (previous: string, data: FormData) => Promise<string>;
export function ActionForm({
  action,
  submit,
  children,
}: {
  action: Action;
  submit: string;
  children?: React.ReactNode;
}) {
  const [message, formAction, pending] = useActionState(action, '');
  return (
    <form action={formAction}>
      {children}
      {message && <p role="status">{message}</p>}
      <Button type="submit" disabled={pending}>
        {pending ? 'Saving…' : submit}
      </Button>
    </form>
  );
}
