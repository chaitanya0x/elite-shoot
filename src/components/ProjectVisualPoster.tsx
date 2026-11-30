import type { VisualSceneTheme } from '../data/portfolio';

interface ProjectVisualPosterProps {
  theme: VisualSceneTheme;
  title: string;
}

export function ProjectVisualPoster({ theme, title }: ProjectVisualPosterProps) {
  switch (theme) {
    case 'espresso-boutique':
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`${title} atmospheric still frame`}
          className="w-full h-full object-cover"
        >
          <defs>
            <radialGradient id="espGlow" cx="50%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.48" />
              <stop offset="55%" stopColor="#3a2414" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0B0908" stopOpacity="1" />
            </radialGradient>
          </defs>
          <rect width="800" height="500" fill="#0B0908" />
          <rect width="800" height="500" fill="url(#espGlow)" />
          {/* Pendant warm lamps */}
          <line x1="250" y1="0" x2="250" y2="140" stroke="rgba(201,169,110,0.45)" strokeWidth="2" />
          <path d="M 215 140 L 285 140 L 270 165 L 230 165 Z" fill="#18120D" stroke="#C9A96E" strokeOpacity="0.5" />
          <circle cx="250" cy="175" r="55" fill="#C9A96E" fillOpacity="0.16" />

          <line x1="540" y1="0" x2="540" y2="110" stroke="rgba(201,169,110,0.35)" strokeWidth="2" />
          <path d="M 510 110 L 570 110 L 558 132 L 522 132 Z" fill="#18120D" stroke="#C9A96E" strokeOpacity="0.45" />
          <circle cx="540" cy="145" r="42" fill="#C9A96E" fillOpacity="0.12" />

          {/* Espresso bar counter & steam waves */}
          <rect x="0" y="345" width="800" height="155" fill="#100C09" />
          <line x1="0" y1="345" x2="800" y2="345" stroke="#C9A96E" strokeOpacity="0.35" />
          <path
            d="M 380 330 Q 365 290 392 260 T 386 195"
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="2.5"
          />
          <path
            d="M 412 332 Q 430 285 404 250 T 418 188"
            fill="none"
            stroke="rgba(201,169,110,0.32)"
            strokeWidth="2"
          />
          <rect x="355" y="310" width="90" height="35" fill="#1C1612" stroke="rgba(255,255,255,0.2)" />
        </svg>
      );

    case 'midnight-street':
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`${title} atmospheric still frame`}
          className="w-full h-full object-cover"
        >
          <defs>
            <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#090B12" />
              <stop offset="65%" stopColor="#141118" />
              <stop offset="100%" stopColor="#080808" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#nightSky)" />
          {/* Architectural skyline silhouettes */}
          <rect x="40" y="130" width="95" height="240" fill="#0E1018" />
          <rect x="150" y="80" width="120" height="290" fill="#0C0E15" />
          <rect x="520" y="95" width="110" height="275" fill="#0D0F17" />
          <rect x="650" y="150" width="105" height="220" fill="#10121B" />
          {/* Anamorphic speed light trails */}
          <path
            d="M 0 365 Q 320 340 800 280"
            fill="none"
            stroke="#C9A96E"
            strokeWidth="3"
            strokeOpacity="0.7"
          />
          <path
            d="M 0 385 Q 350 360 800 315"
            fill="none"
            stroke="#D9383A"
            strokeWidth="2"
            strokeOpacity="0.55"
          />
          <circle cx="420" cy="240" r="85" fill="#C9A96E" fillOpacity="0.09" />
          <circle cx="290" cy="200" r="45" fill="#FFFFFF" fillOpacity="0.05" />
        </svg>
      );

    case 'chronograph-macro':
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`${title} atmospheric still frame`}
          className="w-full h-full object-cover"
        >
          <defs>
            <radialGradient id="watchGlow" cx="52%" cy="46%" r="52%">
              <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.32" />
              <stop offset="60%" stopColor="#161616" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#080808" stopOpacity="1" />
            </radialGradient>
          </defs>
          <rect width="800" height="500" fill="#080808" />
          <rect width="800" height="500" fill="url(#watchGlow)" />
          {/* Precision metallic bezel rings */}
          <g transform="translate(400, 235)">
            <circle cx="0" cy="0" r="135" fill="#0D0D0D" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
            <circle cx="0" cy="0" r="118" fill="none" stroke="#C9A96E" strokeWidth="1.5" strokeOpacity="0.7" />
            <circle cx="0" cy="0" r="95" fill="none" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 9" strokeWidth="4" />
            {/* Hands */}
            <line x1="0" y1="0" x2="54" y2="-52" stroke="#C9A96E" strokeWidth="3" />
            <line x1="0" y1="0" x2="-40" y2="-28" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="6" fill="#C9A96E" />
          </g>
        </svg>
      );

    case 'golden-portrait':
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`${title} atmospheric still frame`}
          className="w-full h-full object-cover"
        >
          <defs>
            <radialGradient id="sunsetHalo" cx="60%" cy="35%" r="55%">
              <stop offset="0%" stopColor="#E6C386" stopOpacity="0.45" />
              <stop offset="45%" stopColor="#6D4B23" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#080808" stopOpacity="1" />
            </radialGradient>
          </defs>
          <rect width="800" height="500" fill="#090807" />
          <rect width="800" height="500" fill="url(#sunsetHalo)" />
          {/* Golden hour lens flare & editorial silhouette */}
          <circle cx="480" cy="175" r="92" fill="#C9A96E" fillOpacity="0.22" />
          <path
            d="M 270 500 C 275 370 325 320 380 320 C 435 320 485 370 490 500 Z"
            fill="#12100E"
            stroke="rgba(201,169,110,0.38)"
            strokeWidth="1.5"
          />
          <circle
            cx="380"
            cy="242"
            r="52"
            fill="#12100E"
            stroke="rgba(201,169,110,0.48)"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'creator-studio':
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`${title} atmospheric still frame`}
          className="w-full h-full object-cover"
        >
          <defs>
            <linearGradient id="softboxBeam" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.32" />
              <stop offset="50%" stopColor="#1A1612" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#080808" stopOpacity="1" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="#0B0B0B" />
          {/* Studio softbox diffuser panels */}
          <polygon points="90,40 240,80 180,270 50,210" fill="rgba(255,255,255,0.08)" stroke="rgba(201,169,110,0.45)" />
          <polygon points="180,270 760,460 760,120 240,80" fill="url(#softboxBeam)" />
          {/* Studio backdrop curve & tripod silhouettes */}
          <line x1="600" y1="160" x2="555" y2="480" stroke="rgba(255,255,255,0.16)" strokeWidth="3" />
          <line x1="600" y1="160" x2="645" y2="480" stroke="rgba(255,255,255,0.16)" strokeWidth="3" />
          <rect x="572" y="132" width="56" height="34" fill="#171717" stroke="#C9A96E" strokeOpacity="0.6" />
          <circle cx="566" cy="149" r="10" fill="#080808" stroke="rgba(255,255,255,0.35)" />
        </svg>
      );

    case 'architectural-light':
    default:
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`${title} atmospheric still frame`}
          className="w-full h-full object-cover"
        >
          <rect width="800" height="500" fill="#080808" />
          {/* Brutalist architectural light shafts */}
          <polygon points="140,0 280,0 520,500 320,500" fill="rgba(201,169,110,0.14)" />
          <polygon points="360,0 440,0 680,500 560,500" fill="rgba(255,255,255,0.06)" />
          <rect x="80" y="70" width="640" height="360" fill="none" stroke="rgba(255,255,255,0.1)" />
          <line x1="80" y1="250" x2="720" y2="250" stroke="rgba(201,169,110,0.22)" />
        </svg>
      );
  }
}
