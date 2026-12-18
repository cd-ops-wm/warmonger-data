import { Link } from "@tanstack/react-router";

const navLink =
  "inline-flex min-h-11 items-center border-b-2 border-transparent px-1 text-sm font-semibold text-muted-foreground transition-colors duration-150 hover:text-foreground";
const activeNavLink = { className: "border-primary text-foreground" };

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <nav
        aria-label="Main"
        className="mx-auto flex w-full max-w-2xl items-center gap-5 px-4 sm:px-5"
      >
        <Link to="/" className={navLink} activeProps={activeNavLink} activeOptions={{ exact: true, includeSearch: false }}>
          Home
        </Link>
        <Link to="/battles" className={navLink} activeProps={activeNavLink} activeOptions={{ includeSearch: false }}>
          Library
        </Link>
      </nav>
    </header>
  );
}
