import type { ReactNode } from "react";
import { StudioHeader, StudioFooter } from "@/components/studio/Shell";
import { AnalyticsConsent } from "@/components/studio/AnalyticsConsent";
import "./studio.css";
export default function MarketingLayout({ children }: { children: ReactNode }) {
  return <div className="studio"><a className="skip-link" href="#main">Skip to content</a><StudioHeader/><main id="main">{children}</main><StudioFooter/><AnalyticsConsent/></div>;
}
