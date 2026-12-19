import { Github, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { footerContacts } from '../data/contact';

export default function BentoFooter({
  cutoutSrc = '/images/nabila_cutout.png',
}) {
  const { lang } = useLanguage();
  const isId = lang === 'id';

  return (
    <footer id="contact-footer" className="mt-20 scroll-mt-24 sm:mt-24">
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-5">
        {/* Left: Warm Mustard Yellow — LET'S WORK TOGETHER! + Pop-out Cutout Portrait */}
        <div className="relative flex min-h-[180px] items-center rounded-3xl bg-mustard px-5 py-6 text-[#332018] sm:min-h-[220px] sm:px-8 sm:py-7 lg:col-span-5">
          <div className="relative z-10 max-w-[56%]">
            <h2 className="editorial-display text-3xl leading-[0.94] text-[#332018] sm:text-5xl">
              LET&apos;S
              <br />
              WORK
              <br />
              TOGETHER!
            </h2>
          </div>

          <img
            src={cutoutSrc}
            alt="Nur Nabila"
            className="pointer-events-none absolute bottom-0 right-2 h-[205px] w-auto select-none object-contain object-bottom drop-shadow-[0_10px_18px_rgba(51,32,24,0.2)] sm:right-4 sm:h-[275px]"
          />
        </div>

        {/* Right: Dusty Slate Blue — Compact 2-Row Horizontal Contact Grid */}
        <div className="flex flex-col justify-between rounded-3xl bg-slate px-5 py-6 text-cream sm:px-8 sm:py-7 lg:col-span-7">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream/80">
              {isId ? 'HUBUNGI SAYA' : 'GET IN TOUCH'}
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <a
                href={footerContacts.email.href}
                className="flex items-center gap-2.5 rounded-xl bg-cream/10 px-3.5 py-2.5 text-xs font-medium text-cream transition-colors hover:bg-cream/20 sm:text-sm"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{footerContacts.email.label}</span>
              </a>

              <a
                href={footerContacts.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-xl bg-cream/10 px-3.5 py-2.5 text-xs font-medium text-cream transition-colors hover:bg-cream/20 sm:text-sm"
              >
                <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{footerContacts.linkedin.label}</span>
              </a>

              <a
                href={footerContacts.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-xl bg-cream/10 px-3.5 py-2.5 text-xs font-medium text-cream transition-colors hover:bg-cream/20 sm:text-sm"
              >
                <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{footerContacts.github.label}</span>
              </a>

              <a
                href={footerContacts.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-xl bg-cream/10 px-3.5 py-2.5 text-xs font-medium text-cream transition-colors hover:bg-cream/20 sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{footerContacts.whatsapp.label}</span>
              </a>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-cream/20 pt-3.5 text-[11px] font-medium text-cream/80">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{footerContacts.location[lang]}</span>
            </span>
            <span>© 2026 Nur Nabila, S.Mat.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
