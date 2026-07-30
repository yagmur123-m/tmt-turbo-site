'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// Dil Sözlüğü
const translations = {
  tr: {
    navAbout: "Hakkımızda",
    navActivities: "Faaliyet Alanlarımız",
    navContact: "İletişim",
    heroTitle: "Geleceğin Gücü,",
    heroTitleSpan: "Gökyüzünde",
    heroDesc: "Yüksek performanslı turbojet motor teknolojileri ve havacılık çözümleri ile sınırları zorluyoruz.",
    heroBtn: "Keşfet",
    aboutTitle: "Hakkımızda",
    aboutDesc: "TMT Turbo Motor Teknolojileri, yenilikçi mühendislik yaklaşımları ve ileri Ar-Ge altyapısı ile havacılık ve savunma sanayiine yön veren turbojet motor sistemleri tasarlar ve üretir. Güvenilirlik, yüksek verimlilik ve yerli üretim vizyonuyla geleceğin teknolojilerini bugünden inşa ediyoruz.",

    activitiesTitle: "Faaliyet Alanlarımız",
    activitiesSubtitle: "Turbojet, turbopompa ve gaz türbinli jeneratör sistemlerinde yüksek performanslı, özgün ve yerli çözümler geliştirerek, Türkiye'nin teknolojik bağımsızlığına katkı sağlamayı hedefliyoruz.",
    act1Title: "Savunma Sanayi",
    act1Sub: "Turbojet, Turbofan Motorlar",
    act1Desc: "Yüksek itki-ağırlık oranına sahip, aerodinamik ve termodinamik optimizasyonları tamamlanmış özgün motor tasarımları.",
    act2Title: "Enerji Çözümleri",
    act2Sub: "Gaz Türbinli Jeneratör",
    act2Desc: "İleri malzeme bilimi ve akışkanlar mekaniği kullanarak en zorlu koşullara dayanıklı bileşen geliştirme çalışmaları.",
    act3Title: "Uzay",
    act3Sub: "Turbopompa",
    act3Desc: "Gerçek zamanlı motor performans izleme, veri analitiği ve hassas test altyapısı çözümleri.",
    disclaimerText: "*Temsili görseller kullanılmıştır.",

    contactTitle: "İletişim",
    contactDesc: "Projelerimiz, iş birliği fırsatları veya teknik detaylar için bizimle iletişime geçebilirsiniz.",
    webVal: "www.tmtpower.com.tr",
    emailVal: "info@tmtpower.com.tr",
    phoneVal: "+90 506 392 92 59",
    locationVal: "Üniversiteler Mah. 1596. Cad. No:8b İç Kapı No:4 (5.Arge), 06800 Beytepe/Çankaya/Ankara",
    namePlaceholder: "Adınız",
    emailPlaceholder: "E-posta Adresiniz",
    messagePlaceholder: "Mesajınız",
    sendBtn: "Gönder",
    sendingBtn: "Gönderiliyor...",
    successMsg: "Mesajınız başarıyla gönderildi!",
    errorMsg: "Bir hata oluştu, lütfen tekrar deneyin.",
    footerText: "Tüm hakları saklıdır."
  },
  en: {
    brandSubtitle: "TURBO MOTOR",
    navAbout: "About Us",
    navActivities: "Our Activities",
    navContact: "Contact",
    heroTitle: "The Power of Future,",
    heroTitleSpan: "in the Sky",
    heroDesc: "Pushing boundaries with high-performance turbojet engine technologies and aerospace solutions.",
    heroBtn: "Explore",
    aboutTitle: "About Us",
    aboutDesc: "TMT Turbo Motor Technologies designs and manufactures turbojet engine systems that shape the aviation and defense industry with innovative engineering approaches and advanced R&D infrastructure. We are building the technologies of the future today with a vision of reliability, high efficiency, and domestic production.",

    activitiesTitle: "Our Activities",
    activitiesSubtitle: "We aim to contribute to Turkey's technological independence by developing high-performance, original and domestic solutions in turbojet, turbopump and gas turbine generator systems.",
    act1Title: "Defense Industry",
    act1Sub: "Turbojet, Turbofan Engines",
    act1Desc: "Original engine designs with high thrust-to-weight ratios and completed aerodynamic and thermodynamic optimizations.",
    act2Title: "Energy Solutions",
    act2Sub: "Gas Turbine Generator",
    act2Desc: "Component development studies resistant to the harshest conditions using advanced materials science and fluid mechanics.",
    act3Title: "Space",
    act3Sub: "Turbopump",
    act3Desc: "Real-time engine performance monitoring, data analytics, and precision test infrastructure solutions.",
    disclaimerText: "*Representative images are used.",

    contactTitle: "Contact",
    contactDesc: "You can contact us for our projects, collaboration opportunities, or technical details.",
    webVal: "www.tmtpower.com.tr",
    emailVal: "info@tmtpower.com.tr",
    phoneVal: "+90 506 392 92 59",
    locationVal: "Üniversiteler Mah. 1596. Cad. No:8b İç Kapı No:4 (5.Arge), 06800 Beytepe/Çankaya/Ankara",
    namePlaceholder: "Your Name",
    emailPlaceholder: "Your Email Address",
    messagePlaceholder: "Your Message",
    sendBtn: "Send",
    sendingBtn: "Sending...",
    successMsg: "Your message has been sent successfully!",
    errorMsg: "An error occurred, please try again.",
    footerText: "All rights reserved."
  }
};

export default function Home() {
  const [lang, setLang] = useState<'tr' | 'en'>('tr');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<{ type: 'success' | 'error' | 'loading' | ''; text: string }>({ type: '', text: '' });

  useEffect(() => {
    const browserLang = navigator.language.slice(0, 2);
    if (browserLang === 'en') {
      setLang('en');
    }

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'light');
  }, []);

  const t = translations[lang];

  const toggleLang = () => {
    setLang(prev => (prev === 'tr' ? 'en' : 'tr'));
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    setFormStatus({ type: 'loading', text: t.sendingBtn });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setFormStatus({ type: 'success', text: t.successMsg });
        (e.target as HTMLFormElement).reset();
      } else {
        setFormStatus({ type: 'error', text: t.errorMsg });
      }
    } catch (error) {
      setFormStatus({ type: 'error', text: t.errorMsg });
    }
  };

  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${isDark ? 'bg-black text-gray-100 selection:bg-gray-700 selection:text-white' : 'bg-white text-gray-900 selection:bg-gray-200 selection:text-black'}`}>

      {/* Üst Menü (Navbar) */}
      <header className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${isDark ? 'bg-black/80 border-gray-800' : 'bg-white/80 border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

          <Link href="#" className="flex items-center space-x-3 group">
            <div className="relative w-25 h-25">
              <Image
                src="/logo.png"
                alt="TMT Logo"
                fill
                className={`object-contain transition-all ${isDark ? 'invert brightness-200' : ''}`}
                priority
              />
            </div>
          </Link>

          {/* Masaüstü Navigasyon */}
          <div className="hidden md:flex items-center space-x-6">
            <nav className="flex items-center space-x-8 text-sm font-medium">
              <Link href="#hakkimizda" className={`transition-colors ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-black'}`}>
                {t.navAbout}
              </Link>
              <Link href="#faaliyetler" className={`transition-colors ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-black'}`}>
                {t.navActivities}
              </Link>
              <Link href="#iletisim" className={`transition-colors ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-black'}`}>
                {t.navContact}
              </Link>
            </nav>

            <div className="flex items-center space-x-3 border-l pl-4 border-gray-500/30">
              <button
                onClick={toggleLang}
                className={`text-xs font-semibold px-2.5 py-1.5 border transition-colors ${isDark ? 'border-gray-700 hover:bg-gray-800 text-gray-300' : 'border-gray-300 hover:bg-gray-100 text-gray-700'}`}
              >
                {lang.toUpperCase()}
              </button>
              <button
                onClick={toggleTheme}
                className={`p-2 border transition-colors ${isDark ? 'border-gray-700 hover:bg-gray-800 text-yellow-400' : 'border-gray-300 hover:bg-gray-100 text-gray-800'}`}
                title="Tema Değiştir"
              >
                {isDark ? '☀️' : '🌙'}
              </button>
            </div>
          </div>

          {/* Mobil Menü Butonu */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={toggleLang}
              className={`text-xs font-semibold px-2 py-1 border ${isDark ? 'border-gray-700 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {lang.toUpperCase()}
            </button>
            <button
              onClick={toggleTheme}
              className={`p-1.5 border ${isDark ? 'border-gray-700 text-yellow-400' : 'border-gray-300 text-gray-800'}`}
            >
              {isDark ? '☀️' : '🌙'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 border ${isDark ? 'border-gray-700 text-white' : 'border-gray-300 text-black'}`}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobil Açılır Menü */}
        {mobileMenuOpen && (
          <div className={`md:hidden border-b px-6 py-4 space-y-4 ${isDark ? 'bg-black/95 border-gray-800' : 'bg-white/95 border-gray-200'}`}>
            <nav className="flex flex-col space-y-3 text-sm font-medium">
              <Link
                href="#hakkimizda"
                onClick={() => setMobileMenuOpen(false)}
                className={`transition-colors ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-black'}`}
              >
                {t.navAbout}
              </Link>
              <Link
                href="#faaliyetler"
                onClick={() => setMobileMenuOpen(false)}
                className={`transition-colors ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-black'}`}
              >
                {t.navActivities}
              </Link>
              <Link
                href="#iletisim"
                onClick={() => setMobileMenuOpen(false)}
                className={`transition-colors ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-black'}`}
              >
                {t.navContact}
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Hero (Giriş) Bölümü */}
      <section className={`relative h-screen flex items-center justify-center text-center px-6 transition-colors duration-300 ${isDark ? 'bg-gradient-to-b from-black via-gray-950 to-black' : 'bg-gradient-to-b from-white via-gray-50 to-white'}`}>
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            {t.heroTitle} <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>{t.heroTitleSpan}</span>
          </h1>
          <p className={`text-lg md:text-xl max-w-2xl mx-auto font-light ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {t.heroDesc}
          </p>
          <div className="pt-4">
            <Link
              href="#hakkimizda"
              className={`inline-block font-semibold px-8 py-3 transition-all duration-300 ${isDark ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'}`}
            >
              {t.heroBtn}
            </Link>
          </div>
        </div>
      </section>

      {/* Hakkımızda Bölümü */}
      <section id="hakkimizda" className={`py-28 px-6 border-t transition-colors duration-300 ${isDark ? 'bg-gray-950 border-gray-900' : 'bg-gray-50 border-gray-200'}`}>
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t.aboutTitle}</h2>
            <div className={`w-16 h-0.5 ${isDark ? 'bg-gray-500' : 'bg-gray-400'}`}></div>
          </div>
          <p className={`text-lg md:text-xl font-light leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            {t.aboutDesc}
          </p>
        </div>
      </section>

      {/* Faaliyet Alanlarımız Bölümü */}
      <section id="faaliyetler" className={`py-28 px-6 border-t transition-colors duration-300 ${isDark ? 'bg-black border-gray-900' : 'bg-white border-gray-200'}`}>
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t.activitiesTitle}</h2>
            <div className={`w-16 h-0.5 ${isDark ? 'bg-gray-500' : 'bg-gray-400'}`}></div>
            <p className={`text-base md:text-lg font-normal leading-relaxed max-w-4xl pt-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              {t.activitiesSubtitle}
            </p>
          </div>

          {/* 3 Kartlık Yapı */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* 1. Kart: Savunma Sanayi */}
            <div className={`p-6 border transition-all flex flex-col justify-between space-y-6 hover:-translate-y-1 duration-300 ${isDark ? 'bg-gray-900/50 border-gray-800 hover:border-gray-600' : 'bg-gray-50 border-gray-200 hover:border-gray-400'}`}>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold tracking-wide">{t.act1Title}</h3>
                  <span className="text-xl"></span>
                </div>
                <p className={`text-sm font-semibold ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{t.act1Sub}</p>
              </div>

              <div className="relative w-full h-48 my-4 bg-transparent flex items-center justify-center">
                <Image
                  src="/alt1.png"
                  alt="Savunma Sanayi - Turbojet Motor"
                  fill
                  className={`object-contain transition-all ${isDark ? 'brightness-95' : ''}`}
                />
              </div>

              <p className={`text-sm font-normal leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {t.act1Desc}
              </p>
            </div>

            {/* 2. Kart: Enerji Çözümleri */}
            <div className={`p-6 border transition-all flex flex-col justify-between space-y-6 hover:-translate-y-1 duration-300 ${isDark ? 'bg-gray-900/50 border-gray-800 hover:border-gray-600' : 'bg-gray-50 border-gray-200 hover:border-gray-400'}`}>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold tracking-wide">{t.act2Title}</h3>
                  <span className="text-xl"></span>
                </div>
                <p className={`text-sm font-semibold ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{t.act2Sub}</p>
              </div>

              <div className="relative w-full h-48 my-4 bg-transparent flex items-center justify-center">
                <Image
                  src="/alt2.png"
                  alt="Enerji Çözümleri - Gaz Türbinli Jeneratör"
                  fill
                  className={`object-contain transition-all ${isDark ? 'brightness-95' : ''}`}
                />
              </div>

              <p className={`text-sm font-normal leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {t.act2Desc}
              </p>
            </div>

            {/* 3. Kart: Uzay */}
            <div className={`p-6 border transition-all flex flex-col justify-between space-y-6 hover:-translate-y-1 duration-300 ${isDark ? 'bg-gray-900/50 border-gray-800 hover:border-gray-600' : 'bg-gray-50 border-gray-200 hover:border-gray-400'}`}>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold tracking-wide">{t.act3Title}</h3>
                  <span className="text-xl"></span>
                </div>
                <p className={`text-sm font-semibold ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{t.act3Sub}</p>
              </div>

              <div className="relative w-full h-48 my-4 bg-transparent flex items-center justify-center">
                <Image
                  src="/alt3.png"
                  alt="Uzay - Turbopompa"
                  fill
                  className={`object-contain transition-all ${isDark ? 'brightness-95' : ''}`}
                />
              </div>

              <p className={`text-sm font-normal leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {t.act3Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* İletişim Bölümü */}
      <section id="iletisim" className={`py-28 px-6 border-t transition-colors duration-300 ${isDark ? 'bg-gray-950 border-gray-900' : 'bg-gray-50 border-gray-200'}`}>
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t.contactTitle}</h2>
            <div className={`w-16 h-0.5 ${isDark ? 'bg-gray-500' : 'bg-gray-400'}`}></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className={`space-y-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              <p className="font-light">
                {t.contactDesc}
              </p>
              <div className="space-y-4 text-sm">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /></svg>
                  <a href={`https://${t.webVal}`} target="_blank" rel="noopener noreferrer" className="hover:underline">{t.webVal}</a>
                </div>
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                  <a href={`mailto:${t.emailVal}`} className="hover:underline">{t.emailVal}</a>
                </div>
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" /></svg>
                  <a href={`tel:${t.phoneVal.replace(/\s+/g, '')}`} className="hover:underline">{t.phoneVal}</a>
                </div>
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>
                  <span>{t.locationVal}</span>
                </div>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                required
                placeholder={t.namePlaceholder}
                className={`w-full border px-4 py-3 text-sm focus:outline-none transition-colors ${isDark ? 'bg-black border-gray-800 text-white placeholder-gray-500 focus:border-gray-500' : 'bg-white border-gray-300 text-black placeholder-gray-400 focus:border-gray-500'}`}
              />
              <input
                type="email"
                name="email"
                required
                placeholder={t.emailPlaceholder}
                className={`w-full border px-4 py-3 text-sm focus:outline-none transition-colors ${isDark ? 'bg-black border-gray-800 text-white placeholder-gray-500 focus:border-gray-500' : 'bg-white border-gray-300 text-black placeholder-gray-400 focus:border-gray-500'}`}
              />
              <textarea
                name="message"
                required
                rows={4}
                placeholder={t.messagePlaceholder}
                className={`w-full border px-4 py-3 text-sm resize-none focus:outline-none transition-colors ${isDark ? 'bg-black border-gray-800 text-white placeholder-gray-500 focus:border-gray-500' : 'bg-white border-gray-300 text-black placeholder-gray-400 focus:border-gray-500'}`}
              ></textarea>
              <button
                type="submit"
                disabled={formStatus.type === 'loading'}
                className={`w-full font-semibold py-3 text-sm transition-colors ${isDark ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'} ${formStatus.type === 'loading' ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {formStatus.type === 'loading' ? t.sendingBtn : t.sendBtn}
              </button>
              {formStatus.text && (
                <p className={`text-xs text-center mt-2 font-medium ${formStatus.type === 'success' ? 'text-green-500' : formStatus.type === 'error' ? 'text-red-500' : isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {formStatus.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 border-t text-center text-xs transition-colors duration-300 ${isDark ? 'bg-black border-gray-900 text-gray-500' : 'bg-white border-gray-200 text-gray-500'}`}>
        <p>&copy; 2026 TMT Turbo Motor Teknolojileri. {t.footerText}</p>
      </footer>
    </div>
  );
}