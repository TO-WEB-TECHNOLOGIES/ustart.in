'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import Footer from '../delete-account/DeleteAccountFooter';

const EMAIL = 'partner@ustart.in';

const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(
  'Restaurant Account Deletion Request'
)}&body=${encodeURIComponent(
  'Hi USTART Team,\r\n\r\nPlease delete my restaurant account.\r\n\r\nRestaurant Name: \r\nMobile Number: \r\n'
)}`;

const LEAVING_BEHIND = [
  { icon: 'fa-store', title: 'Your Restaurant Listing', text: 'Hungry customers will no longer find you on USTART.' },
  { icon: 'fa-bag-shopping', title: 'New Orders', text: 'No more orders coming your way through USTART.' },
  { icon: 'fa-utensils', title: 'Your Online Menu', text: 'The menu you built with us will go with your account.' },
];

const REQUIRED_DETAILS = [
  { icon: 'fa-store', title: 'Restaurant Name', text: 'As registered on USTART' },
  { icon: 'fa-phone', title: 'Mobile Number', text: 'The number linked to your restaurant account' },
];

// Same palette as /delete-account.
const colors = {
  primary: '#0F2441',
  dark: '#0A182C',
  light: '#F4F7FA',
};

export default function RestAccountDeletion() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans antialiased selection:bg-orange-400 selection:text-white" style={{ backgroundColor: colors.light, color: colors.dark }}>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        precedence="default"
      />

      {/* --- SIMPLE NAVBAR --- */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'}`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link href="/" aria-label="USTART home">
            <div className="w-[120px] md:w-[150px] hover:opacity-80 transition-opacity">
              <Logo color={colors.primary} />
            </div>
          </Link>
          <Link href="/" className="text-sm font-bold uppercase tracking-wide hover:text-orange-400 transition-colors text-[#0F2441]">
            <i className="fa-solid fa-arrow-left mr-2" aria-hidden="true"></i> Back to Home
          </Link>
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-grow pt-32 pb-24 px-6 flex items-center justify-center">
        <div className="max-w-5xl w-full bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row">

          {/* LEFT SIDE: retention pitch */}
          <div className="w-full md:w-5/12 p-10 md:p-12 text-white flex flex-col justify-between relative overflow-hidden" style={{ backgroundColor: colors.primary }}>
            <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] opacity-5 pointer-events-none" aria-hidden="true">
              <Logo color="#ffffff" />
            </div>

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-3xl mb-8">
                <i className="fa-regular fa-face-frown text-orange-400" aria-hidden="true"></i>
              </div>
              <p className="text-4xl font-black mb-4 leading-tight">
                Closing your <br /> kitchen with us?
              </p>
              <p className="text-lg text-gray-300 mb-10 font-light">
                We are sad to see your restaurant go but hope you&apos;ll partner with us again one day.
              </p>

              <div className="space-y-6 mb-10">
                <h2 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-4">What you&apos;ll leave behind:</h2>
                {LEAVING_BEHIND.map(({ icon, title, text }) => (
                  <div key={title} className="flex items-start gap-4">
                    <i className={`fa-solid ${icon} fa-fw text-orange-400 mt-1`} aria-hidden="true"></i>
                    <div>
                      <h3 className="font-bold">{title}</h3>
                      <p className="text-sm text-gray-400">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-auto">
              <Link
                href="/"
                className="w-full py-4 rounded-xl font-bold bg-white text-[#0F2441] text-center transition-transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-heart text-orange-400" aria-hidden="true"></i> Nevermind, I&apos;ll stay
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE: how to request deletion */}
          <div className="w-full md:w-7/12 p-10 md:p-12 bg-white flex flex-col justify-center">
            <h1 className="text-2xl font-bold mb-2" style={{ color: colors.primary }}>Restaurant Account Deletion</h1>
            <p className="text-gray-500 mb-8 text-sm leading-relaxed">
              For Restaurant Account Deletion, kindly mail to{' '}
              <a href={MAILTO} className="font-bold text-orange-600 hover:underline">{EMAIL}</a>{' '}
              with your restaurant name and mobile number.
            </p>

            <div className="p-6 bg-gray-50 border border-gray-200 rounded-xl mb-8">
              <p className="text-sm font-bold text-gray-700 mb-2">Send your request to</p>
              <p className="text-xl md:text-2xl font-black break-all select-all" style={{ color: colors.primary }}>{EMAIL}</p>
            </div>

            <h2 className="text-sm font-bold text-gray-700 mb-4">Include in your email</h2>
            <ul className="space-y-4 mb-8">
              {REQUIRED_DETAILS.map(({ icon, title, text }) => (
                <li key={title} className="flex items-center gap-4">
                  <span className="w-11 h-11 shrink-0 rounded-xl bg-orange-50 flex items-center justify-center">
                    <i className={`fa-solid ${icon} text-orange-500`} aria-hidden="true"></i>
                  </span>
                  <span>
                    <span className="block font-bold" style={{ color: colors.primary }}>{title}</span>
                    <span className="block text-sm text-gray-500">{text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={MAILTO}
              className="w-full py-4 rounded-xl font-bold text-center transition-all duration-300 border-2 flex items-center justify-center gap-2 border-red-500 text-red-500 hover:bg-red-50"
            >
              <i className="fa-regular fa-envelope" aria-hidden="true"></i> Email Deletion Request
            </a>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
