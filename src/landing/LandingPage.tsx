import { useEffect, useState } from 'react';
import content from './landing-content.json';
import { LandingSections } from './LandingSections';
import './landing-page.css';

const { copy, images } = content;
export const landingTitle = copy.ar.name + ' | ' + copy.en.name;
export const landingDescription = copy.en.intro;
export const landingOrigin = 'https://token-tracker-dashboard.vercel.app/';

export function LandingPage() {
  const [locale, setLocaleState] = useState<'ar' | 'en'>('en');
  useEffect(() => {
    function refresh() { try { setLocaleState(localStorage.getItem('token-tracker:landing-language') === 'ar' ? 'ar' : 'en'); } catch { /* retain session */ } }
    refresh();
    const storage = (event: StorageEvent) => { if (event.key === 'token-tracker:landing-language' || event.key === null) refresh(); };
    window.addEventListener('storage', storage);
    return () => window.removeEventListener('storage', storage);
  }, []);
  const setLocale = (value: 'ar' | 'en') => { setLocaleState(value); try { localStorage.setItem('token-tracker:landing-language', value); } catch { /* session fallback */ } };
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
            <h1>{text.head}</h1><p>{text.intro}</p><p>{arabic ? 'لوحة المتابعة بالإنجليزي وتستخدم بيانات تجريبية، وليست مرتبطة باستهلاكك الحقيقي. الدخول الحالي للعرض من غير تسجيل حساب؛ صلاحيات المستخدمين الحقيقية غير مفعّلة.' : 'The dashboard is English-only and uses demonstration data, not your actual usage. The current demo needs no sign-in; real user authentication is not enabled.'}</p>
            <div className="product-landing__actions">

              <a className="product-landing__primary" href="/app">{arabic ? 'افتح لوحة العرض التجريبية' : 'Open the demo dashboard'}</a>
            </div>
          </div>
        </section>
        <LandingSections arabic={arabic} />
      </main>
    </div>
  );
}
