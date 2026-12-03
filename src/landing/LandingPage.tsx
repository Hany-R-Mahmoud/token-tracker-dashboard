import { useState } from 'react';
import content from './landing-content.json';
import { LandingSections } from './LandingSections';
import './landing-page.css';

const { copy, images } = content;
export const landingTitle = copy.ar.name + ' | ' + copy.en.name;
export const landingDescription = copy.en.intro;
export const landingOrigin = 'https://token-tracker-dashboard.vercel.app/';

export function LandingPage() {
  const [locale, setLocale] = useState<'ar' | 'en'>('en');
  const text = copy[locale];
  const arabic = locale === 'ar';
  return (
    <div className="product-landing" lang={locale} dir={arabic ? 'rtl' : 'ltr'}>
      <header className="product-landing__header">
        <a href="/" className="product-landing__brand"><img src="/logo.png" width="42" height="42" alt="" />{text.name}</a>
        <button type="button" lang={arabic ? 'en' : 'ar'} onClick={() => setLocale(arabic ? 'en' : 'ar')}>{arabic ? 'English' : 'العربية'}</button>
      </header>
      <main>
        <section className="product-landing__hero">
          <picture>
            {'portrait' in images && <source media="(max-width: 640px)" srcSet={String(images.portrait)} />}
            <img src={images.wide} alt="" fetchPriority="high" />
          </picture>
          <div className="product-landing__intro">
            <h1>{text.head}</h1><p>{text.intro}</p>
            <div className="product-landing__actions">

              <a className="product-landing__primary" href="/app">{text.cta}</a>
            </div>
          </div>
        </section>
        <LandingSections arabic={arabic} />
      </main>
    </div>
  );
}
