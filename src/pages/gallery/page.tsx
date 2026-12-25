import PageHero, { PageShell } from '@/components/feature/PageHero';
import CtaBand from '@/components/feature/CtaBand';
import SiteGallery from '@/components/feature/SiteGallery';
import { PH } from '@/mocks/site';
import { breadcrumbLd, usePageMeta } from '@/lib/seo';

/* Gallery: NDRS's own photo albums and videos (src/content/gallery.json), newest first. */
export default function Gallery() {
  usePageMeta({
    title: 'Gallery | Nnaya Divine Reach Services',
    description:
      'Photos and videos from NDRS food drives, hamper packing days and community time together in Brampton. See the people and moments behind our work.',
    path: '/gallery',
    jsonLd: breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Gallery', path: '/gallery' },
    ]),
  });

  return (
    <PageShell>
      <PageHero
        eyebrow="Gallery"
        title={<>Our community,<br />in <em className="accent">pictures</em>.</>}
        lead="Real moments from our food drives, hamper packing days and time together in Brampton. Choose an album, then tap any photo to see it full size."
        image={PH.officeWide.src}
        imageAlt={PH.officeWide.alt}
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Gallery', path: '/gallery' }]}
      />

      <section className="section" style={{ background: 'var(--surface)' }} aria-label="Photo albums">
        <div className="shell">
          <SiteGallery
            theme={{ layout: 'grid', ink: 'var(--text)', muted: 'var(--muted)', accent: 'var(--accent)', accentInk: 'var(--bg)', tabBg: 'var(--bg)', radius: '10px' }}
          />
        </div>
      </section>

      <CtaBand
        title={<>Be part of the <em className="accent">next</em> one.</>}
        lead="Volunteers pack the hampers, serve the lunches and make these days possible."
        primary={{ label: 'Volunteer', href: '/volunteer', icon: 'ri-hand-heart-line' }}
        secondary={{ label: 'Donate', href: '/donate', icon: 'ri-heart-3-line' }}
      />
    </PageShell>
  );
}
