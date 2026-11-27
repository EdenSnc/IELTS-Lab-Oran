import Image from 'next/image';
import instructorPortrait from '../../../public/amine.jpg';
import Script from 'next/script';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import HomeContactBubble from '@/components/HomeContactBubble';
import Hero from '@/components/Hero';
import MockTestOffer from '@/components/MockTestOffer';
import FAQ from '@/components/FAQ';
import Intake from '@/components/Intake';
import FeaturedGuides from '@/components/FeaturedGuides';
import LocalSchema from '@/components/LocalSchema';
import Facility from '@/components/Facility';
import SiteFooter from '@/components/SiteFooter';
import { landing, landingLocale } from '@/lib/landing-copy';
import { buildLocaleRootMetadata } from '@/lib/seo';
import './home.css';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = landingLocale((await params).locale);
  const t = landing[locale];
  const base = buildLocaleRootMetadata(locale);
  return {
    ...base,
    description: t.lead,
    openGraph: { ...base.openGraph, description: t.lead },
    twitter: { ...base.twitter, description: t.lead },
    other: { 'page-type': 'service', 'site-kind': 'other' },
  };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = landingLocale((await params).locale);
  const t = landing[locale];
  const instructor = locale === 'ar' ? 'أمين سنوسي' : 'Amine Senouci';
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '213780343103').replace(/\D/gu, '');
  return (
    <div className="home-page classic-home">
      <LocalSchema locale={locale} />
      <Navbar landing />
      <main id="main-content">
        <Hero />
        <MockTestOffer />
        <Intake />
        <section id="instructor" className="home-section home-instructor">
          <div className="wrap home-instructor-grid" id="methodology"><span id="testimonials" className="home-alias" />
            <div>
              <h2>{t.teacher}</h2>
              <p className="home-instructor-name">{instructor}</p>
              <p className="home-fine">{t.role}</p>
              <p className="home-lead">{t.proof}</p>
              <dl className="instructor-scores">
                <div>
                  <dt>{t.overall}</dt>
                  <dd><mark className="home-marker"><bdi>{locale === 'fr' ? '8,0' : '8.0'}</bdi></mark></dd>
                </div>
                <div>
                  <dt>{t.listening}</dt>
                  <dd><bdi>{locale === 'fr' ? '9,0' : '9.0'}</bdi></dd>
                </div>
              </dl>
            </div>
            <div className="instructor-evidence">
              <Image className="instructor-portrait" src={instructorPortrait} alt={instructor} width={576} height={1024} sizes="(max-width: 760px) 208px, 260px" />
            </div>
          </div>
        </section>
        <FAQ />
        <FeaturedGuides locale={locale} />
        <Facility />
      </main>
      <SiteFooter locale={locale} inlineMap hideReadingSample />
      <HomeContactBubble locale={locale} whatsappUrl={`https://wa.me/${whatsapp}`} />
      <Script src="/assets/moments/moments.js" type="module" strategy="afterInteractive" />
    </div>
  );
}
