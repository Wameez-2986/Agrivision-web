import Button from "@/components/ui/Button";
import { APK_CONFIG } from "@/data/download";

export default function DownloadButton({
  variant = "primary",
  size = "lg",
  className = "",
  showIcon = true,
  children,
}) {
  return (
    <Button
      href={APK_CONFIG.downloadPath}
      download={APK_CONFIG.filename}
      variant={variant}
      size={size}
      className={className}
      aria-label={APK_CONFIG.ctaLabel}
    >
      {showIcon && (
        <svg
          className="w-5 h-5 mr-2 flex-shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      )}
      <span>{children || APK_CONFIG.ctaLabel}</span>
    </Button>
  );
}
