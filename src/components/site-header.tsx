import { Link, useLocation } from "@tanstack/react-router";

const navLink =
  "inline-flex min-h-11 items-center border-b-2 px-1 text-sm font-semibold transition-colors duration-150 hover:text-foreground";
const idle = "border-transparent text-muted-foreground";
const current = "border-primary text-foreground";

export function SiteHeader() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const inLibrary = pathname === "/battles" || pathname.startsWith("/battles/");
  const atHome = pathname === "/";

  return (
    <header className="print-hide border-b border-border">
      <nav
        aria-label="Main"
        className="mx-auto flex w-full max-w-2xl items-center gap-5 px-4 sm:px-5"
      >
        <Link
          to="/"
          className={`${navLink} ${atHome ? current : idle}`}
          aria-current={atHome ? "page" : undefined}
        >
          Home
        </Link>
        <Link to="/battles" className={`${navLink} ${inLibrary ? current : idle}`}>
          Library
        </Link>
      </nav>
    </header>
  );
}
