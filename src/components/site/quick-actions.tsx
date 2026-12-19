import { Button } from "@/components/ui/button";
import { SiteLink } from "@/components/ui/site-link";
import { links } from "@/lib/site";
import { Dock } from "./dock";

export function QuickActions() {
  return (
    <Dock>
      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-neon/20 bg-night/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] md:hidden"
      >
        <Button asChild variant="outline" size="sm" className="min-h-12 flex-1">
          <SiteLink href={links.menu}>Menu</SiteLink>
        </Button>
        <Button asChild size="sm" className="min-h-12 flex-1 !flex-[1.7]">
          <SiteLink href={links.book}>Book a table</SiteLink>
        </Button>
      </nav>
    </Dock>
  );
}
