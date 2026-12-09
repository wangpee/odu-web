import { LegalShell } from '../legal-shell';
import { pageMeta } from '../meta';

export const metadata = pageMeta('Privacy Policy | Odù', 'How the Odù app handles your information.', '/privacy');

export default function Privacy() {
  return (
    <LegalShell>
      <h1 className="serif">Privacy Policy</h1>
      <div className="meta">
        <span><b className="meta-label">Effective:</b> 9 December 2026</span>
        <span><b className="meta-label">Applies to:</b> the Odù mobile app</span>
      </div>

      <p className="lede serif">
        Odù helps you learn the Yorùbá language. We keep the data we collect to the minimum
        needed to run your account, save your progress, and process subscriptions, and we never
        sell it.
      </p>

      <h2><span className="n">01</span>Information we collect</h2>
      <p>We only collect what the app needs to work for you:</p>
      <ul>
        <li><b>Account details</b>: your email address and a password (stored securely and hashed; we never see it), and an optional display name. These create and secure your account.</li>
        <li><b>Learning progress</b>: lessons completed, streak, XP, gems, daily-challenge status and in-app preferences (such as reminder time). This is saved to your account so it follows you across devices.</li>
        <li><b>Subscription status</b>: whether you have an active “Odù Pro” subscription and related purchase records, provided through Google Play and our billing partner.</li>
        <li><b>Support messages</b>: the messages you send us from the app (Profile › Help and support) and our replies, with the app language you use, so we can answer you in it.</li>
        <li><b>Push notification address</b>: if you allow notifications, a push token for your phone, issued by Expo and Google’s Firebase Cloud Messaging. It lets us tell you when we reply to you and send occasional news about Odù. It is not an advertising identifier.</li>
      </ul>
      <p>
        <b>What we do not collect:</b> we do not collect your location, contacts, photos, or
        advertising identifiers. Odù contains no ads and no third-party ad tracking.
      </p>

      <h2><span className="n">02</span>How we use your information</h2>
      <ul>
        <li>To create your account and sign you in.</li>
        <li>To save and sync your learning progress across your devices.</li>
        <li>To provide and manage your Odù Pro subscription and free trial.</li>
        <li>To send the daily reminder notification, only if you turn it on.</li>
        <li>To answer your support messages.</li>
        <li>To send push notifications (replies to your support messages, and occasional news about Odù), only if you allow notifications.</li>
        <li>To keep the app secure and fix problems.</li>
      </ul>
      <p>We do <b>not</b> use your information for advertising, and we do <b>not</b> sell or rent it to anyone.</p>

      <h2><span className="n">03</span>Service providers</h2>
      <p>We use a small number of trusted services to run Odù. They process data only to provide their service to us:</p>
      <div className="grid2">
        <div className="box"><div className="h">Supabase</div><div className="d">Secure account authentication and storage of your progress and support messages. Encrypted in transit.</div></div>
        <div className="box"><div className="h">RevenueCat</div><div className="d">Manages your subscription status and validates Google Play purchases.</div></div>
        <div className="box"><div className="h">Google Play Billing</div><div className="d">Processes all payments. We never see or store your card details.</div></div>
        <div className="box"><div className="h">Pronunciation audio</div><div className="d">Yorùbá lesson words are sent to a text-to-speech service to generate audio: only the Yorùbá text, never your personal data.</div></div>
        <div className="box"><div className="h">Expo and Firebase Cloud Messaging</div><div className="d">Deliver push notifications to your phone. They receive your phone’s push address and the notification text, not your account details.</div></div>
      </div>

      <h2><span className="n">04</span>Data security &amp; retention</h2>
      <p>Your data is transmitted over encrypted (HTTPS) connections and stored on secured infrastructure. We keep your account information for as long as your account exists. If you delete your account, or ask us to delete your data, we remove your personal information from our systems. Support messages are kept with your account and deleted with it. A push address is removed when you sign out, when your phone stops accepting notifications from Odù, or when you delete your account.</p>

      <h2><span className="n">05</span>Your rights &amp; choices</h2>
      <ul>
        <li><b>Access or correct</b> your account information from within the app’s Profile.</li>
        <li><b>Delete your data</b>: email us and we will delete your account and associated personal data.</li>
        <li><b>Manage your subscription</b>: cancel anytime from the Google Play subscriptions screen or the app’s Profile.</li>
        <li><b>Notifications</b>: turn the daily reminder on or off in Settings at any time. You can turn off all Odù notifications in your phone’s settings.</li>
      </ul>

      <h2><span className="n">06</span>Children</h2>
      <p>Odù is intended for people aged 13 and older, and it is suitable for family use under a parent’s guidance. It is not directed at children under 13, and we do not knowingly collect personal information from them. If you believe a child has provided us personal information, contact us and we will remove it.</p>

      <h2><span className="n">07</span>Changes to this policy</h2>
      <p>We may update this policy as the app evolves. When we make material changes, we will update the “Effective” date above and, where appropriate, notify you in the app.</p>

      <h2><span className="n">08</span>Contact us</h2>
      <div className="contact-card">
        <p className="contact-label">Questions or data requests? We’re happy to help.</p>
        <a href="mailto:peejay4mi@gmail.com">peejay4mi@gmail.com</a>
      </div>
    </LegalShell>
  );
}
