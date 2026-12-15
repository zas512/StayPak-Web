import {AccountSecurity} from '@/components/account-security';
import { requireUser } from '@/lib/api';
import { profile, removeAccount } from '@/lib/account-actions';
import { Field } from '@/components/field';
import { ActionForm } from '@/components/form';
export default async function Settings() {
  const u = await requireUser();
  return (
    <section className="panel">
      <h1>Account settings</h1><AccountSecurity/>
      <h2>Profile information</h2>
      <ActionForm action={profile.bind(null, 'details')} submit="Save profile">
        <Field label="Full name" name="fullName" defaultValue={u.fullName} required />
        <Field label="Phone number" name="phone" type="tel" defaultValue={u.phone} required />
        <label>
          Account type
          <select name="role" defaultValue={u.role}>
            <option value="guest">Guest</option>
            <option value="host">Host</option>
            <option value="both">Guest and host</option>
          </select>
        </label>
      </ActionForm>
      <h2>Profile photo</h2>
      <ActionForm action={profile.bind(null, 'avatar')} submit="Upload photo">
        <Field type="file" name="avatar" label="Photo" accept="image/*" required />
      </ActionForm>
      <h2>Identity verification</h2>
      <p>Current status: {u.cnicStatus}</p>
      <ActionForm action={profile.bind(null, 'cnic')} submit="Submit CNIC">
        <Field label="CNIC number" name="cnicNumber" placeholder="12345-1234567-1" required />
        <Field
          label="CNIC document"
          name="cnicDoc"
          type="file"
          accept="image/*,application/pdf"
          required
        />
      </ActionForm>
      <details>
        <summary>Delete account</summary>
        <ActionForm action={removeAccount} submit="Permanently delete account">
          <Field
            label="Enter your email to confirm permanent deletion"
            name="confirm"
            type="email"
            required
          />
        </ActionForm>
      </details>
    </section>
  );
}
