/**
 * Bok Tou wordmark (concept C): both "o" letters are drawn as QR finder squares.
 * Sized in `em`, so it scales with the parent's font-size and inherits its text colour.
 * The outer ring uses the brand saffron (`--primary`).
 */
function ScanEye() {
  return (
    <svg className="bt-logo-eye" viewBox="0 0 44 44" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="38" height="38" rx="11" fill="none" stroke="var(--primary)" strokeWidth="6" />
      <rect x="15" y="15" width="14" height="14" rx="4" fill="currentColor" />
    </svg>
  )
}

export function BokTouLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`bt-logo ${className}`.trim()} role="img" aria-label="Bok Tou">
      <span aria-hidden="true">b</span>
      <ScanEye />
      <span aria-hidden="true">k</span>
      <span className="bt-logo-space" aria-hidden="true" />
      <span aria-hidden="true">t</span>
      <ScanEye />
      <span aria-hidden="true">u</span>
    </span>
  )
}
