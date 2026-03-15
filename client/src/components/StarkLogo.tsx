export default function StarkLogo() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="stark-logo"
    >
      <defs>
        <style>{`
          @keyframes glow {
            0%, 100% { filter: drop-shadow(0 0 4px rgba(34, 211, 238, 0.6)); }
            50% { filter: drop-shadow(0 0 12px rgba(34, 211, 238, 1)); }
          }
          @keyframes rotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .stark-logo {
            animation: glow 2s ease-in-out infinite;
          }
          .stark-inner {
            transform-origin: 20px 20px;
            animation: rotate 8s linear infinite;
          }
        `}</style>
      </defs>
      
      {/* Outer circle */}
      <circle cx="20" cy="20" r="18" stroke="url(#gradient1)" strokeWidth="2" fill="none" opacity="0.8" />
      
      {/* Inner animated elements */}
      <g className="stark-inner">
        {/* Core */}
        <circle cx="20" cy="20" r="4" fill="url(#gradient2)" />
        
        {/* Orbiting dots */}
        <circle cx="20" cy="8" r="2" fill="#06b6d4" opacity="0.8" />
        <circle cx="32" cy="20" r="2" fill="#06b6d4" opacity="0.8" />
        <circle cx="20" cy="32" r="2" fill="#06b6d4" opacity="0.8" />
        <circle cx="8" cy="20" r="2" fill="#06b6d4" opacity="0.8" />
      </g>
      
      {/* Lightning bolt accent */}
      <path
        d="M 20 12 L 24 20 L 20 20 L 24 28"
        stroke="url(#gradient2)"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        opacity="0.6"
      />
      
      {/* Gradients */}
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
    </svg>
  );
}
