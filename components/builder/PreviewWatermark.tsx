export function PreviewWatermark() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      style={{ zIndex: 10 }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="preview-watermark-pattern"
          width="320"
          height="160"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-30)"
        >
          <text
            x="0"
            y="80"
            fontSize="20"
            fontFamily="'Inter', sans-serif"
            fontWeight="600"
            fill="#111827"
            opacity="0.08"
          >
            PREVIEW — ResumeForge
          </text>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#preview-watermark-pattern)" />
    </svg>
  );
}
