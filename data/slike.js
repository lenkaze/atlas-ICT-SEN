/* Concept illustrations (SVG). The key is the concept id.
   Each figure has a description (text alternative), a caption (explanation under the figure) and SVG content.
   Colours are given with classes (see atlas.css, section on figures), so they also work in the dark and high-contrast themes. */
(function () {
  const S = {};
  const D = '<defs><marker id="pusc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="pusc-glava" d="M0 0L10 5L0 10z"/></marker></defs>';
  const b = (x, y, w, h, c = 'ploskev', r = 10) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const t = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}"${c ? ` class="${c}"` : ''}>${s}</text>`;
  const p = (d, c = 'puscica') => `<path class="${c}" d="${d}"/>`;
  const krog = (x, y, r, c = 'ploskev') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;

  /* ---------- P01 ---------- */
  const ipo = {
    vb: '0 0 480 250',
    opis: 'The input–processing–output model: pressing a switch is the input, during processing the program selects a symbol, and a voice speaks the word as the output. Below processing is storage, from which the program also reads data.',
    napis: 'The path from an action to a response. Storage keeps data for later; the temporary state of the program during processing is not the same as a saved file.',
    svg: D + b(16, 50, 128, 78) + t(80, 80, 'Input', 't-v') + t(80, 104, 'switch press', 't-m') +
      b(176, 50, 128, 78, 'ploskev') + t(240, 80, 'Processing', 't-v') + t(240, 104, 'program selects', 't-m') + t(240, 119, 'the symbol “water”', 't-m') +
      b(336, 50, 128, 78) + t(400, 80, 'Output', 't-v') + t(400, 104, 'a voice speaks', 't-m') + t(400, 119, 'the word', 't-m') +
      p('M146 89H172') + p('M306 89H332') +
      b(176, 172, 128, 58, 'siva') + t(240, 198, 'Storage', 't-b') + t(240, 218, 'entry in the log', 't-m') +
      p('M226 132V168') + p('M254 168V132') + t(240, 30, 'one action, four steps', 't-m')
  };
  S.vhod = S.obdelava = S.izhod = S.shranjevanje = ipo;

  S['funkcija-dostop-dosezek'] = {
    vb: '0 0 480 240',
    opis: 'Three layers of judgement in text-to-speech. Function: the program converts text into speech. Access: the pupil finds the button, pauses and repeats the reading. Learning achievement: the pupil shows what the instruction required.',
    napis: 'Each layer needs its own evidence. A working function does not yet prove access, and access does not yet prove a learning achievement.',
    svg: b(16, 16, 448, 62, 'ploskev') + `<rect class="b2" x="16" y="16" width="10" height="62" rx="4"/>` + t(40, 42, 'Function', 't-b', 'start') + t(40, 64, 'The program converts written text into speech.', '', 'start') +
      b(16, 89, 448, 62, 'ploskev') + `<rect class="b3" x="16" y="89" width="10" height="62" rx="4"/>` + t(40, 115, 'Access', 't-b', 'start') + t(40, 137, 'The pupil finds the button, pauses and repeats the reading.', '', 'start') +
      b(16, 162, 448, 62, 'ploskev') + `<rect class="poud" x="16" y="162" width="10" height="62" rx="4"/>` + t(40, 188, 'Learning achievement', 't-b', 'start') + t(40, 210, 'The pupil shows what the instruction required.', '', 'start')
  };

  /* ---------- P02 ---------- */
  S['podatek-informacija'] = {
    vb: '0 0 480 200',
    opis: 'The data item “B” from the log becomes information only when we know the question and the meaning of option B: the pupil chose the symbol for muted sound.',
    napis: 'The same record without context does not tell us what the pupil understands.',
    svg: D + b(16, 60, 120, 80) + t(76, 92, 'Data', 't-m') + t(76, 122, 'B', 't-v') +
      b(176, 50, 128, 100, 'siva') + t(240, 80, '+ context', 't-b') + t(240, 104, 'question,', 't-m') + t(240, 120, 'meaning of option,', 't-m') + t(240, 136, 'logging rules', 't-m') +
      b(344, 60, 120, 80) + t(404, 92, 'Information', 't-m') + t(404, 114, 'chosen symbol', 't-b') + t(404, 130, '“muted”', 't-b') +
      p('M138 100H172') + p('M306 100H340')
  };

  S['bit-bajt'] = {
    vb: '0 0 480 200',
    opis: 'A byte of eight bits 0 1 0 0 0 0 0 1 with the weights 128, 64, 32, 16, 8, 4, 2 and 1. The bits with weights 64 and 1 are on, which gives 65; in ASCII encoding this is the letter A.',
    napis: 'Eight bits make one byte. We get the value by adding up the weights of the bits that are on.',
    svg: [128, 64, 32, 16, 8, 4, 2, 1].map((u, i) => { const x = 24 + i * 56, v = (i === 1 || i === 7) ? 1 : 0; return t(x + 24, 40, u, 't-m') + `<rect class="${v ? 'b0' : 'ploskev'}" x="${x}" y="50" width="48" height="48" rx="8"/>` + t(x + 24, 81, v, v ? 't-bel' : 't-v'); }).join('') +
      t(240, 140, '64 + 1 = 65', 't-v') + t(240, 170, 'in ASCII encoding: the letter A', 't-m')
  };

  S['rastrsko-vektorsko'] = {
    vb: '0 0 480 230',
    opis: 'On the left is an enlarged raster arc made of square pixels with a stepped edge. On the right is the same arc as a vector curve with two anchor points, which stays smooth at any zoom.',
    napis: 'When a raster image is enlarged we see the pixels; a vector shape is redrawn.',
    svg: (() => { let s = ''; const cel = [[0,7],[1,6],[1,5],[2,4],[3,3],[4,2],[5,1],[6,1],[7,0]]; for (let x = 0; x < 9; x++) for (let y = 0; y < 9; y++) s += `<rect class="tanka" x="${30 + x * 20}" y="${30 + y * 20}" width="20" height="20"/>`; cel.forEach(([x, y]) => { s += `<rect class="b2" x="${30 + x * 20}" y="${30 + (y + 1) * 20}" width="20" height="20"/>`; }); return s; })() +
      t(120, 222, 'raster: pixels', 't-m') +
      `<path class="o1" d="M290 200Q300 60 440 50" stroke-width="5"/>` + krog(290, 200, 6, 'poud') + krog(440, 50, 6, 'poud') + `<path class="crtkana" d="M290 200L300 60L440 50"/>` + krog(300, 60, 4, 'siva') +
      t(370, 222, 'vector: points and a curve', 't-m')
  };

  S['namera-dogodek-odziv'] = {
    vb: '0 0 480 200',
    opis: 'Three separate things: the intention (the pupil wants to select the symbol water), the detected event (press at 0 ms and release at 180 ms) and the program response (the program accepts, ignores or repeats the press).',
    napis: 'An event is not yet an intention; the response depends on the program’s rules.',
    svg: D + b(10, 50, 140, 100) + t(80, 80, 'Intention', 't-v') + t(80, 104, 'select the symbol', 't-m') + t(80, 120, '“water”', 't-m') +
      b(170, 50, 140, 100) + t(240, 80, 'Detected event', 't-b') + t(240, 104, 'press 0 ms', 't-m') + t(240, 120, 'release 180 ms', 't-m') +
      b(330, 50, 140, 100) + t(400, 80, 'Response', 't-v') + t(400, 104, 'accepts, ignores', 't-m') + t(400, 120, 'or repeats', 't-m') +
      p('M152 100H166') + p('M312 100H326')
  };

  S['detektiv-poti'] = {
    vb: '0 0 480 210',
    opis: 'The path of data in dictation: speech, the microphone as input, speech recognition as processing, a network if needed, and text on the screen as output. Speech recognition is circled as the station we check first.',
    napis: 'We draw the path of the data, mark one station and check it with a controlled test in which we change only one thing.',
    svg: D + [['speech', ''], ['microphone', 'input'], ['speech', 'recognition'], ['network', 'if needed'], ['text', 'output']].map(([a, c], i) => { const x = 6 + i * 94; return b(x, 70, 86, 60) + `<text x="${x + 43}" y="98" text-anchor="middle"${i === 2 ? ' class="t-b"' : ''} style="font-size:13px">${a}</text>` + t(x + 43, 118, c, 't-m') + (i < 4 ? p(`M${x + 88} 100H${x + 92}`) : ''); }).join('') +
      `<ellipse class="poud-c" cx="237" cy="100" rx="58" ry="46"/>` + t(240, 172, 'first hypothesis: we check this station', 't-r') + t(240, 40, 'observation: the screen shows words she did not say', 't-m')
  };

  S['zmogljivost-zakasnitev'] = {
    vb: '0 0 480 210',
    opis: 'Two pipes as a metaphor. A wider pipe carries more data per second, which is greater bandwidth. A longer pipe means that the first data item needs more time to reach its destination, which is greater latency.',
    napis: 'Bandwidth tells us how much data per second we transfer; latency, how long an individual data item takes. These are different properties.',
    svg: b(20, 34, 150, 66, 'siva', 8) + [0, 1, 2].map(r => [0, 1, 2, 3].map(k => krog(48 + k * 30, 50 + r * 17, 5, 'b2')).join('')).join('') + t(95, 126, 'wide: a lot at once', 't-b') + t(95, 146, 'bandwidth (Mbit/s)', 't-m') +
      b(200, 56, 260, 22, 'siva', 6) + krog(216, 67, 5, 'b7') + `<path class="crtkana" d="M228 67H448"/>` + t(330, 126, 'long: the trip takes longer', 't-b') + t(330, 146, 'latency (ms)', 't-m') +
      t(240, 190, 'metaphor: how much at once and how fast to the destination', 't-m')
  };

  /* ---------- P03 ---------- */
  S.tpack = {
    vb: '0 0 480 300',
    opis: 'The TPACK model: three overlapping circles of technological (TK), pedagogical (PK) and content knowledge (CK). The intersections are TPK, TCK and PCK, with TPACK in the centre. A dashed circle of context surrounds everything.',
    napis: 'The shared intersection is a well-considered connection of all three in a particular task, placed in a context.',
    svg: `<ellipse class="crtkana" cx="240" cy="160" rx="225" ry="135"/>` + t(240, 290, 'context', 't-m') +
      `<circle class="o1" cx="240" cy="110" r="78" fill-opacity="0"/><circle class="o3" cx="190" cy="190" r="78"/><circle class="o7" cx="290" cy="190" r="78"/>` +
      t(240, 72, 'TK', 't-v') + t(150, 222, 'PK', 't-v') + t(330, 222, 'CK', 't-v') +
      t(200, 152, 'TPK', 't-m') + t(280, 152, 'TCK', 't-m') + t(240, 224, 'PCK', 't-m') + `<text x="240" y="172" text-anchor="middle" class="t-b" font-size="12">TPACK</text>`
  };

  S['nacrtovalna-karta'] = {
    vb: '0 0 480 260',
    opis: 'The planning map: in the middle is the axis learning objective, pupil’s action and evidence. Above it are technology with its role, and support and access; below it, the link with the DigComp and TPACK frameworks, and the context.',
    napis: 'Seven components of a plan. The axis objective, action, evidence must stay aligned; the other components support it.',
    svg: D + b(12, 104, 130, 56, 'b0') + t(77, 137, 'Objective', 't-bel') + b(175, 104, 130, 56, 'b0') + t(240, 129, 'Pupil’s', 't-bel') + t(240, 147, 'action', 't-bel') + b(338, 104, 130, 56, 'b0') + t(403, 137, 'Evidence', 't-bel') +
      p('M144 132H171') + p('M307 132H334') +
      b(60, 20, 160, 50) + t(140, 50, 'Technology and role', 't-m') + b(260, 20, 160, 50) + t(340, 50, 'Support and access', 't-m') +
      b(60, 194, 160, 50) + t(140, 224, 'DigComp and TPACK', 't-m') + b(260, 194, 160, 50) + t(340, 224, 'Context', 't-m') +
      `<path class="tanka" d="M140 72V102M340 72V102M140 192V162M340 192V162"/>`
  };

  S.digcomp = {
    vb: '0 0 480 250',
    opis: 'The five areas of DigComp 3.0: information search, evaluation and management; communication and collaboration; content creation; safety, wellbeing and responsible use; problem identification and solving.',
    napis: 'The areas describe what a user does with digital technology. The same tool can support different areas.',
    svg: [['1', 'information search,', 'evaluation and', 'management', 'b1'], ['2', 'communication', 'and collaboration', '', 'b2'], ['3', 'content', 'creation', '', 'b3'], ['4', 'safety, wellbeing', 'and responsible', 'use', 'b4'], ['5', 'problem', 'identification', 'and solving', 'b7']].map(([n, a, c, d, k], i) => { const x = i < 3 ? 16 + i * 152 : 92 + (i - 3) * 152, y = i < 3 ? 14 : 128; return b(x, y, 140, 104) + `<circle class="${k}" cx="${x + 24}" cy="${y + 24}" r="14"/>` + t(x + 24, y + 29, n, k === 'b3' ? 't-crn' : 't-bel') + t(x + 70, y + 58, a, 't-m') + t(x + 70, y + 76, c, 't-m') + t(x + 70, y + 94, d, 't-m'); }).join('')
  };

  S['umikanje-pomoci'] = {
    vb: '0 0 480 240',
    opis: 'Columns of content support decrease step by step: modelling, hint, brief prompt, independent. Below, the same band stays throughout: access with the switch.',
    napis: 'Content support is adjusted to observations and can increase again; the access device stays.',
    svg: [['modelling', 120], ['hint', 86], ['prompt', 52], ['independent', 14]].map(([a, h], i) => { const x = 40 + i * 104; return `<rect class="b2" x="${x}" y="${170 - h}" width="76" height="${h}" rx="6"/>` + t(x + 38, 228, a, 't-m'); }).join('') +
      `<rect class="b3" x="30" y="174" width="420" height="30" rx="6"/>` + t(240, 194, 'access with the switch stays', 't-b') + t(240, 30, 'content support', 't-m')
  };

  /* ---------- P04 ---------- */
  S['stiri-poti'] = {
    vb: '0 0 480 270',
    opis: 'A decision tree: first we describe what we will do with the work (display, copy, adaptation, publication). Then we choose one of four routes: the work is not protected, permission from the holder, a statutory exception under conditions, or a licence under conditions.',
    napis: 'We look for a basis for what we actually need. Exceptions and licences apply only under their own conditions.',
    svg: D + b(70, 14, 340, 60, 'b0') + t(240, 40, 'What will I do with the work?', 't-bel') + t(240, 60, 'display · copy · adaptation · publication', 't-bel') +
      [['work not', 'protected'], ['permission', 'from holder'], ['statutory', 'exception'], ['licence', 'e.g. CC']].map(([a, c], i) => { const x = 12 + i * 118; return p(`M240 76L${x + 52} 138`) + b(x, 142, 104, 70) + t(x + 52, 172, a, 't-b') + t(x + 52, 192, c, 't-m'); }).join('') +
      `<path class="tanka" d="M250 218V226H466V218"/>` + t(358, 246, 'both only under conditions', 't-r')
  };

  S['licence-cc'] = {
    vb: '0 0 480 270',
    opis: 'A table of the six Creative Commons licences. All require attribution. Commercial use is allowed with CC BY, CC BY-SA and CC BY-ND. Sharing adaptations is allowed with all except the ND licences; with SA under the same licence.',
    napis: 'All licences require BY. NC prohibits commercial use, ND sharing adaptations, SA requires the same licence for an adaptation.',
    svg: t(100, 30, 'licence', 't-m') + t(258, 30, 'commercial use', 't-m') + t(390, 30, 'sharing adaptations', 't-m') +
      [['CC BY', '✓', '✓'], ['CC BY-SA', '✓', '✓ same licence'], ['CC BY-NC', '×', '✓'], ['CC BY-NC-SA', '×', '✓ same licence'], ['CC BY-ND', '✓', '×'], ['CC BY-NC-ND', '×', '×']].map(([l, k, d], i) => { const y = 44 + i * 36; return b(20, y, 440, 30, i % 2 ? 'ploskev' : 'siva', 6) + t(100, y + 20, l, 't-b') + t(258, y + 20, k, k === '×' ? 't-r' : 't-b') + t(390, y + 20, d, d === '×' ? 't-r' : 't-b'); }).join('')
  };

  S.tasl = {
    vb: '0 0 480 250',
    opis: 'A sample TASL attribution for a fictional image: title, author, source with a link to the original, licence with a link, and a description of changes.',
    napis: 'A fictional example. The attribution is traceable, but it does not replace a legal basis for use.',
    svg: [['T', 'title', '“The Water Cycle”'], ['A', 'author', 'M. Novak'], ['S', 'source', 'link to the original'], ['L', 'licence', 'CC BY 4.0 with a link'], ['+', 'changes', 'cropped, labels added']].map(([k, a, c], i) => { const y = 16 + i * 46; return `<rect class="${i < 4 ? 'b0' : 'b2'}" x="20" y="${y}" width="38" height="38" rx="8"/>` + t(39, y + 25, k, 't-bel') + t(74, y + 24, a, 't-m', 'start') + t(170, y + 24, c, 't-b', 'start'); }).join('')
  };

  S['trajanje-varstva'] = {
    vb: '0 0 480 190',
    opis: 'A timeline: the author’s life, then copyright continues for 70 years after death, after which the work is in the public domain.',
    napis: 'The general term under ZASP. For a specific work we check special rules, new contributions in the edition and the terms of the collection we take the file from.',
    svg: `<rect class="b2" x="20" y="70" width="170" height="40" rx="6"/>` + t(105, 95, 'author’s life', 't-bel') +
      `<rect class="b3" x="190" y="70" width="190" height="40" rx="6"/>` + t(285, 95, '70 years after death', 't-b') +
      `<rect class="siva" x="380" y="70" width="80" height="40" rx="6"/>` + t(420, 87, 'public', 't-m') + t(420, 103, 'domain', 't-m') +
      `<path class="crta" d="M190 56V124"/>` + t(190, 46, 'death', 't-m') + t(285, 150, 'copyright still applies', 't-m')
  };

  /* ---------- P05 ---------- */
  S.ctml = S['izbiranje-organizacija-integracija'] = {
    vb: '0 0 480 270',
    opis: 'The cognitive theory of multimedia learning. Words and pictures enter sensory memory through the ears and eyes. In working memory we select and organise them into a verbal and a pictorial model, which we integrate with prior knowledge from long-term memory. Written words enter through the eyes.',
    napis: 'Two connected channels, the limited capacity of working memory and active processing. Print is not a third channel: we read with our eyes.',
    svg: D + t(52, 24, 'presentation', 't-m') + t(178, 24, 'sensory memory', 't-m') + t(318, 24, 'working memory', 't-m') + t(440, 24, 'long-term', 't-m') +
      b(12, 52, 80, 44) + t(52, 79, 'speech', 't-b') + b(12, 168, 80, 44) + t(52, 195, 'picture', 't-b') + b(12, 112, 80, 40, 'siva') + t(52, 137, 'print', 't-m') +
      b(138, 52, 80, 44) + t(178, 79, 'ears') + b(138, 168, 80, 44) + t(178, 195, 'eyes') +
      b(256, 40, 128, 190, 'siva', 14) + b(270, 56, 100, 40) + t(320, 81, 'verbal', 't-m') + b(270, 172, 100, 40) + t(320, 197, 'pictorial', 't-m') + t(320, 140, 'integration', 't-b') +
      b(400, 96, 76, 80) + t(438, 132, 'prior', 't-m') + t(438, 148, 'knowledge', 't-m') +
      p('M94 74H134') + p('M94 190H134') + `<path class="crtkana" d="M94 132L134 180"/>` + p('M220 74H266') + p('M220 190H266') + p('M320 98V124') + p('M320 170V150') + `<path class="puscica" d="M398 136H382" />` + t(244, 45, 'selecting', 't-m') + t(320, 252, 'organising and integrating', 't-m')
  };

  S['prostorska-bliznja'] = {
    vb: '0 0 480 250',
    opis: 'On the left is a plant with the numbers 1, 2 and 3 and a separate legend below. On the right is the same plant with the names leaf, stem and roots written next to the corresponding part.',
    napis: 'The content is the same, there is less searching. Proximity must not cover controls.',
    svg: (() => { const rast = x => `<path class="o3" d="M${x} 180V80"/><path class="b4" d="M${x} 110q-36 -20 -40 -50q34 6 40 50z"/><path class="b4" d="M${x} 96q30 -24 44 -48q-34 4 -44 48z"/><path class="crta" d="M${x} 180l-20 30M${x} 180l18 32M${x} 180v34"/>`; return rast(110) + t(64, 64, '1', 't-r') + t(130, 150, '2', 't-r') + t(150, 214, '3', 't-r') + b(30, 226, 170, 18, 'siva', 4) + t(115, 240, '1 leaf · 2 stem · 3 roots', 't-m') +
      rast(350) + t(282, 62, 'leaf', 't-b') + t(380, 150, 'stem', 't-b', 'start') + t(390, 214, 'roots', 't-b', 'start') + `<path class="tanka" d="M240 10V245"/>`; })()
  };

  S.redundanca = {
    vb: '0 0 480 230',
    opis: 'Left: a complex diagram, speech and a long identical text at the same time, so the pupil has to coordinate reading, listening and looking. Right: a diagram with short key labels and speech; the captions are kept.',
    napis: 'The problem is not every repeated word, but the relationship between the demands of the presentation, the pace and the pupil’s needs. We keep captions for access.',
    svg: b(16, 20, 210, 150) + krog(70, 70, 26, 'b3') + `<path class="crta" d="M96 70H160"/>` + krog(180, 70, 18, 'b2') +
      [0, 1, 2, 3, 4].map(i => `<rect class="siva" x="30" y="${110 + i * 11}" width="${180 - (i === 4 ? 70 : 0)}" height="6" rx="3"/>`).join('') + t(121, 200, 'diagram + speech + long identical text', 't-m') +
      b(254, 20, 210, 150) + krog(308, 70, 26, 'b3') + `<path class="crta" d="M334 70H398"/>` + krog(418, 70, 18, 'b2') + t(308, 118, 'evaporation', 't-m') + t(418, 104, 'cloud', 't-m') + `<rect class="b0" x="280" y="140" width="160" height="20" rx="4"/>` + t(360, 155, 'caption', 't-bel') + t(359, 200, 'diagram + speech + key labels', 't-m')
  };

  S['odvecna-bistvena-generativna'] = S['kognitivna-obremenitev'] = {
    vb: '0 0 480 250',
    opis: 'Two containers with the same working memory capacity. On the left, extraneous processing takes up a large part and little room is left for generative processing. On the right, extraneous processing is reduced, essential processing is the same and more room is left for generative processing.',
    napis: 'We reduce extraneous, manage essential and foster generative processing. Capacity is limited.',
    svg: [[30, 90, 70, 20, 'too much searching'], [190, 20, 70, 90, 'more sense-making']].map(([x, o, bi, g, n]) => `<rect class="crta" x="${x}" y="30" width="130" height="180" rx="8"/><rect class="siva" x="${x + 4}" y="${206 - o}" width="122" height="${o}" rx="4"/><rect class="b2" x="${x + 4}" y="${206 - o - bi}" width="122" height="${bi}" rx="4"/><rect class="b4" x="${x + 4}" y="${206 - o - bi - g}" width="122" height="${g}" rx="4"/>` + t(x + 65, 236, n, 't-m')).join('') +
      `<rect class="b4" x="352" y="66" width="16" height="16" rx="3"/>` + t(376, 79, 'generative', 't-m', 'start') + `<rect class="b2" x="352" y="100" width="16" height="16" rx="3"/>` + t(376, 113, 'essential', 't-m', 'start') + `<rect class="siva" x="352" y="134" width="16" height="16" rx="3"/>` + t(376, 147, 'extraneous', 't-m', 'start') + `<path class="tanka" d="M170 20V230"/>`
  };

  S.segmentiranje = {
    vb: '0 0 480 200',
    opis: 'Above, the explanation is one continuous strip without a pause. Below, the same explanation is divided into three parts with a Next button between them, which the pupil triggers.',
    napis: 'The pupil sets the pace between meaningful parts. The Next, Back and Repeat buttons must be reachable with the pupil’s way of operating.',
    svg: D + `<rect class="b2" x="20" y="40" width="440" height="34" rx="6"/>` + t(240, 62, 'continuous explanation', 't-bel') +
      [0, 1, 2].map(i => { const x = 20 + i * 156; return `<rect class="b2" x="${x}" y="120" width="112" height="34" rx="6"/>` + t(x + 56, 142, `Part ${i + 1}`, 't-bel') + (i < 2 ? `<rect class="ploskev" x="${x + 116}" y="124" width="36" height="26" rx="13"/>` + t(x + 134, 142, '▶', 't-b') : ''); }).join('') + t(240, 186, 'pause and Next button between parts', 't-m')
  };

  /* ---------- P06 ---------- */
  S['nacela-wcag'] = {
    vb: '0 0 480 230',
    opis: 'Four pillars of accessibility: perceivable (does the pupil perceive the instruction), operable (can they operate the elements), understandable (do they understand the instructions) and robust (does it work with their assistive technology).',
    napis: 'The WCAG principles as questions for the whole learning path.',
    svg: [['Perceivable', 'perceives?', 'b1'], ['Operable', 'operates?', 'b2'], ['Understandable', 'understands?', 'b4'], ['Robust', 'works with AT?', 'b7']].map(([a, c, k], i) => { const x = 16 + i * 116; return `<rect class="${k}" x="${x}" y="40" width="100" height="130" rx="10"/>` + `<text x="${x + 50}" y="100" text-anchor="middle" class="t-bel" style="font-size:12px">${a}</text>` + t(x + 50, 200, c, 't-m'); }).join('') + `<rect class="b0" x="16" y="18" width="448" height="16" rx="4"/>` + `<rect class="b0" x="16" y="176" width="448" height="8" rx="3"/>`
  };

  S['ravni-skladnosti'] = {
    vb: '0 0 480 230',
    opis: 'Nested rectangles: level A is the smallest, AA contains it, and AAA contains both. Conformance at level AA means that all level A and AA criteria are met.',
    napis: 'The levels describe criteria, not degrees of a pupil’s disability.',
    svg: `<rect class="siva" x="40" y="20" width="400" height="190" rx="14"/>` + t(410, 48, 'AAA', 't-b') + `<rect class="ploskev" x="80" y="58" width="290" height="140" rx="12"/>` + t(340, 86, 'AA', 't-b') + `<rect class="b0" x="120" y="96" width="160" height="90" rx="10"/>` + t(200, 147, 'A', 't-bel')
  };

  S['kontrast-besedila'] = {
    vb: '0 0 480 190',
    opis: 'A contrast ratio scale from 1 to 21 with thresholds of 3 for large text, 4.5 for normal text at level AA and 7 for level AAA. Three greys from the lecture on a white background are marked: 999999 at 2.85, 767676 at 4.54 and 58595B at 7.0.',
    napis: 'When comparing with a threshold we do not round: 4.49 does not meet the 4.5:1 criterion.',
    svg: (() => { const X = v => 30 + (v - 1) / 7 * 400; let s = `<rect class="siva" x="30" y="96" width="410" height="14" rx="7"/>` + `<path class="crtkana" d="M440 103H468"/>` + t(468, 136, '… 21', 't-m', 'end') + t(30, 136, '1:1', 't-m', 'start');
      [[3, 'large, AA'], [4.5, 'AA'], [7, 'AAA']].forEach(([v, n]) => { s += `<path class="crta" d="M${X(v)} 70V94"/>` + t(X(v), 44, `${v}:1`, 't-b') + t(X(v), 62, n, 't-m'); });
      [[2.85, '#999999', '2.85'], [4.54, '#767676', '4.54'], [7.01, '#58595B', '7.0']].forEach(([v, h, n]) => { s += `<circle cx="${X(v)}" cy="103" r="10" fill="${h}" stroke="#000" stroke-width="1"/>` + `<path class="tanka" d="M${X(v)} 114V150"/>` + t(X(v), 168, h, 't-m') + t(X(v), 186, n, 't-b'); }); return s; })()
  };

  S['velikost-cilja'] = {
    vb: '0 0 480 230',
    opis: 'A to-scale comparison of target sizes: a 24 by 24 CSS pixel square for criterion 2.5.8 at level AA and a 44 by 44 CSS pixel square for criterion 2.5.5 at level AAA. On the right is a smaller target with a 24-pixel diameter circle that does not intersect the neighbouring target.',
    napis: 'We measure the whole active area of the button, not just the symbol. The exceptions include sufficient spacing.',
    svg: `<rect class="b2" x="40" y="80" width="72" height="72" rx="6"/>` + t(76, 176, '24 × 24', 't-b') + t(76, 196, '2.5.8 · AA', 't-m') +
      `<rect class="b4" x="150" y="47" width="132" height="132" rx="8"/>` + t(216, 200, '44 × 44', 't-b') + t(216, 220, '2.5.5 · AAA', 't-m') +
      `<rect class="b0" x="338" y="96" width="36" height="36" rx="4"/><circle class="crtkana" cx="356" cy="114" r="36"/><rect class="b0" x="410" y="96" width="36" height="36" rx="4"/><circle class="crtkana" cx="428" cy="114" r="36"/>` + t(392, 176, 'smaller target', 't-m') + t(392, 196, 'with enough spacing', 't-m') + t(240, 22, 'scale: 1 CSS pixel = 3 image units', 't-m')
  };

  S['barva-ni-edina'] = {
    vb: '0 0 480 200',
    opis: 'On the left the answers are marked only with a red and a green circle. On the right are the same coloured circles with a tick and a cross and the words correct and wrong.',
    napis: 'Colour can help, but it must not be the only carrier of information.',
    svg: b(16, 20, 210, 160) + `<circle cx="80" cy="80" r="26" fill="#2e8b57"/><circle cx="160" cy="80" r="26" fill="#d1352b"/>` + t(121, 150, 'colour only', 't-m') +
      b(254, 20, 210, 160) + `<circle cx="318" cy="80" r="26" fill="#2e8b57"/><circle cx="398" cy="80" r="26" fill="#d1352b"/>` + t(318, 89, '✓', 't-bel') + t(398, 89, '×', 't-bel') + t(318, 130, 'correct', 't-b') + t(398, 130, 'wrong', 't-b') + t(359, 165, 'colour + sign + word', 't-m')
  };

  S['pomenska-struktura'] = {
    vb: '0 0 480 250',
    opis: 'On the left is the appearance of the page: a larger bold word Procedure and a list of steps. On the right is the programmatic structure announced by a screen reader: heading level 1 Experiment, headings level 2 Materials and Procedure, and a numbered list.',
    napis: 'A screen reader gets the structure from the code. An enlarged bold word is a heading for a sighted reader, but may be missing from the list of headings.',
    svg: b(16, 16, 200, 218) + t(36, 50, 'Experiment', 't-v', 'start') + t(36, 82, 'Materials', 't-b', 'start') + `<rect class="siva" x="36" y="92" width="140" height="8" rx="4"/>` + t(36, 128, 'Procedure', 't-b', 'start') + [0, 1, 2].map(i => `<rect class="siva" x="36" y="${140 + i * 16}" width="${150 - i * 20}" height="8" rx="4"/>`).join('') + t(116, 222, 'appearance', 't-m') +
      b(250, 16, 214, 218, 'siva') + t(266, 50, 'heading 1: Experiment', 't-b', 'start') + t(284, 82, 'heading 2: Materials', '', 'start') + t(284, 114, 'heading 2: Procedure', '', 'start') + t(302, 140, 'list, 3 items', 't-m', 'start') + t(302, 166, 'button: Send', 't-m', 'start') + `<path class="tanka" d="M272 58V112M272 88H280M272 112H280M290 120V162M290 136H298M290 162H298"/>` + t(357, 222, 'structure for a screen reader', 't-m')
  };

  S.udl = {
    vb: '0 0 480 250',
    opis: 'The three UDL principles lead to the same learning objective: why (engagement), what (representation) and how (action and expression).',
    napis: 'Different meaningful routes to the same objective (CAST UDL Guidelines 3.0).',
    svg: D + [['Why', 'engagement', 'b4'], ['What', 'presentation', 'b1'], ['How', 'action and', 'b7']].map(([a, c, k], i) => { const x = 16 + i * 156; return `<rect class="${k}" x="${x}" y="20" width="136" height="110" rx="12"/>` + t(x + 68, 66, a, 't-bel') + t(x + 68, 92, c, 't-bel') + (i === 2 ? t(x + 68, 110, 'expression', 't-bel') : '') + p(`M${x + 68} 134L240 186`); }).join('') + b(140, 190, 200, 44, 'b0') + t(240, 218, 'same learning objective', 't-bel')
  };

  /* ---------- P07 ---------- */
  S.icap = {
    vb: '0 0 480 250',
    opis: 'The ICAP steps: passive (receiving), active (directed manipulation of content), constructive (a new inference that goes beyond what is offered) and interactive (co-creating by responding to a partner’s contribution).',
    napis: 'The order is a conditional prediction under comparable conditions, not a ranking of pupils. We classify an activity at a given moment.',
    svg: [['P', 'passive', 'I receive'], ['A', 'active', 'I choose, I mark'], ['C', 'constructive', 'I form an inference'], ['I', 'interactive', 'we co-create']].map(([k, a, c], i) => { const x = 16 + i * 114, y = 170 - i * 44; return `<rect class="b${[0, 2, 3, 4][i]}" x="${x}" y="${y}" width="104" height="${226 - y}" rx="8"/>` + t(x + 52, y + 28, k, i === 2 ? 't-crn' : 't-bel') + t(x + 52, y - 22, a, 't-b') + t(x + 52, y - 6, c, 't-m'); }).join('')
  };

  S['hattie-timperley'] = {
    vb: '0 0 480 230',
    opis: 'Three feedback questions: where am I going (goal and success criterion), how am I going (state relative to the goal) and where to next (the next feasible step). Below are the levels of the response: task, process and self-regulation; the self level says little.',
    napis: 'We choose the level of the response according to the pupil’s need.',
    svg: D + [['Where am I going?', 'goal and criterion'], ['How am I going?', 'state vs goal'], ['Where to next?', 'next step']].map(([a, c], i) => { const x = 16 + i * 156; return b(x, 30, 136, 80, 'b0') + `<text x="${x + 68}" y="64" text-anchor="middle" class="t-bel" style="font-size:13px">${a}</text>` + `<text x="${x + 68}" y="88" text-anchor="middle" class="t-bel" style="font-size:13px">${c}</text>` + (i < 2 ? p(`M${x + 138} 70H${x + 152}`) : ''); }).join('') +
      [['task', 'ploskev', 16, 92], ['process', 'ploskev', 116, 100], ['self-regulation', 'ploskev', 224, 146], ['self', 'siva', 378, 86]].map(([a, k, x, w], i) => b(x, 150, w, 40, k) + t(x + w / 2, 175, a, i === 3 ? 't-m' : 't-b')).join('') + t(240, 214, 'levels of response · “well done” (self) says little', 't-m')
  };

  S['dogodek-stanje-pravilo'] = {
    vb: '0 0 480 220',
    opis: 'A responsive task in four steps: event (pressing Check), state (choice and number of attempts), rule (if the choice is correct, confirm with a reason, otherwise give a hint) and response (message and next step).',
    napis: 'Rules are pedagogical decisions: when an attempt counts, what we communicate and what follows.',
    svg: D + [['Event', 'press “Check”'], ['State', 'choice, attempts'], ['Rule', 'if … then …'], ['Response', 'message, step']].map(([a, c], i) => { const x = 10 + i * 118; return b(x, 60, 106, 90) + t(x + 53, 96, a, 't-b') + t(x + 53, 120, c, 't-m') + (i < 3 ? p(`M${x + 108} 105H${x + 116}`) : ''); }).join('') + p('M417 152Q417 196 240 196Q63 196 63 154', 'crtkana') + t(240, 188, 'new event', 't-m')
  };

  S['stopnjevanje-namigov'] = {
    vb: '0 0 480 230',
    opis: 'Steps of hints: first directing attention, then a clearer comparison, then a model of the procedure. After each step the pupil has a new attempt.',
    napis: 'Each step adds new help, not a longer text. We record the help used.',
    svg: [['directing', 'attention'], ['clearer', 'comparison'], ['model of', 'procedure']].map(([a, c], i) => { const x = 30 + i * 140, y = 150 - i * 50; return `<rect class="b2" x="${x}" y="${y}" width="120" height="${200 - y}" rx="8"/>` + t(x + 60, y + 26, a, 't-bel') + t(x + 60, y + 44, c, 't-bel') + t(x + 60, 222, 'new attempt', 't-m'); }).join('')
  };

  /* ---------- P08 ---------- */
  S['vzorcenje-zvoka'] = {
    vb: '0 0 480 240',
    opis: 'A sound wave with evenly spaced vertical samples. Horizontal lines show eight levels, as many as three bits allow. The sample rate tells how many times per second we measure, the bit depth how many levels a sample has.',
    napis: 'The frequency of samples is set by the sample rate, the number of levels by the bit depth (n bits allow 2ⁿ levels).',
    svg: (() => { let s = ''; for (let i = 0; i < 8; i++) s += `<path class="tanka" d="M30 ${40 + i * 22}H450"/>`; let d = 'M30 117'; for (let x = 30; x <= 450; x += 4) d += `L${x} ${(117 - 70 * Math.sin((x - 30) / 420 * Math.PI * 2.5)).toFixed(1)}`; s += `<path class="o1" d="${d}"/>`; for (let x = 30; x <= 450; x += 30) { const y = 117 - 70 * Math.sin((x - 30) / 420 * Math.PI * 2.5), q = 40 + Math.round((y - 40) / 22) * 22; s += `<path class="crta" d="M${x} 117V${q.toFixed(1)}"/><circle class="poud" cx="${x}" cy="${q.toFixed(1)}" r="4"/>`; } return s + t(240, 222, 'samples at equal intervals · 8 levels = 3 bits', 't-m'); })()
  };

  S['vsebnik-kodek'] = {
    vb: '0 0 480 220',
    opis: 'An MP4 container as a box with three tracks over time: a video track with the H.264 codec, an audio track with the AAC codec and a text track with captions.',
    napis: 'The extension shows the container, not all the codecs. The player must support the combination actually used.',
    svg: b(16, 20, 448, 180, 'siva', 14) + t(30, 44, 'MP4 container', 't-b', 'start') +
      [['video track', 'H.264 codec', 'b1'], ['audio track', 'AAC codec', 'b3'], ['captions', 'text track', 'b0']].map(([a, c, k], i) => `<rect class="${k}" x="32" y="${58 + i * 44}" width="416" height="34" rx="6"/>` + t(48, 80 + i * 44, a, k === 'b3' ? 't-crn' : 't-bel', 'start') + t(432, 80 + i * 44, c, k === 'b3' ? 't-crn' : 't-bel', 'end')).join('')
  };

  S.webvtt = {
    vb: '0 0 480 200',
    opis: 'A timeline from 0 to 8 seconds with three captions from the exercise: the first caption from 0.5 to 2.5 s, the caption beep from 3.1 to 3.9 s and the caption Don’t press yet from 4.4 to 7.0 s.',
    napis: 'A .vtt file is a separate timed track. The existence of the file does not prove that the player loads it and displays it correctly.',
    svg: (() => { const X = v => 30 + v / 8 * 420; let s = `<path class="crta" d="M30 130H450"/>`; for (let i = 0; i <= 8; i++) s += `<path class="crta" d="M${X(i)} 124V136"/>` + t(X(i), 156, `${i} s`, 't-m'); [[0.5, 2.5, '1st caption'], [3.1, 3.9, '[beep]'], [4.4, 7, 'Don’t press yet.']].forEach(([a, c, n]) => { s += `<rect class="b0" x="${X(a)}" y="70" width="${X(c) - X(a)}" height="40" rx="6"/>` + (X(c) - X(a) < 50 ? t((X(a) + X(c)) / 2, 62, n, 't-b') : `<text x="${(X(a) + X(c)) / 2}" y="95" text-anchor="middle" class="t-bel" font-size="12">${n}</text>`); }); return s + t(240, 40, 'WEBVTT · time-coded captions', 't-m'); })()
  };

  S['dve-poti'] = {
    vb: '0 0 480 220',
    opis: 'Important information has at least two accessible routes. The beep from the video also gets a written caption, and an essential visual change also gets a spoken or written description.',
    napis: 'A working guideline for finding missing alternatives, not mechanical duplication of every detail.',
    svg: D + b(130, 20, 220, 54, 'b0') + t(240, 52, 'important information', 't-bel') +
      p('M200 76L110 128') + p('M280 76L370 128') + b(20, 132, 180, 70) + t(110, 160, 'I hear: a beep', 't-b') + t(110, 184, '+ caption [beep]', 't-m') + b(280, 132, 180, 70) + t(370, 160, 'I see: a light comes on', 't-b') + t(370, 184, '+ description: light is on', 't-m')
  };

  /* ---------- P09 ---------- */
  S['pripomocek-sistem-storitev'] = S['podporna-tehnologija'] = {
    vb: '0 0 480 260',
    opis: 'Three nested rectangles. The inner one is the device: a phone with read-aloud. The middle one is the system: readable text, a Slovenian voice and reachable buttons. The outer one is the service: selection, training, help when there is a problem, and maintenance.',
    napis: 'For the pupil to listen to the instruction, all three must work. Buying the device is only the inner part.',
    svg: b(12, 12, 456, 236, 'siva', 18) + t(240, 38, 'service: selection, training, help, maintenance', 't-b') +
      b(52, 56, 376, 168, 'ploskev', 16) + t(240, 82, 'system: readable text, Slovenian voice, buttons', 't-b') +
      `<rect class="b0" x="132" y="104" width="216" height="96" rx="14"/>` + t(240, 146, 'device', 't-bel') + t(240, 170, 'phone with read-aloud', 't-bel')
  };

  S['dostop-do-naloge'] = {
    vb: '0 0 480 200',
    opis: 'A flow from the learning objective “I explain the difference between the samples” through access “I play the instruction and repeat it if needed” to evidence “I show the two observations and connect them with my explanation”. A content hint is crossed out as help that would reveal the solution.',
    napis: 'Access support keeps the thinking step with the pupil. If the recording says what they will observe, that is a content hint, and we record it.',
    svg: D + [['Objective', 'I explain how', 'the samples differ'], ['Access', 'I play and repeat', 'the instruction'], ['Evidence', 'I show what I saw', 'and explain it']].map(([a, c, d], i) => { const x = 12 + i * 158; return b(x, 30, 140, 96) + t(x + 70, 60, a, 't-b') + t(x + 70, 86, c, 't-m') + t(x + 70, 104, d, 't-m') + (i < 2 ? p(`M${x + 142} 78H${x + 154}`) : ''); }).join('') +
      t(240, 152, 'a content hint would reveal the solution:', 't-r') + b(110, 162, 260, 32, 'siva', 8) + t(240, 183, '“the sand will stay at the bottom”', 't-m')
  };

  const mreza = (ox, oy, nacin) => { const crke = 'A B C Č D E F G H I J K L M N O P R S Š T U V Z Ž ␣ ⌫ ? ! .'.split(' '); let s = ''; crke.forEach((c, i) => { const r = Math.floor(i / 6), k = i % 6, x = ox + k * 32, y = oy + r * 32; let cls = 'ploskev'; if (nacin === 'lin' && i < 20) cls = 'siva'; if (nacin === 'vs' && ((k === 0 && r < 3) || (r === 3 && k < 2))) cls = 'siva'; if (i === 20) cls = 'b0'; s += `<rect class="${cls}" x="${x}" y="${y}" width="29" height="29" rx="5"/>` + t(x + 14.5, y + 20, c, i === 20 ? 't-bel' : ''); }); if (nacin === 'vs') for (let r = 0; r < 4; r++) s += `<rect class="crtkana" x="${ox - 3}" y="${oy + r * 32 - 2}" width="${6 * 32 - 1}" height="33" rx="6"/>`; return s; };
  S.oznacitev = S['linearno-pregledovanje'] = S['vrsticno-stolpcno'] = {
    vb: '0 0 480 250',
    opis: 'Two 5 by 6 grids with the target letter T in the fourth row and third column. On the left is linear scanning: 20 fields are highlighted before T, 3 times 6 plus 3 is 21 highlights in total. On the right is row-column scanning: four row highlights and three fields in the fourth row, 7 highlights and two presses in total.',
    napis: 'The grid uses the Slovenian alphabet, as in the lecture. We start at the top left, the first highlight counts, we count the target too, selection on the first pass. Average for 30 equally likely targets: 15.5 and 6.5.',
    svg: mreza(20, 30, 'lin') + t(116, 210, 'linear: 3 × 6 + 3 = 21', 't-b') + t(116, 230, 'one press', 't-m') +
      mreza(268, 30, 'vs') + t(364, 210, 'rows and fields: 4 + 3 = 7', 't-b') + t(364, 230, 'two presses', 't-m')
  };

  S['nastavitve-stikala'] = {
    vb: '0 0 480 250',
    opis: 'A timeline of presses. The first accepted press starts at 0 ms. The second starts at 360 ms and lasts 180 ms. The ignore repeat window of 500 ms covers the start of the second press, so it is ignored. With a 250 ms window the start would be fine, but 180 ms is less than the required hold duration of 300 ms.',
    napis: 'The two settings answer different questions: does the press start too early, and does it last long enough.',
    svg: (() => { const X = v => 30 + v / 700 * 420; let s = `<path class="crta" d="M30 200H450"/>`; [0, 100, 200, 300, 400, 500, 600, 700].forEach(v => { s += `<path class="crta" d="M${X(v)} 195V205"/>` + t(X(v), 224, v, 't-m'); }); s += t(450, 244, 'ms', 't-m', 'end');
      s += `<rect class="siva" x="${X(0)}" y="40" width="${X(500) - X(0)}" height="30" rx="4"/>` + t(X(250), 60, 'ignore repeat 500 ms', 't-m') + `<rect class="prozorno b2" x="${X(0)}" y="76" width="${X(250) - X(0)}" height="24" rx="4"/>` + t(X(125), 93, '250 ms', 't-m');
      s += `<rect class="b0" x="${X(0)}" y="130" width="${X(200) - X(0)}" height="40" rx="6"/>` + t(X(100), 155, '1st press', 't-bel') + `<rect class="b7" x="${X(360)}" y="130" width="${X(540) - X(360)}" height="40" rx="6"/>` + t(X(450), 155, '180 ms', 't-bel') + `<path class="crtkana" d="M${X(360)} 120H${X(660)}"/>` + t(X(560), 114, 'required: 300 ms', 't-m'); return s; })()
  };

  S.sett = {
    vb: '0 0 480 270',
    opis: 'The SETT framework in four fields: student (what they can do and want), environments (where, with whom, how much time), tasks (which steps) and tools (only then tools and strategies). An arrow points to a shared decision and a trial.',
    napis: 'For each component we separate information from the description, an open question and a way of checking.',
    svg: D + [['S · student', 'can do and wants'], ['E · environments', 'where, with whom, time'], ['T · tasks', 'which steps'], ['T · tools', 'only then tools']].map(([a, c], i) => { const x = 20 + (i % 2) * 226, y = 16 + Math.floor(i / 2) * 92; return b(x, y, 214, 80, i === 3 ? 'siva' : 'ploskev') + t(x + 107, y + 34, a, 't-b') + t(x + 107, y + 58, c, 't-m'); }).join('') +
      p('M240 202V222') + b(110, 226, 260, 36, 'b0', 8) + t(240, 250, 'shared decision and trial', 't-bel')
  };

  S['delez-samostojnih'] = S['omejen-sklep'] = {
    vb: '0 0 480 230',
    opis: 'Bars for Luka’s two methods. Method A: 14 of 32 independent correct, or 43.75 per cent; with the two after a hint, 16 of 32, or 50 per cent. Method B: 18 of 24, or 75 per cent, without hints. The cancelled session was not counted as eight errors.',
    napis: 'Only the opportunities carried out are in the denominator. The difference in independent correct selections is 31.25 percentage points.',
    svg: (() => { const W = v => v / 100 * 300; return t(20, 34, 'independent correct selections', 't-m', 'start') +
      t(20, 76, 'A', 't-v', 'start') + `<rect class="siva" x="60" y="56" width="${W(100)}" height="32" rx="6"/><rect class="b2" x="60" y="56" width="${W(43.75)}" height="32" rx="6"/><rect class="prozorno b2" x="${60 + W(43.75)}" y="56" width="${W(6.25)}" height="32"/>` + t(370, 78, '14/32 · 43.75%', 't-b', 'start') + t(60 + W(50), 104, '+2 after a hint = 50%', 't-m', 'start') +
      t(20, 146, 'B', 't-v', 'start') + `<rect class="siva" x="60" y="126" width="${W(100)}" height="32" rx="6"/><rect class="b4" x="60" y="126" width="${W(75)}" height="32" rx="6"/>` + t(370, 148, '18/24 · 75%', 't-b', 'start') +
      t(240, 196, 'cancelled session (flat battery) not in the denominator', 't-m') + t(240, 218, 'A and B: number of switches and way of advancing both changed', 't-m'); })()
  };

  S.ocr = {
    vb: '0 0 480 250',
    opis: 'A sheet with two columns. The correct order runs down the left column (1, 2, 3) and then down the right (4, 5, 6). Faulty recognition reads the lines across both columns and gets the order 1, 4, 2, 5, 3, 6.',
    napis: 'First we read the recognised text without speech. If the order is already wrong there, changing the voice does not help.',
    svg: b(16, 16, 210, 200) + [1, 2, 3].map(i => b(30, 20 + i * 48, 86, 34, 'siva', 6) + t(73, 43 + i * 48, i, 't-b')).join('') + [4, 5, 6].map((n, i) => b(126, 68 + i * 48, 86, 34, 'siva', 6) + t(169, 91 + i * 48, n, 't-b')).join('') +
      `<path class="o3" d="M73 90V184M73 184L169 72M169 72V184" stroke-width="3"/>` + t(121, 238, 'correct: 1 2 3 4 5 6', 't-b') +
      `<path class="tanka" d="M240 10V245"/>` + b(256, 70, 208, 120, 'ploskev') + t(360, 108, 'recognised', 't-m') + t(360, 140, '1 4 2 5 3 6', 't-r') + t(360, 172, 'lines across columns', 't-m')
  };

  /* ---------- P10 ---------- */
  S['stirje-pristopi-ui'] = {
    vb: '0 0 480 260',
    opis: 'A two-by-two grid after Russell and Norvig. The rows are thinking and acting, the columns are human and rationality. The fields: thinking humanly, thinking rationally, acting humanly with the Turing test, and acting rationally.',
    napis: 'We can judge the same conversation by four different criteria.',
    svg: t(200, 26, 'measure: human', 't-m') + t(380, 26, 'measure: rationality', 't-m') + t(60, 96, 'thinking', 't-m') + t(60, 186, 'acting', 't-m') +
      b(112, 40, 170, 86) + t(197, 80, 'humanly', 't-b') + t(197, 100, 'thinking', 't-b') + b(294, 40, 170, 86) + t(379, 80, 'rationally', 't-b') + t(379, 100, 'thinking', 't-b') +
      b(112, 138, 170, 86) + t(197, 172, 'acting humanly', 't-b') + t(197, 196, 'Turing test', 't-m') + b(294, 138, 170, 86, 'siva') + t(379, 172, 'acting rationally', 't-b') + t(379, 196, 'rational agent', 't-m')
  };

  S['globoko-ucenje'] = S.nlp = {
    vb: '0 0 480 260',
    opis: 'Nested ellipses: artificial intelligence contains machine learning, which contains deep learning, inside which are large language models. Natural language processing is a field of tasks that cuts across these circles: a large language model is in both.',
    napis: 'The term NLP says what we are dealing with, deep learning which method we use.',
    svg: `<ellipse class="siva" cx="210" cy="132" rx="196" ry="118"/>` + t(56, 70, 'AI', 't-b') + `<ellipse class="ploskev" cx="236" cy="146" rx="150" ry="90"/>` + t(140, 104, 'machine learning', 't-m') + `<ellipse class="o1" cx="262" cy="160" rx="96" ry="58"/>` + t(222, 146, 'deep learning', 't-m') + `<rect class="b0" x="262" y="164" width="70" height="32" rx="8"/>` + t(297, 185, 'LLM', 't-bel') +
      `<ellipse class="crtkana" cx="352" cy="170" rx="92" ry="58"/>` + t(380, 250, 'NLP: field of tasks', 't-r')
  };

  S['strojno-ucenje'] = {
    vb: '0 0 480 230',
    opis: 'Three types of machine learning. Supervised: photos with the labels palm and thumb. Unsupervised: unlabelled points grouped into two clusters. Reinforcement: an agent performs an action and receives a reward for a successful series.',
    napis: 'We distinguish the types by the information the system receives during training: labels, data only, or a reward.',
    svg: b(10, 20, 146, 170) + t(83, 44, 'supervised', 't-b') + [0, 1, 2].map(i => b(24, 58 + i * 40, 40, 30, 'siva', 4) + t(110, 78 + i * 40, ['palm', 'thumb', 'palm'][i], 't-m')).join('') +
      b(166, 20, 146, 170) + t(239, 44, 'unsupervised', 't-b') + [[200, 80], [215, 95], [196, 104], [212, 120], [270, 130], [284, 112], [262, 150], [282, 150]].map(([x, y], i) => krog(x, y, 6, i < 4 ? 'b2' : 'b3')).join('') + `<ellipse class="crtkana" cx="206" cy="100" rx="28" ry="32"/><ellipse class="crtkana" cx="274" cy="136" rx="28" ry="30"/>` + t(239, 182, 'groups without labels', 't-m') +
      b(322, 20, 146, 170) + t(395, 44, 'reinforcement', 't-b') + krog(360, 110, 18, 'b0') + t(360, 115, 'A', 't-bel') + `<path class="crta" d="M380 110H420"/>` + t(440, 114, '★', 't-r') + t(395, 160, 'action → reward', 't-m')
  };

  S['umetni-nevron'] = {
    vb: '0 0 480 230',
    opis: 'An artificial neuron with two inputs. The first input 1 with the weight 0.8, the second input 1 with the weight minus 0.3. The sum of the contributions is 0.5, then the activation function gives the output.',
    napis: 'The weight says how much and in which direction an input contributes. The value 0.5 is not a probability.',
    svg: D + krog(60, 70, 26) + t(60, 76, 'x₁ = 1', 't-m') + krog(60, 170, 26) + t(60, 176, 'x₂ = 1', 't-m') +
      p('M88 74L208 112') + p('M88 166L208 128') + t(140, 78, '× 0.8', 't-b') + t(140, 172, '× (−0.3)', 't-b') +
      krog(240, 120, 32, 'b0') + t(240, 128, 'Σ', 't-bel') + t(240, 176, '0.8 − 0.3 = 0.5', 't-b') +
      p('M274 120H330') + b(334, 96, 74, 48) + t(371, 125, 'activation', 't-m') + p('M410 120H456') + t(440, 104, 'output', 't-m')
  };

  S.zeton = S.vektor = {
    vb: '0 0 480 220',
    opis: 'The phrase The kitten sits on is split into five tokens: The, space kit, ten, space sits and space on. Each token gets a numerical ID with which the model looks up its vector, an ordered list of numbers.',
    napis: 'The number of words is not the number of tokens. A higher ID does not mean a more important word. The split is a simplified illustration.',
    svg: D + [['The', 0], ['␣kit', 1], ['ten', 2], ['␣sits', 3], ['␣on', 4]].map(([a, i]) => { const x = 78 + i * 80; return b(x, 30, 70, 44, 'b2') + t(x + 35, 58, a, 't-bel') + p(`M${x + 35} 76V98`) + b(x, 102, 70, 34) + t(x + 35, 124, 'ID', 't-m') + p(`M${x + 35} 138V160`) + b(x, 164, 70, 34, 'siva') + t(x + 35, 186, '[ … ]', 't-b'); }).join('') + t(66, 58, 'token', 't-m', 'end') + t(66, 124, 'ID', 't-m', 'end') + t(66, 186, 'vector', 't-m', 'end')
  };

  S['verjetnost-naslednjega'] = S.temperatura = {
    vb: '0 0 480 230',
    opis: 'A bar chart of made-up probabilities for continuing the phrase The kitten sits on the: carpet 45 per cent, chair 20, tree 12 and other continuations 23 per cent.',
    napis: 'The probability of a continuation of the text is not the probability that something is true. With sampling, different outcomes are possible; a lower temperature emphasises the most probable.',
    svg: t(240, 28, 'The kitten sits on the …', 't-v') + [['carpet', 45], ['chair', 20], ['tree', 12], ['other', 23]].map(([a, v], i) => { const y = 50 + i * 42; return t(110, y + 22, a, '', 'end') + `<rect class="${i === 3 ? 'siva' : 'b2'}" x="124" y="${y + 4}" width="${v * 6.4}" height="26" rx="5"/>` + t(132 + v * 6.4, y + 23, v + '%', 't-b', 'start'); }).join('')
  };

  S.llm = S.transformer = S.samopozornost = {
    vb: '0 0 480 260',
    opis: 'Five steps of a large language model: the text is split into tokens, the tokens get vectors, transformer layers with self-attention connect information in the sequence, the model calculates next-token probabilities and chooses one. The chosen token is added to the text and the procedure repeats.',
    napis: 'Self-attention is a mechanism in the layers of a transformer. With each step the text from which the model predicts further changes.',
    svg: D + [['text', 'b0'], ['tokens', 'b2'], ['vectors', 'b2'], ['layers', 'b1'], ['probabilities', 'b3']].map(([a, k], i) => { const x = 4 + i * 95; return `<rect class="${k}" x="${x}" y="70" width="90" height="56" rx="10"/>` + `<text x="${x + 45}" y="103" text-anchor="middle" class="${k === 'b3' ? 't-crn' : 't-bel'}" style="font-size:12.5px">${a}</text>` + (i < 4 ? p(`M${x + 91} 98H${x + 94}`) : ''); }).join('') +
      b(290, 140, 100, 52, 'siva') + t(340, 162, 'self-attention', 't-m') + t(340, 180, '+ transformation', 't-m') + `<path class="tanka" d="M330 128V140"/>` +
      p('M429 128Q429 214 240 214Q50 214 50 132') + t(240, 248, 'the chosen token is added to the text', 't-m') + t(334, 60, '× several layers', 't-m')
  };

  S.rag = {
    vb: '0 0 480 230',
    opis: 'Four steps of retrieval before generation: the question becomes a query, a search engine finds passages in selected sources, the application adds them to the context, and the model composes an answer with references.',
    napis: 'We look for the error step by step: a wrong passage is a problem of the query or the source; an answer that contradicts the passage is a problem of the explanation.',
    svg: D + [['1 query', 'from the', 'question'], ['2 search', 'in selected', 'sources'], ['3 context', 'question', '+ passages'], ['4 answer', 'with references', '']].map(([a, c, d], i) => { const x = 10 + i * 118; return b(x, 60, 106, 90) + t(x + 53, 92, a, 't-b') + t(x + 53, 116, c, 't-m') + t(x + 53, 132, d, 't-m') + (i < 3 ? p(`M${x + 108} 105H${x + 116}`) : ''); }).join('') + t(240, 190, 'test: we write down the claim from the passage ourselves and compare', 't-m')
  };

  S['uspeh-ob-pomoci'] = {
    vb: '0 0 480 260',
    opis: 'Two bar charts; the mean of the control group in each measurement is 100. During practice: GPT Base 148, GPT Tutor 227. On the later test without AI: GPT Base 83; for GPT Tutor the difference was not statistically significant, so it is not drawn as a value.',
    napis: 'Relative differences recalculated from the study by Bastani et al. (2025). The indices are not percentages of correct answers; each measurement has its own baseline.',
    svg: (() => { const H = v => v * 0.72, s0 = 210; let s = `<path class="crta" d="M20 ${s0}H460"/>` + `<path class="crtkana" d="M20 ${s0 - H(100)}H460"/>` + t(240, 16, 'dashed: control group = 100', 't-m');
      const st = (x, v, k, n) => `<rect class="${k}" x="${x}" y="${s0 - H(v)}" width="44" height="${H(v)}" rx="4"/>` + t(x + 22, s0 - H(v) - 6, v, 't-b') + t(x + 22, s0 + 18, n, 't-m');
      s += st(40, 100, 'siva', 'control') + st(94, 148, 'b2', 'Base') + st(148, 227, 'b3', 'Tutor') + t(117, 252, 'during practice', 't-b');
      s += st(270, 100, 'siva', 'control') + st(324, 83, 'b2', 'Base') + `<rect class="crtkana" x="378" y="${s0 - H(100)}" width="44" height="${H(100)}" rx="4"/>` + t(400, s0 - H(100) + 26, 'n.s.', 't-m') + t(400, s0 + 18, 'Tutor', 't-m') + t(347, 252, 'test without AI', 't-b'); return s; })()
  };

  S['preverjanje-osnutka'] = {
    vb: '0 0 480 250',
    opis: 'A table of the four combinations of weather and the teacher’s signal for the original class agreement. Raining and no signal: gym, we wait. Raining and signal: gym, we may leave. Not raining and no signal: playground, we wait. Not raining and signal: playground, we may leave. The draft with an error has no instruction for a cloudy day without rain.',
    napis: 'The weather decides the place, the signal decides leaving. A cloudy day without rain reveals the most.',
    svg: t(210, 28, 'no signal yet', 't-m') + t(380, 28, 'signal given', 't-m') + t(66, 88, 'raining', 't-b') + t(66, 168, 'not raining', 't-b') + t(66, 186, '(also cloudy)', 't-m') +
      [['gym', 'we wait'], ['gym', 'we leave'], ['playground', 'we wait'], ['playground', 'we leave']].map(([a, c], i) => { const x = 130 + (i % 2) * 170, y = 42 + Math.floor(i / 2) * 82; return b(x, y, 160, 72, i === 2 ? 'siva' : 'ploskev') + t(x + 80, y + 32, a, 't-b') + t(x + 80, y + 54, c, 't-m'); }).join('') +
      `<rect class="poud-c" x="128" y="122" width="164" height="76" rx="12"/>` + t(240, 232, 'the draft “if the sun is shining” has no instruction here', 't-r')
  };

  S['pet-sestavin-poziva'] = {
    vb: '0 0 480 270',
    opis: 'Five components of a prompt as five stacked rows: role, task, context, example, and format and limits, each with a short example from the lecture on the PE agreement.',
    napis: 'We attach the original agreement. The role steers the style; it does not provide knowledge of the class.',
    svg: [['1 role', 'teacher’s assistant for materials'], ['2 task', 'rewrite the agreement, two questions'], ['3 context', 'short sentences, one per line'], ['4 example', '“It’s raining today. Where is PE?”'], ['5 format and limits', 'both weather options, answers apart']].map(([a, c], i) => { const y = 14 + i * 50; return `<rect class="${['b1', 'b2', 'b3', 'b4', 'b0'][i]}" x="16" y="${y}" width="148" height="42" rx="8"/>` + t(90, y + 27, a, i === 2 ? 't-crn' : 't-bel') + b(172, y, 292, 42, 'ploskev', 8) + t(184, y + 27, c, '', 'start'); }).join('')
  };

  S['racionalni-agent'] = {
    vb: '0 0 480 260',
    opis: 'Three routes from the classroom to the library for a pupil in a wheelchair. Route A takes 3 minutes and uses stairs, so it is excluded. Route B by lift takes 5 minutes plus 3 minutes of waiting today, 8 in total. Route C via the ramp takes 7 minutes and is chosen.',
    napis: 'First we exclude infeasible options, then we compare the expected outcome among the rest. The outcome depends on the data we include.',
    svg: D + b(16, 104, 96, 52, 'b0') + t(64, 135, 'classroom', 't-bel') + b(368, 104, 96, 52, 'b0') + t(416, 135, 'library', 't-bel') +
      `<path class="crtkana" d="M112 116Q240 30 366 116"/>` + t(240, 54, 'A · stairs · 3 min', 't-r') + `<path class="poud-c" d="M228 62L252 82M252 62L228 82"/>` +
      `<path class="crta" d="M112 130H366"/>` + t(240, 122, 'B · lift · 5 min + 3 min wait = 8', 't-m') +
      `<path class="o3" d="M112 146Q240 236 366 146" stroke-width="4"/>` + t(240, 214, 'C · ramp · 7 min ✓', 't-b')
  };

  S.posplosevanje = S['pretirano-prilagajanje'] = S['ucni-podatki'] = {
    vb: '0 0 480 240',
    opis: 'Left, training data: all the palm images are in front of a light wall, all the thumb images in front of a dark one. Right, the test: a palm in front of a dark wall and a thumb in front of a light one, for which a model that has learned the background predicts wrongly.',
    napis: 'If the background predicts the label as well as the gesture, the model may not have recognised the gesture. For testing we change one circumstance.',
    svg: t(120, 28, 'training data', 't-b') + t(360, 28, 'new examples', 't-b') +
      [0, 1].map(i => b(24 + i * 100, 44, 88, 70, 'siva', 8) + t(68 + i * 100, 86, 'palm', 't-b')).join('') + [0, 1].map(i => b(24 + i * 100, 128, 88, 70, 'b0', 8) + t(68 + i * 100, 170, 'thumb', 't-bel')).join('') +
      `<path class="tanka" d="M240 20V230"/>` + b(262, 44, 88, 70, 'b0', 8) + t(306, 86, 'palm', 't-bel') + b(370, 44, 88, 70, 'siva', 8) + t(414, 86, 'thumb', 't-b') + t(360, 150, 'prediction: ?', 't-r') + t(360, 176, 'one circumstance at a time', 't-m')
  };

  window.ATLAS.slike = S;
})();
