import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/act/Logo";
import { APP_NAME } from "@/config/app";
import { useAuth } from "@/hooks/use-auth";

const LOGO_LINK = "rounded-full outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring";
const FOOT_LINK = "inline-flex min-h-8 items-center rounded-full hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring";

/** Header for the public pages other than the landing page, on the landing page's container. */
export function SiteHeader({ cta = "Start free" }: { cta?: string }) {
  const { user } = useAuth();
  return (
    <header className="site-header mx-auto max-w-6xl py-5 print:hidden">
      <Link to="/" aria-label={`${APP_NAME} home`} className={LOGO_LINK}><Logo className="whitespace-nowrap text-lg" /></Link>
      <div className="flex items-center gap-1 sm:gap-2">
        <Button asChild variant="ghost" className="hidden rounded-full sm:inline-flex"><Link to="/schools">For schools</Link></Button>
        {user ? <Button asChild className="rounded-full"><Link to="/dashboard">Dashboard</Link></Button> : <>
          <Button asChild variant="ghost" className="rounded-full"><Link to="/auth">Sign in</Link></Button>
          <Button asChild className="rounded-full"><Link to="/auth" search={{ mode: "signup" }}>{cta}</Link></Button>
        </>}
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border print:hidden">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground">
        <span>© {new Date().getFullYear()} {APP_NAME}. Not affiliated with ACT, Inc.</span>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-1">
          <Link to="/" className={FOOT_LINK}>Home</Link>
          <Link to="/play" className={FOOT_LINK}>Games</Link>
          <Link to="/trap" className={FOOT_LINK}>Trap of the Day</Link>
          <Link to="/class" className={FOOT_LINK}>Class Mode</Link>
          <Link to="/how-close" className={FOOT_LINK}>How close we are</Link>
          <Link to="/faq" className={FOOT_LINK}>ACT questions</Link>
          <Link to="/act-practice-questions/$subject" params={{ subject: "math" }} className={FOOT_LINK}>Practice questions</Link>
          <Link to="/act-study-plan" className={FOOT_LINK}>Study plan</Link>
          <Link to="/act-math-formulas" className={FOOT_LINK}>Math formulas</Link>
          <Link to="/act-grammar-rules" className={FOOT_LINK}>Grammar rules</Link>
          <Link to="/schools" className={FOOT_LINK}>For schools</Link>
          <Link to="/terms" className={FOOT_LINK}>Terms</Link>
          <Link to="/privacy" className={FOOT_LINK}>Privacy</Link>
        </nav>
      </div>
    </footer>
  );
}
