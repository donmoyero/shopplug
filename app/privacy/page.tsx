import LegalPage from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";

export const metadata = { title: "Privacy Policy — ShopPlug", description: "What ShopPlug collects, why, who it is shared with, and your rights." };

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro={`This explains what personal information ${LEGAL.operator} collects on www.shopplug.uk, why, and what your rights are. We follow UK data protection law (UK GDPR and the Data Protection Act 2018).`}
      sections={[
        { heading: "Who we are", body: <>
          <p>{LEGAL.operator} runs www.shopplug.uk and the business platform at platform.shopplug.uk. For the information described here we are the &ldquo;controller&rdquo;. You can reach us at <a className="link-underline text-paper" href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a>.</p>
        </> },
        { heading: "What we collect", body: <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-paper">Account details.</strong> Your email and password, or your Google account email and name if you sign in with Google. Passwords are handled by our sign-in provider and are never visible to us.</li>
          <li><strong className="text-paper">Get started answers.</strong> The type of business, your goals and your business name.</li>
          <li><strong className="text-paper">Messages.</strong> The name, email and message you send through the contact form.</li>
          <li><strong className="text-paper">Domain purchases.</strong> The domain you choose and the email you give at checkout. Card details are entered on Stripe&apos;s page and we never see them.</li>
          <li><strong className="text-paper">Technical data.</strong> Basic server logs such as IP address and browser type, kept by our hosting provider for security and to keep the site running.</li>
        </ul> },
        { heading: "Why we use it", body: <ul className="list-disc space-y-2 pl-5">
          <li>To create your account and run your business dashboard (to perform our contract with you).</li>
          <li>To reply to your messages and give support (our legitimate interest in answering you).</li>
          <li>To register and set up a domain you buy (to perform our contract with you).</li>
          <li>To keep the service secure and prevent abuse (our legitimate interest).</li>
          <li>To meet legal and tax duties, such as keeping payment records.</li>
        </ul> },
        { heading: "Your customers' information", body: <>
          <p>If you use ShopPlug to run a business, the customer, staff and booking information you enter belongs to your business. You decide what to collect and why, so you are the controller of it and we handle it for you, only to provide the service. You are responsible for telling your own customers how you use their information.</p>
        </> },
        { heading: "Who we share it with", body: <>
          <p>We do not sell your information. We use these providers to run the service, and each only gets what it needs:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Supabase: database and sign-in.</li>
            <li>Vercel: hosting.</li>
            <li>Resend: sending email, including contact-form messages and invitations.</li>
            <li>Stripe: taking payment for domains.</li>
            <li>NameSilo: registering domains you buy.</li>
            <li>Google: only if you choose to sign in with Google.</li>
          </ul>
          <p>We may also share information where the law requires it.</p>
        </> },
        { heading: "Transfers outside the UK", body: <>
          <p>Some of these providers are based or store data outside the UK. Where that happens we rely on approved safeguards, such as the UK&apos;s international data transfer arrangements, so your information stays protected.</p>
        </> },
        { heading: "How long we keep it", body: <>
          <p>We keep account information while your account is open. Contact messages are kept for as long as needed to deal with them. Payment records are kept for the period the law requires for accounting. When you ask us to delete your account we remove your information, except what we must keep by law.</p>
        </> },
        { heading: "Your rights", body: <>
          <p>You can ask us to give you a copy of your information, correct it, delete it, limit or stop how we use it, or send it to you in a portable form. Where we rely on your consent you can withdraw it at any time. Email us at <a className="link-underline text-paper" href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a> and we will reply within one month.</p>
          <p>If you are unhappy with how we handle your information, you can complain to the Information Commissioner&apos;s Office at ico.org.uk. We would like the chance to put things right first.</p>
        </> },
        { heading: "Cookies", body: <p>See our Cookie Policy at /cookies. In short, we only use cookies that are needed to keep you signed in.</p> },
        { heading: "Children", body: <p>ShopPlug is for people running a business. It is not aimed at children and we do not knowingly collect information from them.</p> },
        { heading: "Changes", body: <p>If we change this policy we will update the date at the top. For big changes we will tell account holders by email.</p> },
      ]}
    />
  );
}
