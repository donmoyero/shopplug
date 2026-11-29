import LegalPage from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";

export const metadata = { title: "Cookie Policy — ShopPlug", description: "The cookies ShopPlug uses and why." };

export default function CookiesPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Cookie Policy"
      intro="Cookies are small files a website saves in your browser. This page lists the ones we use on www.shopplug.uk and platform.shopplug.uk."
      sections={[
        { heading: "What we use", body: <>
          <p>We only use cookies that are strictly necessary to run the service. Under UK rules these do not need your consent.</p>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong className="text-paper">Sign-in cookies.</strong> Set by our sign-in provider (Supabase) when you log in. They keep you signed in and let one sign-in work across www.shopplug.uk and platform.shopplug.uk. They are removed when you sign out or when the session ends.</li>
          </ul>
        </> },
        { heading: "What we do not use", body: <p>We do not use advertising cookies, tracking cookies or analytics cookies. If that changes we will ask for your consent first and update this page.</p> },
        { heading: "Other companies' cookies", body: <p>If you sign in with Google or pay for a domain, you leave our pages for Google&apos;s or Stripe&apos;s. They set their own cookies there, under their own policies.</p> },
        { heading: "Controlling cookies", body: <p>You can block or delete cookies in your browser settings. If you block the sign-in cookies you will not be able to stay signed in.</p> },
        { heading: "Questions", body: <p>Email <a className="link-underline text-paper" href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a>.</p> },
      ]}
    />
  );
}
