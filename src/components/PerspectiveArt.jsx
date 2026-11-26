export default function PerspectiveArt({ mode = 'squares', caption = 'STRUCTURE' }) {
  return (
    <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden bg-[#070707]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(228, 216, 198, 0.08), rgba(255, 140, 89, 0.03) 38%, transparent 72%)',
        }}
      />

      {mode === 'squares' && (
        <svg
          viewBox="0 0 320 320"
          className="h-[74%] w-[74%] transition-all duration-500"
          fill="none"
          aria-hidden="true"
        >
          {[32, 58, 84, 110, 134].map((inset, idx) => (
            <rect
              key={inset}
              x={inset}
              y={inset}
              width={320 - inset * 2}
              height={320 - inset * 2}
              stroke="rgba(228, 216, 198, 0.28)"
              strokeOpacity={0.22 + idx * 0.14}
              strokeWidth="1"
            />
          ))}
          <rect x="157" y="157" width="6" height="6" fill="#ff8c59" />
          <line x1="160" y1="16" x2="160" y2="304" stroke="rgba(241,238,232,0.08)" strokeWidth="1" />
          <line x1="16" y1="160" x2="304" y2="160" stroke="rgba(241,238,232,0.08)" strokeWidth="1" />
        </svg>
      )}

      {mode === 'circles' && (
        <svg
          viewBox="0 0 320 320"
          className="h-[74%] w-[74%] transition-all duration-500"
          fill="none"
          aria-hidden="true"
        >
          {[128, 102, 76, 50, 26].map((r, idx) => (
            <circle
              key={r}
              cx="160"
              cy="160"
              r={r}
              stroke="rgba(228, 216, 198, 0.3)"
              strokeOpacity={0.22 + idx * 0.14}
              strokeWidth="1"
            />
          ))}
          <circle cx="160" cy="160" r="3.5" fill="#ff8c59" />
          <circle cx="160" cy="58" r="2.5" fill="#e5cbb0" />
          <circle cx="236" cy="160" r="2.5" fill="#e5cbb0" />
        </svg>
      )}

      {mode === 'orbit' && (
        <svg
          viewBox="0 0 320 320"
          className="h-[74%] w-[74%] transition-all duration-500"
          fill="none"
          aria-hidden="true"
        >
          <ellipse
            cx="160"
            cy="160"
            rx="126"
            ry="52"
            transform="rotate(-24 160 160)"
            stroke="rgba(228, 216, 198, 0.34)"
            strokeWidth="1"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="126"
            ry="52"
            transform="rotate(24 160 160)"
            stroke="rgba(228, 216, 198, 0.28)"
            strokeWidth="1"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="126"
            ry="52"
            transform="rotate(90 160 160)"
            stroke="rgba(228, 216, 198, 0.2)"
            strokeWidth="1"
          />
          <circle cx="160" cy="160" r="4" fill="#ff8c59" />
          <circle cx="268" cy="112" r="2.5" fill="#e5cbb0" />
          <circle cx="54" cy="208" r="2.5" fill="#e5cbb0" />
        </svg>
      )}

      <span className="pointer-events-none absolute bottom-4 right-4 font-mono text-[9px] uppercase tracking-[1.6px] text-[#9d9d9d]">
        {caption}
      </span>
    </div>
  );
}
