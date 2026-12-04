import { BriefcaseBusiness } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function BrandLogo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-xl bg-primary text-white shadow-sm">
        <BriefcaseBusiness aria-hidden className="size-[18px]" />
      </span>
      <span className="text-lg font-bold text-fg">
        {siteConfig.brand.lead}
        <span className="text-primary">{siteConfig.brand.highlight}</span>
      </span>
    </span>
  );
}
