import { Team } from "@/components/Team";
import { CompanyAddress, SiteDirectoryFooter, SiteNavigation } from "@/components/SiteNavigation";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata("Team — RunwayMemo", "Meet the team behind the weekly handoff.", "/team");

export default function TeamPage() {
  return <div className="inner-experience">
    <div className="inner-stack">
      <SiteNavigation />
      <main><Team standalone /></main>
      <footer className="footer-complete"><SiteDirectoryFooter /><CompanyAddress /></footer>
    </div>
  </div>;
}
