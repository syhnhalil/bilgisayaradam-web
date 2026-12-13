import Script from "next/script";
import { siteConfig } from "@/data/site";

/** AdSense yayıncı kimliği tanımlıysa reklam betiğini yükler. */
export function AdSenseScript() {
  if (!siteConfig.adsenseClient) return null;
  return (
    <Script
      id="adsense"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${siteConfig.adsenseClient}`}
    />
  );
}
