export function MonalisaLogo({ className = "h-10" }: { className?: string }) {
  return (
    <div className={`bg-white px-3 py-1.5 rounded flex items-center shadow-sm ${className}`}>
      <svg viewBox="0 0 160 40" className="h-full w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Isolate the blending to only affect these circles, not the background */}
        <g style={{ isolation: 'isolate' }}>
          <g style={{ mixBlendMode: 'multiply' }}>
            <circle cx="20" cy="20" r="14" fill="#F04D44" />
            <circle cx="38" cy="20" r="14" fill="#3B55E6" />
            <circle cx="56" cy="20" r="14" fill="#E6E635" />
          </g>
        </g>
        <text 
          x="80" 
          y="28" 
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" 
          fontSize="24" 
          fontWeight="800" 
          fill="#000000" 
          letterSpacing="-1"
        >
          Monalisa
        </text>
      </svg>
    </div>
  );
}
