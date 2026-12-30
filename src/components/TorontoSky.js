import React from "react";

// Looking north across Lake Ontario, with the dome west of the CN Tower.
export default function TorontoSky({ night }) {
  return (
    <svg
      className="toronto"
      aria-hidden="true"
      viewBox="0 0 540 530"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <linearGradient id="horizon" x2="0" y2="1">
          <stop stopColor={night ? "#c5d7ff" : "#ffde96"} />
          <stop offset="1" stopColor={night ? "#b9a0ff" : "#ff6494"} />
        </linearGradient>
        <linearGradient id="sea" x2=".23" y2="1">
          <stop stopColor={night ? "#7259bc" : "#ef85ac"} />
          <stop offset=".42" stopColor={night ? "#393887" : "#8955d8"} />
          <stop offset="1" stopColor="#242049" />
        </linearGradient>
        <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.3" fill="#fff" opacity=".46" />
        </pattern>
        <pattern
          id="windows"
          width="21"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <path
            stroke="#ffd3a2"
            strokeWidth="2"
            d="M3 3h3m4 0h2m3 7h3M3 17h2m5 6h2"
          />
        </pattern>
        <path
          id="star"
          d="M0 -14Q1 -1 12 0Q1 1 0 14Q-1 1 -12 0Q-1 -1 0 -14"
          fill="#fff"
        />
        <path
          id="towers"
          d="M0 288h18v-49h25v47h10v-22h20v49h20v-40h16v-37h8v-4h11v4h6v65h24v-21h15v44h27v-53h19v37h13v-51h15v48h19v-30h22v-51h8v-6h12v6h6v71h9v-44h20v35h9v-79h4v-8h4v-5h9v5h4v8h4v95h7v-70h23v41h8v-65h7v-5h12v5h7v88h9v-57h21v41h10v-13h14v-18h17v54h10v-34h18v75H0Z"
        />
      </defs>
      <circle
        cx="400"
        cy={night ? 153 : 243}
        r={night ? 67 : 136}
        fill="url(#horizon)"
      />
      <circle
        cx="400"
        cy={night ? 153 : 243}
        r={night ? 67 : 136}
        fill="url(#dots)"
      />
      {night ? (
        <g fill="#fff" opacity=".76">
          {[
            [35, 115],
            [71, 162],
            [123, 96],
            [144, 186],
            [307, 135],
            [368, 52],
            [486, 98],
            [508, 159],
            [87, 204],
            [294, 86],
            [37, 65],
            [460, 40],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="1.65" />
          ))}
          <use href="#star" x="165" y="137" />
          <use href="#star" x="490" y="191" />
          <use href="#star" x="326" y="67" />
        </g>
      ) : (
        <g>
          <path
            fill="#fffc"
            d="M152 241l348 -35 -248 34zm56 21l294 -21 -137 18zM305 160l235 -43v8z"
          />
          <use href="#star" x="444" y="82" />
          <use href="#star" x="126" y="176" />
        </g>
      )}
      <path
        fill={night ? "#524791" : "#a277e6"}
        d="M0 263l68 10v-58h23v47h23v-12h27v-47h18v70h25v-35h26v50h51v-42h13v-47h19v47h26v-51h21v35h34v-49h23v77h28v-35h21v-26h15v48h36v-12h43v111H0Z"
      />
      <use href="#towers" fill={night ? "#262052" : "#503084"} />
      {night && <use href="#towers" fill="url(#windows)" opacity=".74" />}
      <g fill="#171334">
        <path d="M217 335Q234 272 235 151L224 144V138H220V132L235 126L236 105L234 101V97L237 94L238 63H242L243 94L246 97V101L244 105L245 126L260 132V138H256V144L245 151Q246 272 263 335Z" />
        <path d="M238 64L239 30V12H241V30L242 64Z" />
        <path
          stroke={night ? "#f880c2" : "#ab85da"}
          strokeWidth="3"
          d="M221 136h38m-33 7h28m-19 -44h10"
        />
        <path d="M240 155L235 323H240Z" fill={night ? "#ff589b" : "#9571c7"} />
        <circle cx="240" cy="11" r="2.4" fill="#ff5085" />
        <path
          d="M62 321v-12Q120 242 192 289L213 311V329Z"
          stroke="#d3b8ff"
          strokeWidth="3"
        />
        <path
          d="M89 308Q136 255 187 302M66 311H209"
          stroke="#9e87e1"
          strokeWidth="3"
        />
        <path d="M0 300h35v20h21v-29h22v37h34v-10h28v12h35v-6h37v-10h13v16h28v-25h31v12h34v-23h20v15h24v-10h22v21h30v-31h19v17h23v-11h31v15h21v-17h22v50H0Z" />
      </g>
      <path fill="url(#sea)" d="M0 342h540v188H0z" />
      <path
        fill={night ? "#c6caff" : "#ffd2c7"}
        d="M310 343h182l-122 5 82 4 -134 6 44 -5 -72 -2 100 -5zm-34 26l168 -8 -101 11zm48 12l128 -5 -67 7zm-104 24l144 -12 -36 9z"
      />
      <path
        stroke="#ffabca"
        opacity=".68"
        strokeWidth="2"
        d="M221 348h29m-24 6h26m-18 7h9m-20 8h25m-17 9h14m-18 12h13m-10 10h17m-14 15h8"
      />
      <g className="fleet">
        {night ? (
          <g transform="translate(268 404) scale(1.185 0.78)">
            <g className="cruise">
              <path d="M-105 0h159l-39 3h-83zm32 9h68l-38 3z" fill="#baa7ff" />
              <path d="M-33 6h40l-27 3zm6 9h19l-11 2z" fill="#ffcd85" />
              <g className="bob">
                <path
                  d="M-68-13h17l10-17h12l7-10h12l13 10 19 14 50-6L46 0H-57Z"
                  fill="#17122b"
                />
                <path d="M-38-26h33l14 9h-53Z" fill="#ffdb98" />
                <path
                  d="M-26-27l-2 12h4l2-12zm15 0 3 12h4l-3-12z"
                  fill="#17122b"
                />
                <path d="M-64-11h63l62-7-8 5-55 6h-59Z" fill="#9273d9" />
                <circle cx="-15" cy="-42" r="2.5" fill="#ffdb98" />
                <path
                  fill="#ffdb98"
                  d="M-49-5h6v2h-6zm13 0h6v2h-6zm13 0h6v2h-6zm13 0h6v2h-6zm14 0h6v2H4zm14-1h6v2h-6zm14-1h6v2h-6z"
                />
                <path fill="#ffe3a2" d="M-23-34l3-4h8l5 4z" />
                <g fill="#ffe3a2">
                  <circle cx="-61" cy="-14" r="1.9" />
                  <circle cx="60" cy="-22" r="1.9" />
                </g>
              </g>
              <path
                fill="#ffd699"
                opacity=".8"
                d="M-56 5h13l-9 2zm72 1h27L24 8zm-14 6h18L6 14zm-22 8h9l-7 2z"
              />
            </g>
          </g>
        ) : (
          <>
            <g transform="translate(143 379) scale(0.5175)">
              <g className="cruise">
                <path fill="#ffd2c7" d="M-88 1h146l-64 3h-46zm28 8h51l-32 2z" />
                <g className="bob" fill="#52328a">
                  <path d="M-58-15Q-9-4 59-17Q46 0 25 0H-30Q-46 0-58-15" />
                  <circle cx="-7" cy="-24" r="5" />
                  <circle cx="-12" cy="-28" r="3.5" />
                  <path d="M-22-8l9-12h7l9 6 11-3 1 3-14 4-8-3-3 6Z" />
                  <path d="M19-25L7-3 4-1 1 8 9 2 10-3 22-24Z" />
                  <path fill="#ff85a4" d="M-45-11Q0-5 46-13L31-9Q3-5-40-9Z" />
                </g>
              </g>
            </g>
            <g transform="translate(233 417) scale(0.75)">
              <g className="cruise">
                <path fill="#ffd2c7" d="M-88 1h146l-64 3h-46zm28 8h51l-32 2z" />
                <g className="bob" fill="#271a63">
                  <path d="M-58-15Q-9-4 59-17Q46 0 25 0H-30Q-46 0-58-15" />
                  <circle cx="-12" cy="-26" r="5.6" />
                  <path d="M-19-28h15l4 2h-19Z" fill="#ffae73" />
                  <path d="M-22-8l5-13h9l8 6 10-5 2 3-12 7-9-3 1 6Z" />
                  <path d="M17-27L-6-5l-5 2-7 9 11-5 3-5 23-21Z" />
                  <path fill="#ff85a4" d="M-45-11Q0-5 46-13L31-9Q3-5-40-9Z" />
                </g>
              </g>
            </g>
            <g transform="translate(337 384) scale(0.615)">
              <g className="cruise">
                <path fill="#ffd2c7" d="M-88 1h146l-64 3h-46zm28 8h51l-32 2z" />
                <g className="bob" fill="#392378">
                  <path d="M-58-15Q-9-4 59-17Q46 0 25 0H-30Q-46 0-58-15" />
                  <circle cx="-16" cy="-27" r="5" />
                  <path d="M-19-30Q-26-32-26-23L-30-18Q-20-17-19-26ZM-22-8l1-14h9l5 6 15-7 1 3-17 10-5-4 3 7Z" />
                  <path d="M12-28L-19-6 -25-5 -32 2 -21 0 -17-4 14-26Z" />
                  <path fill="#ff85a4" d="M-45-11Q0-5 46-13L31-9Q3-5-40-9Z" />
                </g>
              </g>
            </g>
          </>
        )}
      </g>
      <path d="M-15 364q167 149 349 85t254 -12v125H0z" fill="#271a63" />
      <path
        d="M-5 404q95 78 237 64T566 354"
        stroke={night ? "#995edb" : "#ff5c9a"}
        strokeWidth="5"
      />
      <path d="M-10 486Q243 528 553 380v170H0z" fill="#17122b" />
      <path d="M87 489l361 -42 -165 37z" fill="url(#dots)" />
    </svg>
  );
}
