import { APP_NAME } from "@/config/app";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("h-8 w-8 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/logo:-rotate-6 group-hover/logo:scale-110 motion-reduce:transition-none", className)} aria-hidden="true">
      <rect width="32" height="32" rx="10" className="fill-lime" />
      <path d="M8 22 L16 10 L24 22" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" className="text-primary dark:text-primary-foreground" />
      <path d="M12 23 L16 17 L20 23" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" className="text-primary dark:text-primary-foreground" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("group/logo inline-flex items-center gap-2 font-bold tracking-tight", className)}>
      <LogoMark />
      <span data-wordmark="">{APP_NAME}</span>
    </span>
  );
}
