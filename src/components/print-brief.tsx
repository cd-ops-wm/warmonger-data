import { SITE_NAME } from "@/config";

/** Button that opens the browser's print dialog (which also offers "Save as PDF"). */
export function PrintButton({ className }: { className: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={className}>
      Print / Save as PDF
    </button>
  );
}

/** Shown only on paper: the site name and, when given, the visitor's scenario. */
export function PrintHeader({ recap }: { recap?: string }) {
  return (
    <div className="print-only print-header">
      <p className="print-brand">{SITE_NAME}</p>
      {recap && (
        <p>
          <strong>Your scenario:</strong> {recap}
        </p>
      )}
    </div>
  );
}

/** Shown only on paper, at the end of each battle. */
export function PrintFooter() {
  return (
    <p className="print-only print-footer">Generated with {SITE_NAME} (free and open source)</p>
  );
}
