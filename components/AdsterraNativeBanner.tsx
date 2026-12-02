import Script from 'next/script';
import { ADSTERRA_CONFIG } from '@/lib/adsterra';

/**
 * Renders the Adsterra Native Banner slot and its high-priority async script.
 * Hidden during print so pay-slip printouts stay clean.
 */
export default function AdsterraNativeBanner() {
  return (
    <div
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs no-print"
      aria-label="Sponsored content"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Sponsored
        </span>
      </div>

      <Script
        id="adsterra-native-banner"
        src={ADSTERRA_CONFIG.nativeBannerScriptUrl}
        async
        fetchPriority="high"
        data-cfasync="false"
        strategy="afterInteractive"
      />
      <div
        id={ADSTERRA_CONFIG.nativeBannerContainerId}
        className="w-full min-h-[90px] overflow-hidden"
      />
    </div>
  );
}
