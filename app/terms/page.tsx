import LegalPage from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";

export const metadata = { title: "Terms of Service — ShopPlug", description: "The terms for using ShopPlug." };

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      intro={`These terms apply when you use www.shopplug.uk and the ShopPlug business platform. By creating an account or using the service you agree to them. In these terms, "we" means ${LEGAL.operator}.`}
      sections={[
        { heading: "The service", body: <p>ShopPlug lets you run a business from one place: customers, staff, appointments, products, invoices and your own website. We may add, change or remove features. Some pages in the dashboard are still being built and are hidden until they are ready.</p> },
        { heading: "Your account", body: <>
          <p>You must give accurate details and keep your password safe. You are responsible for what happens under your account, including what the people you invite can do. Tell us straight away if you think someone else has got into it.</p>
          <p>You must be at least 18, or have the right to enter into this agreement for your business.</p>
        </> },
        { heading: "Your content and customer information", body: <p>You keep ownership of everything you put into ShopPlug, including your website content, photos and customer records. You give us permission to store and display it as needed to run the service for you. You promise you have the right to use it and that you will follow data protection law when you collect and use your customers&apos; information.</p> },
        { heading: "Acceptable use", body: <>
          <p>You must not use ShopPlug to:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>break the law or infringe someone else&apos;s rights;</li>
            <li>publish illegal, harmful, misleading or abusive material;</li>
            <li>send spam or messages to people who have not agreed to hear from you;</li>
            <li>attack, overload or try to get around the security of the service;</li>
            <li>access another business&apos;s information.</li>
          </ul>
          <p>We may suspend or close accounts that break these rules.</p>
        </> },
        { heading: "Domains", body: <>
          <p>When you buy a domain through ShopPlug, we register it for you through our registrar for one year. Prices are shown in US dollars at checkout and the price you see is the price you pay. Auto-renew is off, so you must renew the domain yourself before it expires or you may lose it.</p>
          <p>A domain is registered after your payment is confirmed. If we cannot register the domain you chose, contact us and we will sort out a refund. Registration is also subject to the registrar&apos;s and the domain registry&apos;s rules.</p>
        </> },
        { heading: "Payments", body: <p>Domain payments are taken by Stripe. The platform records invoices and payments you enter for your own business, but it does not take card payments on your behalf at this time. Money you receive from your customers goes directly to you.</p> },
        { heading: "Availability", body: <p>We work to keep ShopPlug running but cannot promise it will always be available or free of errors. We may pause it for maintenance. Please keep your own copies of anything important.</p> },
        { heading: "Our responsibility", body: <>
          <p>Nothing in these terms limits liability that cannot be limited by law, including for death or personal injury caused by negligence, or for fraud.</p>
          <p>Otherwise, we are not liable for lost profit, lost business or indirect losses, and our total liability to you for anything arising from the service is limited to the amount you paid us in the 12 months before the problem arose.</p>
        </> },
        { heading: "Ending your account", body: <p>You can stop using ShopPlug at any time and ask us to delete your account. We can suspend or end your account if you break these terms. What happens to your information is explained in our Privacy Policy.</p> },
        { heading: "Changes", body: <p>We may update these terms. We will change the date at the top and, for important changes, tell you by email. If you keep using the service after a change, you accept the new terms.</p> },
        { heading: "Law and contact", body: <p>These terms are governed by the law of {LEGAL.country}, and its courts can deal with any dispute. Questions? Email <a className="link-underline text-paper" href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a>.</p> },
      ]}
    />
  );
}
