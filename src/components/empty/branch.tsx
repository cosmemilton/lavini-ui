/** Folíolos em pares ao longo de uma nervura curva. */
function Leaf({ at }: { at: string }) {
  return (
    <g transform={at} fill="var(--lavini-lilac)">
      <path d="M0 0Q12-2 25-16" fill="none" />
      <path d="M7-2Q2-6 3-12Q10-9 7-2ZM12-4Q8-10 11-15Q16-11 12-4ZM17-8Q14-14 18-19Q21-14 17-8Z" />
      <path d="M7-2Q14-3 16 1Q10 4 7-2ZM13-5Q21-7 23-3Q17 0 13-5ZM19-10Q26-13 29-9Q24-6 19-10ZM23-14Q23-20 31-22Q30-16 23-14Z" />
    </g>
  );
}

function Flower({ at }: { at: string }) {
  return (
    <g transform={at}>
      {[0, 72, 144, 216, 288].map(angle => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M0 0C-4-2-9-10-4-13Q-2-14 0-12C6-16 9-8 0 0Z" fill="var(--lavini-lilac)" />
          <path d="M0-1Q-2-4-1-8Q2-6 0-1" fill="var(--lavini-lilac-deep)" stroke="none" />
        </g>
      ))}
      <circle r="2.5" fill="var(--lavini-ink-on-plum)" />
      <circle r=".9" fill="var(--lavini-highlight)" stroke="none" />
    </g>
  );
}

/** Ramo de jacarandá sobre a água. As pétalas conduzem o olhar até o título. */
export function Branch() {
  return (
    <svg className="lavini-empty-branch" viewBox="0 0 250 128" aria-hidden="true"
      fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25">
      <path d="M35 76C24 33 75 28 96 34C124 42 145 4 193 23C231 38 206 91 174 101C115 119 48 113 35 76Z"
        fill="var(--lavini-lilac)" opacity=".55" stroke="none" />
      <path d="M17 85Q37 79 60 63C105 29 114 54 154 32Q175 22 199 32Q174 25 155 35C115 57 103 33 63 66Q34 85 17 85Z"
        fill="var(--lavini-lilac-deep)" />
      <path d="M57 66Q64 40 52 30M61 55Q77 47 81 29M72 58Q97 61 108 76M88 61Q96 59 100 54M109 44Q129 38 136 17M146 38Q163 40 172 51M170 29Q179 28 185 17M187 30Q195 32 198 41" />
      <Leaf at="translate(61 55) scale(-.98 .98) rotate(2)" />
      <Leaf at="translate(75 40) rotate(-32) scale(.82)" />
      <Leaf at="translate(118 40) rotate(-24) scale(.88)" />
      <Leaf at="translate(89 62) scale(-.76 -.76) rotate(3)" />
      <Leaf at="translate(167 46) rotate(55) scale(.78)" />
      <Leaf at="translate(193 31) rotate(32) scale(.8)" />
      <g fill="var(--lavini-lilac-deep)">
        <path d="M53 32Q42 29 44 21Q53 21 53 32ZM136 18Q134 9 143 7Q145 15 136 18ZM183 20Q183 11 192 11Q191 20 183 20Z" />
        <path d="M199 41Q210 42 204 52Q195 49 199 41ZM108 75Q117 76 116 85Q107 83 108 75Z" />
      </g>
      <Flower at="translate(84 34) rotate(-12) scale(.96)" />
      <Flower at="translate(102 50) rotate(29) scale(1.14)" />
      <Flower at="translate(157 31) rotate(9) scale(.82)" />
      <g stroke="var(--lavini-orchid)">
        <path d="M142 55C141 67 128 65 131 59Q137 55 142 55ZM178 67C188 70 186 81 180 77Q176 74 178 67ZM115 103C124 108 116 112 108 108Q110 104 115 103Z"
          fill="var(--lavini-lilac-deep)" />
        <path d="M152 85C149 95 137 94 141 87Q143 84 152 85ZM72 88C83 89 80 98 74 95Q71 92 72 88Z"
          fill="var(--lavini-lilac)" />
        <path d="M101 108H85M124 108H140M91 116H132M58 108H70M148 108H157" opacity=".6" />
      </g>
    </svg>
  );
}
