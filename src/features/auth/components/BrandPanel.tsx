import { BellRing, BriefcaseBusiness, ScanSearch, Sparkles } from 'lucide-react';
import { siteConfig } from '@/config/site';

const highlights = [
  { icon: ScanSearch, text: 'AI match scores for every job and candidate' },
  { icon: Sparkles, text: 'Resume parsing with skill-gap insights' },
  { icon: BellRing, text: 'Automated interview campaigns' },
];

export function BrandPanel() {
  return (
    <div className="relative hidden overflow-hidden bg-primary p-10 text-white lg:flex lg:w-1/2 lg:flex-col lg:justify-center xl:p-14">
      <div
        aria-hidden
        className="absolute top-10 left-10 size-32 rounded-full border border-white/10"
      />
      <div
        aria-hidden
        className="absolute right-10 bottom-10 size-48 rounded-full border border-white/10"
      />
      <div className="relative">
        <span className="inline-grid size-20 place-items-center rounded-3xl border border-white/20 bg-white/10">
          <BriefcaseBusiness aria-hidden className="size-10" />
        </span>
        <h2 className="mt-8 text-4xl font-bold">Welcome to {siteConfig.name}</h2>
        <p className="mt-4 max-w-sm leading-relaxed text-white/80">{siteConfig.tagline}</p>
        <ul className="mt-10 space-y-4">
          {highlights.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-white/90">
              <Icon aria-hidden className="size-5 shrink-0" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
