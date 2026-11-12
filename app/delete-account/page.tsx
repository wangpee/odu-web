import { LegalShell } from '../legal-shell';
import { pageMeta } from '../meta';

export const metadata = pageMeta(
  'Delete your account | Odù',
  'How to delete your Odù account and data, or request data deletion.',
  '/delete-account',
);

const EMAIL = 'peejay4mi@gmail.com';

export default function DeleteAccount() {
  return (
    <LegalShell>
      <h1 className="serif">Delete your account &amp; data</h1>
      <p className="lede serif">
        You are always in control of your data. You can delete your Odù account, or ask us to
        delete your data, in either of the ways below.
      </p>

      <h2><span className="n">01</span>Delete from inside the app</h2>
      <p>The fastest way: your account and all associated data are removed immediately:</p>
      <ul>
        <li>Open the Odù app and sign in.</li>
        <li>Go to <b>Profile</b> (the avatar in the top-right).</li>
        <li>Scroll to <b>Account &amp; data</b> and tap <b>Delete account</b>.</li>
        <li>Confirm. Your account, learning progress, and personal data are permanently deleted.</li>
      </ul>

      <h2><span className="n">02</span>Request account deletion by email</h2>
      <p>
        If you can&apos;t access the app, email us from the address on your account and we will
        delete your account and all associated data:
      </p>
      <div className="contact-card">
        <p className="contact-label">Account deletion request</p>
        <a href={`mailto:${EMAIL}?subject=Od%C3%B9%20account%20deletion%20request`}>{EMAIL}</a>
      </div>

      <h2><span className="n">03</span>Request data deletion only</h2>
      <p>
        Prefer to keep your account but remove your stored data? Email us and we&apos;ll delete
        your learning data while leaving your login in place:
      </p>
      <div className="contact-card">
        <p className="contact-label">Data deletion request</p>
        <a href={`mailto:${EMAIL}?subject=Od%C3%B9%20data%20deletion%20request`}>{EMAIL}</a>
      </div>

      <h2><span className="n">04</span>What gets deleted</h2>
      <p>
        Account deletion permanently removes your login (email), display name, and all learning
        data: lessons completed, streak, XP, gems, and preferences. We complete email requests
        within 30 days. Subscription billing is handled by Google Play; manage or cancel a
        subscription from the Play Store.
      </p>
    </LegalShell>
  );
}
