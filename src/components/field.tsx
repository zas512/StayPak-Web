import { Input } from '@/components/ui/input';
import type { ComponentProps } from 'react';
export function Field({ label, ...props }: ComponentProps<'input'> & { label: string }) {
  return (
    <label>
      {label}
      <Input {...props} />
    </label>
  );
}
