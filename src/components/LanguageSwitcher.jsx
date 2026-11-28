import React from 'react';

const names = { hy: 'Հայերեն', ru: 'Русский', en: 'English' };
const labels = { hy: 'ՀԱՅ', ru: 'РУС', en: 'ENG' };

export default function LanguageSwitcher({ current, section = 'home' }) {
  const destinations = section === 'services'
    ? { hy: '/hy/services/', ru: '/ru/services/', en: '/en/services/' }
    : { hy: '/', ru: '/ru/', en: '/en/' };
  const codes = ['hy', 'ru', 'en'];

  return (
    <nav aria-label="Language" className="inline-flex items-center rounded-full border border-pink-500/25 bg-white/5 p-1 text-xs font-semibold tracking-wide">
      {codes.map((code) => (
        <a
          key={code}
          href={destinations[code]}
          hrefLang={code}
          aria-label={names[code]}
          aria-current={current === code ? 'page' : undefined}
          className={`rounded-full px-2.5 py-1.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 ${current === code ? 'bg-pink-500 text-white shadow-sm' : 'text-gray-300 hover:bg-white/10 hover:text-white'}`}
        >
          {labels[code]}
        </a>
      ))}
    </nav>
  );
}
