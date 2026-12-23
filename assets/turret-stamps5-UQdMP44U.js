//# allFunctionsCalledOnLoad
var e=(e,t,n=!0)=>`<svg viewBox="0 0 72 72" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round">
  <path fill="var(--deck-paper,#fffcf0)" stroke="var(--deck-paper,#fffcf0)" stroke-width="6" d="${e}${n?`L64 49V58L37 68 8 59V49Z`:`Z`}"/>
  <g fill="#fff4da" stroke="#162848" stroke-width="1.9">
    ${n?`<path d="M8 49 34 40 64 49V58L37 68 8 59Z" fill="#344d74"/>
    <path d="M8 49 34 40 64 49 37 59Z" fill="#64789a"/>
    <path d="M37 59V67M10 49L16 51V59L10 57ZM56 52L62 50V57L56 59Z"/>
    <path d="M42 61L51 58" stroke="#5efde6" stroke-width="3" stroke-dasharray="2 3"/>`:``}
    ${t}
  </g>
</svg>`,t=`<path d="M15 42A21 8 0 0 1 57 42V47A21 9 0 0 1 15 47Z" fill="#ed9f2b"/>
  <ellipse cx="36" cy="42" rx="21" ry="9"/>
  <path d="M20 46Q29 54 51 47" fill="none" stroke="#d49448" stroke-width="2.8"/>`,n={artillerista:e(`M8 49 4 28 8 15 23 12 36 8 55 4 68 13 65 36 57 42`,`
    <path d="M11 52Q8 41 18 40L56 39Q66 41 61 52L52 53 37 60 25 54Z" fill="#ff851c"/>
    <ellipse cx="35" cy="44" rx="22" ry="10" fill="#222047"/>
    <ellipse cx="35" cy="40" rx="23" ry="10" fill="#ff5347"/>
    <path d="M32 48 37 43 42 48 37 54Z" fill="#ffca32"/>
    <path d="M39 41Q18 16 36 8Q34 14 41 14Q58 5 55 4Q72 7 64 28L52 40Z" fill="#651c45"/>
    <path d="M41 40Q31 17 49 15Q66 12 56 35Z" fill="#ffb000"/>
    <circle cx="49" cy="19" r="10" fill="#ff4934"/>
    <path d="M44 16 47 14" stroke="#fff8d7" stroke-width="3"/>
    <path d="M42 38Q33 32 28 18Q27 10 37 8Q31 20 42 38ZM39 40Q34 27 52 29Q64 25 60 9Q77 21 58 35Q51 41 39 40Z"/>
    <path d="M12 31Q25 19 10 15Q27 9 32 27Z" fill="#ffbc17"/>
    <rect x="6" y="22" width="30" height="22" rx="11" fill="#00bdb5"/>
    <rect x="9" y="27" width="24" height="14" rx="7" fill="#142644"/>
    <circle cx="16" cy="34" r="4.5" fill="#40fff5"/>
    <circle cx="26" cy="34" r="4.5" fill="#40fff5"/>
    <path d="M6 27Q12 17 20 22Q30 20 34 27L21 30Q15 26 6 27Z"/>`),teleporter:e(`M8 49 16 39 14 27 19 13 32 6 47 5 57 17 56 38`,`
    <ellipse cx="36" cy="47" rx="18" ry="7" fill="#48eacc"/>
    <g transform="rotate(17 36 29)">
      <ellipse cx="36" cy="29" rx="21" ry="24"/>
      <ellipse cx="36" cy="29" rx="16" ry="19" fill="#351766" stroke="#20b4b8" stroke-width="3"/>
      <path d="M34 31Q29 8 51 26M36 31Q50 47 51 26M35 30Q20 26 29 44" fill="none" stroke="#9653ef" stroke-width="4"/>
      <path d="M28 23Q39 19 37 30Q42 35 46 30" fill="none" stroke="#4abeef" stroke-width="2"/>
      <circle cx="36" cy="30" r="4" fill="#ecffff" stroke="#52e6ed"/>
      ${[[36,7],[16,30],[56,29],[36,52]].map(([e,t])=>`<rect x="${e-5}" y="${t-4}" width="10" height="8" rx="2" fill="#ffad25"/>`).join(``)}
    </g>`),radar:e(`M8 49 12 36 18 31 14 18 22 6 40 4 58 12 62 28 56 38`,`
    <path d="M24 49 30 34H42L48 49Z" fill="#334a6e"/>
    <path d="M27 44H45" stroke="#ffad25" stroke-width="3"/>
    <rect x="31" y="27" width="10" height="9" rx="2" fill="#fff0d6"/>
    <g transform="rotate(-24 36 20)">
      <path d="M12 20Q36 44 60 20Q36 30 12 20Z" fill="#d9cdbb"/>
      <path d="M12 20Q36 4 60 20Q36 30 12 20Z" fill="#fff4da"/>
      <path d="M20 19Q36 9 52 19" fill="none" stroke="#b08cf0" stroke-width="2.4"/>
      <path d="M36 23 36 9" stroke-width="2.4"/>
      <circle cx="36" cy="8" r="3.6" fill="#c4a1ff"/>
    </g>
    <path d="M52 8Q58 12 59 19M56 4Q64 10 65 20" fill="none" stroke="#a882f2" stroke-width="2.4"/>`),silo:e(`M8 49 12 36 10 24 18 12 34 6 50 8 60 18 62 34 56 46`,`
    <ellipse cx="36" cy="47" rx="22" ry="8" fill="#1f2c44"/>
    <path d="M14 46V34H58V46Q36 56 14 46Z" fill="#ff8a1e"/>
    <path d="M14 34Q36 24 58 34Q36 44 14 34Z" fill="#fff0d6"/>
    <ellipse cx="36" cy="34" rx="13" ry="5" fill="#16203a"/>
    <path d="M24 31Q22 14 40 12Q54 13 50 28Z" fill="#1fa58f"/>
    <path d="M28 27Q30 17 41 17" fill="none" stroke="#8ff3dc" stroke-width="2.4"/>
    <g transform="translate(52 12)">
      <circle r="6" fill="#fff4da"/><circle r="2.6" fill="#ffd36b"/>
      <path d="M-11-5H-4M4-5H11" stroke="#c9c2b4" stroke-width="2.4"/>
    </g>`),repair:e(`M8 49 13 35 9 21 17 11 31 7 45 10 59 13 63 26 55 31`,`
    <path d="M8 49 16 22 58 24 64 49 37 57Z" fill="#49536a"/>
    <path d="M15 47 23 26M54 48 50 27M33 52 38 28" stroke="#ffd073" stroke-width="3"/>
    <path d="M10 23 15 12 26 9 54 10 62 22 60 28 40 24 19 24 10 29Z" fill="#7d9637"/>
    <path d="M27 10 30 14H40L43 10 48 14 44 19 40 18H31L28 20 21 16Z"/>
    ${[[24,41],[44,43]].map(([e,t])=>`<g transform="translate(${e} ${t})">
      <path d="M-9 3Q-7-4 0 0Q7-4 9 3M-7 7Q0-2 7 7" fill="none" stroke="#d3e36b" stroke-width="3"/>
      <rect x="-6" y="-7" width="12" height="12" rx="3"/>
      <path d="M-3-1H3M0-4V2" stroke="#459444" stroke-width="2.5"/>
    </g>`).join(``)}`)};export{e as n,t as r,n as t};