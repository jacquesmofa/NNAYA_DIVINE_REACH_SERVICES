import { Link } from 'react-router-dom';
import SiteHeader from '@/components/feature/SiteHeader';
import SiteFooter from '@/components/feature/SiteFooter';
import Chapter from './components/Chapter';
import { Manifesto, WhoPanel, ProgramsPanel, IgboPanel, PilotBand, InvolvePanel } from './components/StoryPanels';
import { IntroBand, ApproachBand, GalleryBand, FinalCta } from './components/HomeSections';
import Faq from './components/Faq';
import usePanelMotion from '@/hooks/usePanelMotion';
import { usePageMeta } from '@/lib/seo';

export default function Home() {
  usePanelMotion();
  usePageMeta({
    title: 'Nnaya Divine Reach Services | Brampton Community Programs',
    description:
      'A Brampton not-for-profit supporting youth, seniors, families and newcomers through food assistance, skills, wellness and Igbo cultural heritage programs.',
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Nnaya Divine Reach Services',
      description:
        'A Brampton not-for-profit supporting youth, seniors, families and newcomers through food assistance, skills, wellness and Igbo cultural heritage programs.',
      inLanguage: 'en-CA',
      isPartOf: { '@type': 'WebSite', name: 'Nnaya Divine Reach Services', url: 'https://nnayadivinereachservices.com/' },
    },
  });

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <Chapter />
        <Manifesto />
        <IntroBand />
        <WhoPanel />
        <ProgramsPanel />
        <ApproachBand />
        <IgboPanel />
        <PilotBand />
        <GalleryBand />
        <InvolvePanel />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <Link to="/get-support" className="md:hidden fixed bottom-5 right-4 z-40 btn btn-gold shadow-lg">
        <i className="ri-customer-service-2-line" aria-hidden="true" /> Get Support
      </Link>
    </>
  );
}