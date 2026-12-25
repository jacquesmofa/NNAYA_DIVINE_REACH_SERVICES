import PageHero, { PageShell } from '@/components/feature/PageHero';
import { breadcrumbLd, usePageMeta } from '@/lib/seo';
import { CONTACT } from '@/lib/contact';

const sections = [
  ['Personal information we collect', 'Only what you choose to send through a form on this website, such as your name, email address, telephone number and message. The website does not ask you to create an account.'],
  ['How we use it', 'We use the information you send only to respond to your request, for example to answer a question, follow up on support, volunteering, partnership or donation interest. We do not sell or rent it.'],
  ['How your message reaches us', 'Form messages are delivered to the NDRS email inbox through Web3Forms, an email delivery service. If you prefer, you can email or call us directly instead.'],
  ['Sensitive information', 'Please do not send medical, immigration or financial documents, card numbers or bank details through a website form.'],
  ['Cookies and analytics', 'This website does not use advertising or tracking cookies, or visitor analytics. Fonts and icons load from standard web services, which may see your device\'s internet address as part of delivering them.'],
  ['Your choices', 'You can ask us to correct or delete the information you have sent us at any time by emailing or calling us.'],
];

export default function Privacy() {
  usePageMeta({
    title: 'Privacy | Nnaya Divine Reach Services',
    description:
      'How Nnaya Divine Reach Services handles the information you share through our website forms, and how to contact us with a privacy question.',
    path: '/privacy',
    jsonLd: breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Privacy', path: '/privacy' },
    ]),
  });

  return (
    <PageShell>
      <PageHero
        eyebrow="Privacy"
        title={<>Privacy <em className="accent">statement</em>.</>}
        lead="This page explains how Nnaya Divine Reach Services handles the information you share through this website."
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Privacy', path: '/privacy' }]}
      />

      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="shell legal">

          {sections.map(([title, text]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}

          <section>
            <h2>Questions about privacy</h2>
            <p>Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call <a href={CONTACT.phones[0].href}>{CONTACT.phones[0].label}</a>.</p>
          </section>
        </div>
      </section>
    </PageShell>
  );
}