import { Link } from "@tanstack/react-router";

const footerLink =
  "inline-flex min-h-11 items-center px-1 font-semibold underline underline-offset-4 transition-colors duration-150 hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="print-hide border-t border-border px-5 py-8 text-center text-sm text-muted-foreground">
      <nav aria-label="Footer" className="mb-3 flex flex-wrap justify-center gap-x-5">
        <Link to="/about" className={footerLink}>
          About
        </Link>
        <Link to="/contribute" className={footerLink}>
          Contribute
        </Link>
        <Link to="/data-notes" className={footerLink}>
          Data notes
        </Link>
        <Link to="/support" className={footerLink}>
          Support
        </Link>
      </nav>
      Free and open source
    </footer>
  );
}
