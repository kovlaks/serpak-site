export function TourIllustration({ copy }: { copy: { title: string; description: string; caption: string } }) {
  return (
    <figure className="min-w-0 rounded-3xl bg-gradient-to-br from-[#123746] to-[#0A2530] p-3 ring-1 ring-white/10 sm:p-5">
      <svg
        viewBox="0 0 680 378"
        role="img"
        aria-labelledby="tour-illustration-title tour-illustration-description"
        className="block h-auto w-full"
      >
        <title id="tour-illustration-title">{copy.title}</title>
        <desc id="tour-illustration-description">
          {copy.description}
        </desc>
        <path d="M250 63 646 198 412 365 16 230Z" fill="#0A2530" />
        <g transform="matrix(.88 .30 -.65 .43 250 50)">
          <path d="M0 0H450V360H0Z" fill="#0F3A4D" stroke="white" strokeOpacity=".28" strokeWidth="2" />
          <path d="M0 0H165V360H0ZM280 0H450V360H280Z" fill="#123746" />
          <path d="M0 90H450M0 180H450M0 270H450M82 0V360M355 0V360" stroke="white" strokeOpacity=".14" strokeWidth="2" />
          <rect x="26" y="134" width="116" height="180" rx="14" fill="#0A2530" stroke="white" strokeOpacity=".28" strokeWidth="2" />
        </g>
        <path d="M16 205 250 50 646 185V150L250 15 16 170Z" fill="#123746" />
        <path d="M250 15 16 170V205L250 50Z" fill="#0F3A4D" />
        <path d="M16 170 250 15 646 150M250 15V50" fill="none" stroke="white" strokeOpacity=".35" strokeWidth="2" />
        <path d="M276 41 365 71M497 116 601 151" stroke="white" strokeOpacity=".45" strokeWidth="4" strokeLinecap="round" />
        <g transform="matrix(.88 .30 -.65 .43 250 50)">
          <g transform="translate(0 10)" fill="#0A2530">
            <rect x="23" y="147" width="45" height="151" rx="10" />
            <rect x="87" y="152" width="45" height="57" rx="12" />
            <rect x="320" y="153" width="105" height="160" rx="10" />
          </g>
          <rect x="23" y="147" width="45" height="151" rx="10" fill="white" fillOpacity=".43" />
          <path d="M34 160V284M35 204H63M35 244H63" fill="none" stroke="#123746" strokeWidth="3" />
          <rect x="87" y="152" width="45" height="57" rx="12" fill="#0F3A4D" />
          <rect x="320" y="153" width="105" height="160" rx="10" fill="white" fillOpacity=".43" />
          <path d="M323 210H422V302Q422 310 414 310H331Q323 310 323 302Z" fill="#0F3A4D" />
          <rect x="329" y="163" width="38" height="35" rx="6" fill="white" fillOpacity=".58" />
          <rect x="378" y="163" width="38" height="35" rx="6" fill="white" fillOpacity=".58" />
        </g>
        <g fill="#0F3A4D" stroke="white" strokeOpacity=".35" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M395.2 99.5 266.5 184.6V163.6L395.2 78.5ZM215.8 218.1 161.2 254.3V233.3L215.8 197.1Z" />
          <path d="M496.4 134 451.6 163.7V142.7L496.4 113ZM405.4 194.2 262.4 288.8V267.8L405.4 173.2Z" />
        </g>
        <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-amber-300">
          <path d="M167 185 280.5 224 372 163 500 207" strokeDasharray="4 8" />
          <path d="m226 200 10 9-13 1m197-32 10 9-13 1" />
        </g>
        <g fill="#0A2530" stroke="currentColor" strokeWidth="3" className="text-amber-300">
          <circle cx="167" cy="185" r="9" />
          <circle cx="329" cy="192" r="9" />
          <circle cx="500" cy="207" r="9" />
        </g>
        <g fill="currentColor" className="text-amber-300">
          <circle cx="167" cy="185" r="3" />
          <circle cx="329" cy="192" r="3" />
          <circle cx="500" cy="207" r="3" />
        </g>
      </svg>
      <figcaption className="px-2 pb-2 text-center text-sm text-neutral-200/90">{copy.caption}</figcaption>
    </figure>
  );
}
