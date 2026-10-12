export function SystemArt() {
  return (
    <div className="system-art" aria-hidden="true">
      <div className="art-overline">
        <span className="crosshair">+</span> CONNECTING THE PIECES{" "}
        <span className="art-index">FIG. 01</span>
      </div>
      <svg className="system-svg" viewBox="0 0 540 450" fill="none">
        <defs>
          <pattern
            id="art-grid"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r=".8" fill="#344354" opacity=".6" />
          </pattern>
          <linearGradient
            id="plane-blue"
            x1="270"
            y1="80"
            x2="270"
            y2="300"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#213e62" />
            <stop offset="1" stopColor="#101a2a" />
          </linearGradient>
          <linearGradient
            id="plane-orange"
            x1="100"
            y1="200"
            x2="430"
            y2="400"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#382b24" />
            <stop offset="1" stopColor="#171a24" />
          </linearGradient>
        </defs>
        <rect width="540" height="450" fill="url(#art-grid)" />
        <path
          d="M270 80v326M60 275l420-5M82 148l391 208"
          stroke="#293748"
          strokeDasharray="3 8"
        />
        <path
          d="M270 219 454 310 270 402 86 310Z"
          fill="#161b25"
          stroke="#533037"
        />
        <path
          d="M86 310v12l184 92 184-92v-12L270 402Z"
          fill="#171922"
          stroke="#442a32"
        />
        <path
          d="M270 164 454 255 270 347 86 255Z"
          fill="url(#plane-orange)"
          stroke="#85603e"
        />
        <path
          d="M86 255v12l184 92 184-92v-12L270 347Z"
          fill="#262121"
          stroke="#765237"
        />
        <path
          d="M270 95 454 186 270 278 86 186Z"
          fill="url(#plane-blue)"
          stroke="#6394d1"
        />
        <path
          d="M86 186v15l184 92 184-92v-15L270 278Z"
          fill="#16273d"
          stroke="#436793"
        />
        <path d="m150 185 120-59 120 59-120 60Z" stroke="#375e8c" />
        <path d="m184 185 86-42 86 42-86 43Z" stroke="#294766" />
        <path
          d="m239 179-16 8 16 8m62-16 16 8-16 8m-23-25-17 32"
          stroke="#a9ccff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M131 209v86m278-86v86M270 294v91"
          stroke="#6e819c"
          strokeDasharray="3 5"
        />
        <circle cx="131" cy="210" r="3" fill="#72a9ec" />
        <circle cx="409" cy="295" r="3" fill="#f28b3c" />
        <circle cx="270" cy="385" r="3" fill="#e5565a" />
        <path d="M355 137h91l24-24" stroke="#507ba9" />
        <circle cx="355" cy="137" r="3" fill="#7caef1" />
        <path d="M391 285h65l19 19" stroke="#926b46" />
        <circle cx="391" cy="285" r="3" fill="#f0a067" />
        <path d="M186 357h-72l-21 21" stroke="#945661" />
        <circle cx="186" cy="357" r="3" fill="#e97982" />
        <text
          x="444"
          y="102"
          fill="#95bdef"
          fontSize="11"
          fontFamily="monospace"
          letterSpacing="2"
        >
          SOFTWARE
        </text>
        <text
          x="461"
          y="324"
          fill="#e8a36e"
          fontSize="11"
          fontFamily="monospace"
          letterSpacing="2"
        >
          DATA
        </text>
        <text
          x="39"
          y="396"
          fill="#e38b94"
          fontSize="11"
          fontFamily="monospace"
          letterSpacing="2"
        >
          AI + AUTOMATION
        </text>
      </svg>
      <div className="art-caption">
        <span>Interfaces. Data. Intelligence.</span>
        <span className="crosshair">+</span>
      </div>
    </div>
  );
}
