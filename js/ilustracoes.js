/* =====================================================================
   ILUSTRAÇÕES PROVISÓRIAS
   Desenhos em SVG usados enquanto um produto não tem foto (campo
   "imagem: null" em produtos.js). Quando a foto chegar, basta preencher
   o campo "imagem" — a ilustração deixa de aparecer automaticamente.
   ===================================================================== */

(function () {
  const foam = 'url(#gFoam)';
  const defs = (id) => `
    <defs>
      <linearGradient id="gFoam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e9edf3"/>
      </linearGradient>
      <linearGradient id="gSide" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#eef1f6"/><stop offset="1" stop-color="#dde3ec"/>
      </linearGradient>
      <radialGradient id="gShadow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#0f1b33" stop-opacity=".18"/><stop offset="1" stop-color="#0f1b33" stop-opacity="0"/>
      </radialGradient>
    </defs>`;
  const stroke = 'stroke="#c9d1dd" stroke-width="1.4" stroke-linejoin="round"';

  const shapes = {
    hamburgueira: `
      <ellipse cx="120" cy="178" rx="88" ry="12" fill="url(#gShadow)"/>
      <path d="M40 112 L200 112 L190 168 Q190 172 186 172 L54 172 Q50 172 50 168 Z" fill="url(#gSide)" ${stroke}/>
      <path d="M58 124 H182 M60 138 H180 M62 152 H178" stroke="#d3dae4" stroke-width="1.2"/>
      <path d="M36 112 Q36 54 120 50 Q204 54 204 112 Z" fill="${foam}" ${stroke}/>
      <path d="M58 98 Q60 68 120 64 Q180 68 182 98" fill="none" stroke="#e1e6ee" stroke-width="2"/>
      <rect x="34" y="108" width="172" height="8" rx="4" fill="#f3f5f9" ${stroke}/>
      <rect x="108" y="112" width="24" height="12" rx="3" fill="#eef1f6" ${stroke}/>`,

    marmitex: `
      <ellipse cx="120" cy="176" rx="94" ry="12" fill="url(#gShadow)"/>
      <path d="M36 104 L204 104 L194 166 Q193 170 189 170 L51 170 Q47 170 46 166 Z" fill="url(#gSide)" ${stroke}/>
      <path d="M120 106 V168" stroke="#d3dae4" stroke-width="1.2"/>
      <path d="M30 92 Q30 78 44 76 L196 76 Q210 78 210 92 L210 100 Q210 106 204 106 L36 106 Q30 106 30 100 Z" fill="${foam}" ${stroke}/>
      <path d="M48 88 H192" stroke="#e1e6ee" stroke-width="2" stroke-linecap="round"/>
      <rect x="110" y="104" width="20" height="10" rx="3" fill="#eef1f6" ${stroke}/>`,

    cumbuca: `
      <ellipse cx="120" cy="174" rx="70" ry="10" fill="url(#gShadow)"/>
      <path d="M36 84 Q44 164 120 168 Q196 164 204 84 Z" fill="url(#gSide)" ${stroke}/>
      <path d="M52 112 Q120 126 188 112" fill="none" stroke="#dfe4ec" stroke-width="1.4"/>
      <ellipse cx="120" cy="84" rx="86" ry="20" fill="${foam}" ${stroke}/>
      <ellipse cx="120" cy="86" rx="72" ry="13" fill="#e6eaf1"/>`,

    copo: `
      <ellipse cx="120" cy="182" rx="46" ry="8" fill="url(#gShadow)"/>
      <path d="M78 40 L162 40 L148 176 Q147 180 143 180 L97 180 Q93 180 92 176 Z" fill="url(#gSide)" ${stroke}/>
      <path d="M90 58 L98 170" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".9"/>
      <ellipse cx="120" cy="40" rx="44" ry="9" fill="${foam}" ${stroke}/>
      <ellipse cx="120" cy="41" rx="38" ry="6" fill="#e3e8ef"/>`,

    tampa: `
      <ellipse cx="120" cy="150" rx="84" ry="14" fill="url(#gShadow)"/>
      <path d="M40 112 L40 124 Q40 140 120 142 Q200 140 200 124 L200 112 Z" fill="url(#gSide)" ${stroke}/>
      <ellipse cx="120" cy="112" rx="80" ry="22" fill="${foam}" ${stroke}/>
      <ellipse cx="120" cy="110" rx="62" ry="15" fill="none" stroke="#dfe4ec" stroke-width="1.6"/>
      <path d="M96 104 Q120 98 144 104" fill="none" stroke="#e8ecf2" stroke-width="3" stroke-linecap="round"/>`
  };

  /* Espaço reservado para produtos de açaí ainda sem foto */
  const acai = `
    <defs>
      <linearGradient id="gAcai" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f1f3f8"/>
      </linearGradient>
    </defs>
    <ellipse cx="120" cy="170" rx="62" ry="9" fill="#0f1b33" opacity=".06"/>
    <path d="M66 70 L174 70 L164 160 Q163 166 157 166 L83 166 Q77 166 76 160 Z" fill="url(#gAcai)" stroke="#d7dce6" stroke-width="1.5" stroke-dasharray="5 5"/>
    <rect x="60" y="56" width="120" height="18" rx="8" fill="#fff" stroke="#d7dce6" stroke-width="1.5" stroke-dasharray="5 5"/>
    <circle cx="120" cy="114" r="16" fill="#E11D2E" opacity=".08"/>
    <path d="M113 114 h14 M120 107 v14" stroke="#E11D2E" stroke-width="2" stroke-linecap="round" opacity=".55"/>`;

  window.ILUSTRACAO = function (tipo, escala) {
    const s = escala || 1;
    const body = tipo === 'acai' ? acai : (shapes[tipo] || shapes.copo);
    const tf = `translate(${120 - 120 * s} ${190 - 190 * s}) scale(${s})`;
    return `<svg viewBox="0 0 240 200" role="img" aria-label="Ilustração" xmlns="http://www.w3.org/2000/svg">${tipo === 'acai' ? '' : defs()}<g transform="${tf}">${body}</g></svg>`;
  };
})();
