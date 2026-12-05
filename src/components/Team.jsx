import React from 'react';
import { useTranslation } from 'react-i18next';

export default function Team() {
  const { t } = useTranslation();

  return (
    <section id="team" aria-labelledby="team-heading" className="scroll-mt-16 bg-[#101013] py-20 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(236,72,153,0.08),transparent_55%)] pointer-events-none" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative mb-10 text-center">
          <h2 id="team-heading" className="text-3xl font-semibold text-pink-500">{t('team.title')}</h2>
          <p className="mt-3 text-gray-300 max-w-2xl mx-auto leading-7">{t('team.intro')}</p>
        </div>

        <div className="relative grid gap-4 sm:gap-6 md:grid-cols-[2fr_1fr]">
          <figure className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#18181b] shadow-[0_16px_40px_rgba(0,0,0,0.25)]">
            <img
              src="/images/team/solo-team.jpg"
              alt={t('team.groupAlt')}
              width="1774"
              height="887"
              loading="lazy"
              decoding="async"
              className="block w-full aspect-[2/1] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-5 pt-12 pb-5 text-lg font-semibold text-white">{t('team.groupCaption')}</figcaption>
          </figure>
          <figure className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#18181b] shadow-[0_16px_40px_rgba(0,0,0,0.25)]">
            <img
              src="/images/team/solo-barber.jpg"
              alt={t('team.barberAlt')}
              width="1254"
              height="1254"
              loading="lazy"
              decoding="async"
              className="block w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-5 pt-12 pb-5 text-lg font-semibold text-white">Solo Barber</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
