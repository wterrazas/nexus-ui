export const atlantic = `<svg viewBox="0 0 800 400" aria-hidden="true" focusable="false" preserveAspectRatio="none">
  <path class="nexus-map-grid" d="M0 80h800M0 160h800M0 240h800M0 320h800M160 0v400M320 0v400M480 0v400M640 0v400"/>
  <path class="nexus-map-land" d="M0 0H259L270 53 277 80 263 101 282 109 289 133 278 147 283 162 266 171 250 202 187 220 171 240 166 270 143 289 145 320 158 346 134 363 113 330 99 315 85 313 70 345 36 366 0 342ZM352 0H464L477 37 458 75 430 87 414 117 382 97 365 76ZM583 0H800V259L766 253 744 264 709 251 683 253 668 231 634 224 625 258 591 272 575 247 577 216 594 201 596 171 613 153 626 115 650 91 662 54 639 42 620 63 607 91 591 74ZM551 139L580 123 584 148 576 172 567 191 546 173ZM566 289L609 275 645 280 669 269 702 283 737 274 800 288V400H576L556 372 549 335Z"/>
  <path class="nexus-map-roads" d="M0 96L247 118M0 183L220 166M0 268L167 238M80 0L112 322M159 0L179 221M617 213L800 157M602 181L800 99M648 93L710 250M696 0L764 255M752 0L782 244"/>
  <text x="327" y="226" class="nexus-map-label">ATLÂNTICO NORTE</text>
</svg>`;

const lisbon = `<svg viewBox="0 0 800 400" aria-hidden="true" focusable="false" preserveAspectRatio="none">
  <path class="nexus-map-land" d="M0 0H800V70L716 135 647 187 531 232 425 261 341 308 226 333 122 371 0 391Z"/>
  <path class="nexus-map-park" d="M40 48L182 28 248 114 128 166 57 132ZM376 50L448 39 494 100 417 128ZM496 194L566 139 629 147 583 195Z"/>
  <path class="nexus-map-roads" d="M0 167L185 226 306 191 438 185 532 151 686 112 800 35M0 277L160 276 265 241 373 236 504 199 622 152 768 80M0 341L161 313 285 283 413 251 537 225 631 181 754 118M74 0L77 125 130 201 149 303M212 0L246 95 259 180 281 285M323 0L343 138 367 237M464 0L482 97 501 190M597 0L623 79 657 169M723 0L735 94"/>
  <polyline class="nexus-map-route" points="146,292 208,273 312,252 412,228 504,204 562,164 675,108"/>
  <text x="572" y="326" class="nexus-map-label">RIO TEJO</text>
</svg>`;

const states = { active: 'Ativo', prospect: 'Prospecção', paused: 'Pausado' };
const clientLocations = [
  ['Farol Norte', 'Vancouver', 8, 20], ['Maré Studio', 'Seattle', 12, 29], ['Ponto Oeste', 'Portland', 8, 39],
  ['Costa Criativa', 'San Francisco', 9, 54], ['Estúdio Vale', 'Los Angeles', 12, 65], ['Pátio Azul', 'Calgary', 17, 19],
  ['Cedro Digital', 'Denver', 18, 50], ['Aurora Media', 'Minneapolis', 25, 28], ['Vértice', 'Chicago', 24, 40],
  ['Estúdio Horizonte', 'Toronto', 31, 30], ['Campo Aberto', 'Montreal', 33, 20], ['Linha Atlântica', 'Boston', 34, 40],
  ['Casa Norte', 'Nova York', 31, 47], ['Alameda', 'Dublin', 68, 33], ['Ponte Studio', 'Londres', 73, 39],
  ['Casa Tejo', 'Lisboa', 73, 63], ['Plano Madrid', 'Madrid', 77, 58], ['Canto Catalão', 'Barcelona', 82, 60],
  ['Casa Seine', 'Paris', 77, 49], ['Oficina Canal', 'Amsterdã', 79, 36], ['Estúdio Spree', 'Berlim', 85, 39],
  ['Pátio Norte', 'Copenhague', 86, 27], ['Linha Alpina', 'Zurique', 84, 51], ['Ponto Danúbio', 'Viena', 90, 49],
  ['Viale Criativo', 'Milão', 87, 59],
];
const stateKeys = Object.keys(states);
const clients = clientLocations.map(([name, city, x, y], index) => {
  const state = stateKeys[index % stateKeys.length];
  return { name, detail: city + ' · ' + states[state], x, y, state };
});
const offices = [
  { name: 'Nova York', detail: 'Escritório de atendimento', x: 31, y: 47 },
  { name: 'Londres', detail: 'Escritório de operações', x: 73, y: 39 },
  { name: 'Lisboa', detail: 'Escritório de produção', x: 73, y: 63 },
  { name: 'Berlim', detail: 'Escritório de design', x: 85, y: 39 },
];
const stops = [
  { name: 'Belém', detail: 'Dia 1 · Captação externa', x: 18.25, y: 73 },
  { name: 'Alcântara', detail: 'Dia 1 · Captação em estúdio', x: 39, y: 63 },
  { name: 'Cais do Sodré', detail: 'Dia 2 · Imagens à beira-rio', x: 63, y: 51 },
  { name: 'Alfama', detail: 'Dia 3 · Encerramento', x: 84.375, y: 27 },
];

export function placesMap(title, points, drawing, { filters = false, zoom = false, ordered = false, fullscreen = false } = {}) {
  const list = ordered ? 'ol' : 'ul';
  return `<div class="nexus-map" data-nexus-map>
    <div class="nexus-map-toolbar">
      ${filters ? `<label><span>Estado dos clientes</span><select class="form-select" data-map-filter>
        <option value="">Todos os estados</option>${Object.entries(states).map(([key, label]) => `<option value="${key}">${label}</option>`).join('')}
      </select></label>` : ''}
      ${zoom ? `<div role="group" aria-label="Zoom do mapa" class="nexus-map-zoom">
        <button type="button" class="btn btn-outline-secondary" data-map-zoom="out" aria-disabled="true">Reduzir</button>
        <button type="button" class="btn btn-outline-secondary" data-map-zoom="in">Ampliar</button>
        <button type="button" class="btn btn-outline-secondary" data-map-zoom="reset">Restaurar zoom</button>
        ${fullscreen ? '<button type="button" class="btn btn-outline-secondary" data-map-fullscreen>Tela cheia</button>' : ''}
      </div><output data-map-scale aria-live="polite">100%</output>` : ''}
    </div>
    ${filters ? `<ul class="nexus-map-legend" role="list">${Object.entries(states).map(([key, label]) =>
      `<li data-map-state="${key}"><span aria-hidden="true"></span>${label}</li>`).join('')}</ul>` : ''}
    <div class="nexus-map-layout">
      <div class="nexus-map-scroll" role="region" aria-label="${title}" tabindex="0">
        <div class="nexus-map-frame"><div class="nexus-map-plane">
          ${drawing}
          ${points.map(({ name, x, y, state }, index) => `<button type="button" class="nexus-map-pin" data-map-pin="${index}"
            data-map-state="${state ?? ''}" style="--pin-x:${x}%;--pin-y:${y}%" aria-label="${index + 1} · Selecionar no mapa: ${name}" aria-pressed="false"><span aria-hidden="true">${index + 1}</span></button>`).join('')}
        </div></div>
      </div>
      <div class="nexus-map-aside">
        <p class="mb-2 nexus-map-selection" role="status" data-map-selection>${points.length} locais · selecione um marcador ou um item da lista.</p>
        <${list} role="list" class="nexus-map-list" aria-label="${ordered ? 'Etapas do trajeto' : 'Locais do mapa'}">${points.map(({ name, detail }, index) =>
          `<li><button type="button" data-map-item="${index}" aria-pressed="false">
            <span class="nexus-map-index" aria-hidden="true">${index + 1}</span>
            <span><strong data-map-name>${name}</strong><small data-map-detail>${detail}</small></span>
          </button></li>`).join('')}</${list}>
      </div>
    </div>
  </div>`;
}

const example = (id, group, title, description, variants, markup) => ({
  id, reference: `AV-M156/${group}/${id}`, title, description, variants: variants.split(' '), markup, span: 'full',
});
export const mapFamily = {
  id: 'mapas-interativos', route: '/catalogo/visualizacao/mapas', title: 'Mapas interativos',
  description: 'Explore locais fictícios, filtre marcadores e acompanhe um trajeto ilustrativo.',
  layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'],
  examples: [
    example('marcadores', 'G1', 'Mapa e lista de clientes fictícios', 'Mapa esquemático do Atlântico Norte. Filtre os clientes por estado e selecione o mesmo local no mapa ou na lista.',
      'todos-os-estados ativo prospeccao pausado selecao-contextual-de-marcador',
      placesMap('Mapa de clientes', clients, atlantic, { filters: true })),
    example('unidades', 'G2', 'Mapa de unidades', 'Localize quatro escritórios fictícios. Use os controles de zoom para aproximar a unidade selecionada.',
      'localizacoes-de-escritorios-ficticios', placesMap('Mapa dos escritórios', offices, atlantic, { zoom: true })),
    example('trajeto', 'G3', 'Mapa com trajeto', 'Acompanhe quatro paradas de uma produção fictícia em Lisboa ao longo de três dias.',
      'rota-ilustrativa', placesMap('Trajeto ilustrativo em Lisboa', stops, lisbon, { ordered: true })),
  ],
};
