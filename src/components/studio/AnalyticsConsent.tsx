"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const id = "G-QCPX0L5W4J";
const clarityId = "zobcc2tmfo";
// Ask again because Clarity adds session replay to the previous GA-only consent.
const key = "lumenspire-analytics-consent-v2";
const changeEvent = "lumenspire-analytics-change";
type Choice = "accepted" | "declined" | "unset";
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  "ga-disable-G-QCPX0L5W4J"?: boolean;
  clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
};
function subscribe(callback: () => void) {
  window.addEventListener(changeEvent, callback);
  window.addEventListener("storage", callback);
  return () => { window.removeEventListener(changeEvent, callback); window.removeEventListener("storage", callback); };
}
function readChoice(): Choice {
  try {
    const value = localStorage.getItem(key);
    return value === "accepted" || value === "declined" ? value : "unset";
  } catch { return "unset"; }
}
function serverChoice(): Choice { return "unset"; }
function clearAnalyticsCookies() {
  for (const item of document.cookie.split(";")) {
    const name = item.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_") || name === "_clck" || name === "_clsk") {
      for (const domain of ["", window.location.hostname, ".lumenspirelabs.com"]) {
        document.cookie = name + "=; Max-Age=0; Path=/; SameSite=Lax" + (domain ? "; Domain=" + domain : "");
      }
    }
  }
}
function safeReferrer() {
  try { return document.referrer ? new URL(document.referrer).origin + "/" : ""; }
  catch { return ""; }
}
export function AnalyticsConsent() {
  const savedChoice = useSyncExternalStore(subscribe, readChoice, serverChoice);
  const [temporaryChoice, setTemporaryChoice] = useState<Choice>("unset");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const choice = temporaryChoice !== "unset" ? temporaryChoice : savedChoice;
  const pathname = usePathname();
  const initialized = useRef(false);
  const previousPage = useRef("");
  useEffect(() => {
    // Keep localhost, previews, and the Hair Driver QR utility out of production reports.
    if (!["lumenspirelabs.com", "www.lumenspirelabs.com"].includes(window.location.hostname)) return;
    const w = window as AnalyticsWindow;
    if (choice !== "accepted") {
      w[`ga-disable-${id}`] = true;
      if (initialized.current) {
        w.gtag?.("consent", "update", { analytics_storage: "denied" });
        w.clarity?.("consentv2", { analytics_Storage: "denied", ad_Storage: "denied" });
        clearAnalyticsCookies();
        previousPage.current = "";
        // Clarity can collect cookieless events after revocation; reload without either tag.
        window.location.reload();
      }
      return;
    }
    w[`ga-disable-${id}`] = false;
    const location = window.location.origin + pathname;
    const referrer = previousPage.current || safeReferrer();
    if (!initialized.current) {
      w.dataLayer = w.dataLayer || [];
      // Google tag expects the arguments object used by its standard bootstrap.
      // eslint-disable-next-line prefer-rest-params
      w.gtag = function () { w.dataLayer?.push(arguments); };
      w.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      w.gtag("js", new Date());
      w.gtag("config", id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, page_location: location, page_referrer: referrer });
      const script = document.createElement("script");
      script.id = "lumenspire-google-tag";
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
      document.head.appendChild(script);
      // Queue consent before the Clarity tag loads; never load before opt-in.
      w.clarity = w.clarity || function () {
        // eslint-disable-next-line prefer-rest-params
        (w.clarity!.q = w.clarity!.q || []).push(arguments);
      };
      w.clarity("consentv2", { analytics_Storage: "granted", ad_Storage: "denied" });
      const clarityScript = document.createElement("script");
      clarityScript.id = "lumenspire-clarity-tag";
      clarityScript.async = true;
      clarityScript.src = "https://www.clarity.ms/tag/" + clarityId;
      document.head.appendChild(clarityScript);
      initialized.current = true;
    } else {
      w.gtag?.("consent", "update", { analytics_storage: "granted" });
    }
    if (previousPage.current !== location) {
      w.gtag?.("set", { page_location: location, page_referrer: referrer });
      w.gtag?.("event", "page_view", { page_location: location, page_referrer: referrer, page_title: document.title, send_to: id });
      previousPage.current = location;
    }
  }, [choice, pathname]);

  function choose(value: Choice) {
    try { localStorage.setItem(key, value); setTemporaryChoice("unset"); window.dispatchEvent(new Event(changeEvent)); } catch { setTemporaryChoice(value); }
    setSettingsOpen(false);
  }

  return <>
    <div className="st-analytics-settings"><div className="st-wrap"><button type="button" onClick={() => setSettingsOpen(true)}>Cookie settings</button></div></div>
    {(choice === "unset" || settingsOpen) && <aside className="st-analytics-notice" aria-label="Analytics cookie preferences">
      <div><strong>Website analytics</strong><p>With your permission, we use Google Analytics and Microsoft Clarity cookies and similar technologies to understand visits, clicks, scrolling and session recordings. Enquiry forms are masked. Analytics are optional, and you can change your choice in Cookie settings.</p><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a> · <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer">Microsoft Privacy Statement</a> · <Link href="/privacy">Our privacy policy</Link></div>
      <div className="st-analytics-actions"><button type="button" className="st-button st-outline" onClick={() => choose("declined")}>Decline</button><button type="button" className="st-button" onClick={() => choose("accepted")}>Accept analytics</button></div>
    </aside>}
  </>;
}
