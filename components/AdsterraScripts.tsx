import Script from 'next/script';
import { ADSTERRA_CONFIG } from '@/lib/adsterra';

/**
 * Loads site-wide Adsterra scripts (popunder and social bar) across all routes.
 */
export default function AdsterraScripts() {
  return (
    <>
      <Script
        id="adsterra-popunder"
        src={ADSTERRA_CONFIG.popunderScriptUrl}
        data-cfasync="false"
        strategy="afterInteractive"
      />
      <Script
        id="adsterra-social-bar"
        src={ADSTERRA_CONFIG.socialBarScriptUrl}
        data-cfasync="false"
        strategy="afterInteractive"
      />
    </>
  );
}
