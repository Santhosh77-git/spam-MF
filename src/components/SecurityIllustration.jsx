export default function SecurityIllustration() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-visual__glow" />
      <svg
        viewBox="0 0 460 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hero-visual__svg"
      >
        <defs>
          <linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="55%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id="softBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EEF2FF" />
            <stop offset="100%" stopColor="#F5F3FF" />
          </linearGradient>
          <filter id="cardShadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#0F172A" floodOpacity="0.08" />
          </filter>
          <filter id="badgeShadow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#4F46E5" floodOpacity="0.22" />
          </filter>
        </defs>

        {/* Subtle circular halo */}
        <circle cx="230" cy="180" r="146" fill="url(#softBg)" />
        <circle
          cx="230"
          cy="180"
          r="116"
          stroke="#C7D2FE"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />

        {/* Main SMS Window Card */}
        <g filter="url(#cardShadow)">
          <rect
            x="92"
            y="64"
            width="276"
            height="232"
            rx="22"
            fill="#FFFFFF"
            stroke="#E2E8F0"
            strokeWidth="1.5"
          />
          {/* Card top bar */}
          <rect x="92" y="64" width="276" height="44" rx="22" fill="#F8FAFC" />
          <rect x="92" y="92" width="276" height="16" fill="#F8FAFC" />
          <line x1="92" y1="108" x2="368" y2="108" stroke="#E2E8F0" strokeWidth="1" />
          <circle cx="118" cy="86" r="5" fill="#CBD5E1" />
          <circle cx="136" cy="86" r="5" fill="#CBD5E1" />
          <circle cx="154" cy="86" r="5" fill="#CBD5E1" />
          <rect x="258" y="79" width="90" height="14" rx="7" fill="#EEF2FF" />
          <circle cx="271" cy="86" r="3.5" fill="#4F46E5" />
          <rect x="281" y="83" width="54" height="6" rx="3" fill="#A5B4FC" />

          {/* Incoming message bubble 1 (Suspicious) */}
          <rect
            x="114"
            y="128"
            width="172"
            height="58"
            rx="14"
            fill="#FEF2F2"
            stroke="#FECACA"
            strokeWidth="1"
          />
          <rect x="128" y="143" width="96" height="7" rx="3.5" fill="#F87171" />
          <rect x="128" y="158" width="138" height="6" rx="3" fill="#FCA5A5" />
          <rect x="128" y="170" width="84" height="6" rx="3" fill="#FCA5A5" opacity="0.7" />

          {/* Incoming message bubble 2 (Legitimate) */}
          <rect
            x="162"
            y="204"
            width="184"
            height="58"
            rx="14"
            fill="#F0FDF4"
            stroke="#BBF7D0"
            strokeWidth="1"
          />
          <rect x="176" y="219" width="82" height="7" rx="3.5" fill="#4ADE80" />
          <rect x="176" y="234" width="150" height="6" rx="3" fill="#86EFAC" />
          <rect x="176" y="246" width="110" height="6" rx="3" fill="#86EFAC" opacity="0.7" />
        </g>

        {/* Central Shield Badge */}
        <g filter="url(#badgeShadow)">
          <circle cx="364" cy="126" r="36" fill="url(#brandGrad)" />
          <path
            d="M364 104L380 110.5V123C380 133.2 373.1 141.7 364 145C354.9 141.7 348 133.2 348 123V110.5L364 104Z"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M357 124.5L361.8 129.3L371.5 119.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Floating Spam Flag Pill */}
        <g filter="url(#cardShadow)">
          <rect
            x="38"
            y="148"
            width="102"
            height="34"
            rx="17"
            fill="#FFFFFF"
            stroke="#FECACA"
            strokeWidth="1.2"
          />
          <circle cx="58" cy="165" r="8" fill="#FEE2E2" />
          <path
            d="M58 161V165.5M58 168.5H58.01"
            stroke="#DC2626"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <text
            x="73"
            y="169"
            fill="#B91C1C"
            fontSize="11"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            SPAM
          </text>
        </g>

        {/* Floating Verified Pill */}
        <g filter="url(#cardShadow)">
          <rect
            x="312"
            y="248"
            width="116"
            height="34"
            rx="17"
            fill="#FFFFFF"
            stroke="#BBF7D0"
            strokeWidth="1.2"
          />
          <circle cx="332" cy="265" r="8" fill="#DCFCE7" />
          <path
            d="M328.5 265L331 267.5L335.8 262.5"
            stroke="#16A34A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="347"
            y="269"
            fill="#15803D"
            fontSize="11"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            NOT SPAM
          </text>
        </g>
      </svg>
    </div>
  );
}
