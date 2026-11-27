import Image from 'next/image';
import Script from 'next/script';
import type { Metadata } from 'next';
import LandingNavbar from '@/components/LandingNavbar';
import Hero from '@/components/Hero';
import FAQ from '@/components/FAQ';
import Intake from '@/components/Intake';
import MockTestOffer from '@/components/MockTestOffer';
import FeaturedGuides from '@/components/FeaturedGuides';
import LocalSchema from '@/components/LocalSchema';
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
  return (
    <div className="home-page">
      <LocalSchema locale={locale} />
      <LandingNavbar />
      <main id="main-content">
        <Hero />
        <Intake />
        <section id="instructor" className="home-section home-instructor" data-moment="word-highlight">
          <div className="wrap home-instructor-grid" id="methodology"><span id="testimonials" className="home-alias" />
            <div>
              <h2>{t.teacher}</h2>
              <p className="home-instructor-name">{instructor}</p>
              <p className="home-fine">{t.role}</p>
              <p className="home-lead mo-wh__text">{t.proof}</p>
            </div>
            <Image src="/amine.jpg" alt={instructor} width={480} height={480} sizes="(max-width: 760px) 80vw, (max-width: 899px) 42vw, 600px" />
          </div>
        </section>
        <MockTestOffer />
        <div className="home-reading">
          <FAQ /><span id="lead-magnet" className="home-alias" />
          <FeaturedGuides locale={locale} />
        </div>
      </main>
      <SiteFooter locale={locale} />
      <Script src="/landing-moments/moments.js" type="module" strategy="afterInteractive" />
    </div>
  );
}
