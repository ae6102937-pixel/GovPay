import { ArrowUpRight } from 'lucide-react';
import { ADSTERRA_CONFIG } from '@/lib/adsterra';

/**
 * Clearly labelled sponsored banner card linking to the Adsterra Smartlink.
 * Hidden during print so pay-slip printouts stay clean.
 */
export default function AdsterraSmartlinkCard() {
  return (
    <div className="bg-linear-to-r from-slate-50 via-blue-50/60 to-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs no-print">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Sponsored Partner Link
          </span>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Explore Partner Financial &amp; Savings Offers
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
            Browse curated third-party partner offers. Clicking opens an external sponsored page in a new tab.
          </p>
        </div>

        <a
          href={ADSTERRA_CONFIG.smartlinkUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="inline-flex items-center justify-center gap-1.5 shrink-0 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-xs"
        >
          <span>View Sponsored Offers</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
