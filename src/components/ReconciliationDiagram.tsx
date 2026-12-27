function Document({ invoice = false }: { invoice?: boolean }) {
  return (
    <g transform={invoice ? "translate(324 57)" : "translate(54 57)"}>
      <path
        d="M8 0H99L132 33V173Q132 181 124 181H8Q0 181 0 173V8Q0 0 8 0Z"
        fill="url(#paper)"
        stroke="#72c6dc"
        strokeWidth="1.6"
      />
      <path d="M99 0V26Q99 33 106 33H132" stroke="#72c6dc" fill="#10374d" />
      <g stroke="var(--mint)" strokeWidth="2.2">
        {invoice ? (
          <path d="M51 30C51 19 30 18 30 29C30 39 51 34 51 45C51 57 29 55 29 44M40 16V59" />
        ) : (
          <path d="M19 27 40 16 61 27V50L40 61 19 50ZM19 27 40 38 61 27M40 38V61M30 21 51 32V42" />
        )}
      </g>
      <g stroke="#6297b4" strokeWidth="3">
        <path d="M20 80H111M20 96H82M20 112H101" />
        {invoice ? (
          <path d="M20 134H111M20 148H38M86 148H111" />
        ) : (
          <path d="M20 144H111" strokeWidth="18" strokeLinecap="butt" strokeDasharray="2 4 4 3 1 4 3 2" />
        )}
      </g>
    </g>
  );
}

export function ReconciliationDiagram() {
  return (
    <svg
      className="diagram"
      viewBox="0 0 510 295"
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id="paper" x2="0.4" y2="1">
          <stop stopColor="#123649" />
          <stop offset="1" stopColor="#061b33" />
        </linearGradient>
      </defs>
      <g stroke="#256078">
        <path d="M120 57V36H390V57M120 238V259H390V238" strokeDasharray="3 6" />
        <path d="M26 49H42M34 41V57M468 246H484M476 238V254" />
        <circle cx="255" cy="147" r="51" strokeDasharray="2 6" />
      </g>
      <Document />
      <Document invoice />
      <g stroke="var(--cyan)" strokeWidth="2">
        <path d="M186 147H324" />
        <circle cx="186" cy="147" r="4" fill="var(--midnight)" />
        <circle cx="324" cy="147" r="4" fill="var(--midnight)" />
        <circle className="match" cx="255" cy="147" r="33" fill="#053334" />
        <path d="m242 147 9 9 17-19" stroke="var(--mint)" strokeWidth="4" />
      </g>
    </svg>
  );
}
