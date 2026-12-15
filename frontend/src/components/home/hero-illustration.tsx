export default function HeroIllustration() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 560 540"
      className="relative z-10 h-auto w-full"
      role="img"
      aria-label="یخچال، ماشین لباسشویی و جاروبرقی رباتیک زیر سقف سون کالا"
    >
      <rect className="il-frame" x="8" y="8" width="544" height="524" rx="56"></rect>
      <circle className="il-glow" cx="280" cy="300" r="214"></circle>
      <path
        d="M112 178 L280 66 L448 178"
        fill="none"
        stroke="#FFC857"
        strokeWidth="24"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></path>
      <rect className="il-floor" x="56" y="476" width="448" height="6" rx="3"></rect>
      <rect className="il-body" x="104" y="196" width="140" height="284" rx="22"></rect>
      <path className="il-line" d="M104 292 H244"></path>
      <rect x="120" y="218" width="9" height="52" rx="4.5" fill="#1F8A5B"></rect>
      <rect x="120" y="314" width="9" height="84" rx="4.5" fill="#1F8A5B"></rect>
      <rect className="il-strip" x="150" y="232" width="62" height="10" rx="5"></rect>
      <rect className="il-body2" x="268" y="272" width="150" height="208" rx="22"></rect>
      <path className="il-line" d="M268 322 H418"></path>
      <circle cx="294" cy="297" r="7" fill="#1F8A5B"></circle>
      <rect x="350" y="288" width="48" height="18" rx="9" fill="#FFC857"></rect>
      <circle className="il-ring" cx="343" cy="402" r="54" fill="#17724B" strokeWidth="10"></circle>
      <circle cx="343" cy="402" r="38" fill="#1F8A5B"></circle>
      <path
        d="M322 396 a22 22 0 0 1 36 -10"
        fill="none"
        stroke="#3DBE88"
        strokeWidth="5"
        strokeLinecap="round"
      ></path>
      <ellipse cx="478" cy="478" rx="42" ry="6" fill="#0D1411" opacity=".25"></ellipse>
      <rect className="il-body" x="438" y="446" width="80" height="30" rx="15"></rect>
      <rect className="il-dark" x="454" y="436" width="48" height="14" rx="7"></rect>
      <circle cx="478" cy="443" r="3.5" fill="#FFC857"></circle>
      <circle cx="486" cy="236" r="5" fill="#FFC857"></circle>
      <circle cx="502" cy="262" r="3" fill="#3DBE88"></circle>
      <circle cx="62" cy="130" r="4" fill="#3DBE88"></circle>
    </svg>
  );
}
