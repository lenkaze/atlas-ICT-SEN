/* Experiments (▶) – small local demonstrations. They send no data and store no input. */
(function () {
  'use strict';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const st = (n, d = 2) => Number(n).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
  let stevec = 0;
  const uid = p => `${p}-${++stevec}`;
  const P = {};

  /* 1 · Text contrast (WCAG 1.4.3 and 1.4.6) */
  function hex(v) { let s = String(v).trim(); if (/^#?[0-9a-f]{3}$/i.test(s)) s = '#' + s.replace('#', '').split('').map(x => x + x).join(''); if (!s.startsWith('#')) s = '#' + s; return /^#[0-9a-f]{6}$/i.test(s) ? s.toUpperCase() : null; }
  function lum(h) { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }
  function razmerje(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  P.kontrast = {
    naslov: 'calculate the contrast ratio',
    izrisi(el) {
      const id = uid('k');
      el.innerHTML = `<div class="poskus">
        <p>Enter the text colour and the background colour. The ratio is calculated with the WCAG relative luminance formula; when comparing with a threshold we do not round.</p>
        <div class="polja">
          <label>Text colour<span class="barva"><input type="color" id="${id}-cb" value="#999999" aria-label="Text colour picker"><input type="text" id="${id}-b" value="#999999" maxlength="7" spellcheck="false"></span></label>
          <label>Background colour<span class="barva"><input type="color" id="${id}-cp" value="#ffffff" aria-label="Background colour picker"><input type="text" id="${id}-p" value="#FFFFFF" maxlength="7" spellcheck="false"></span></label>
          <label>Font size (px)<input type="number" id="${id}-v" min="10" max="72" step="1" value="18"></label>
          <label>Weight<select id="${id}-d"><option value="400">regular</option><option value="700">bold</option></select></label>
        </div>
        <div class="vrsta-gumbov" role="group" aria-label="Greys from lecture P06"><span>Greys from the lecture:</span>
          <button type="button" class="gumb drugotni" data-siva="#999999">#999999</button><button type="button" class="gumb drugotni" data-siva="#767676">#767676</button><button type="button" class="gumb drugotni" data-siva="#58595B">#58595B</button></div>
        <p style="margin:0">Sample in the selected colours (may be intentionally low in contrast):</p><div class="vzorec" id="${id}-vz"><p style="margin:0">Choose a symbol. Then submit your answer.</p></div>
        <div id="${id}-iz" class="izid"></div>
        <p id="${id}-st" class="sr-only" role="status"></p>
      </div>`;
      const q = s => el.querySelector('#' + id + s);
      const posodobi = (napovej) => {
        const b = hex(q('-b').value), p = hex(q('-p').value);
        q('-b').setAttribute('aria-invalid', String(!b)); q('-p').setAttribute('aria-invalid', String(!p));
        if (!b || !p) { q('-iz').innerHTML = '<p class="ne">Enter a colour as #RRGGBB, for example #58595B.</p>'; return; }
        q('-cb').value = b.toLowerCase(); q('-cp').value = p.toLowerCase();
        const px = Math.max(10, Math.min(72, Number(q('-v').value) || 18)), w = Number(q('-d').value);
        const r = razmerje(b, p);
        const veliko = px >= 24 || (px >= 56 / 3 && w >= 700);
        const aa = veliko ? 3 : 4.5, aaa = veliko ? 4.5 : 7;
        const vz = q('-vz'); vz.style.color = b; vz.style.background = p; vz.style.fontSize = px + 'px'; vz.style.fontWeight = w;
        const prikaz = (r < aa && Number(r.toFixed(2)) >= aa) ? r.toFixed(4) : st(r);
        q('-iz').innerHTML = `<p class="izid-velik">${prikaz}:1</p>
          <p>${veliko ? 'Large text under WCAG (at least 24 px, or 18.67 px bold).' : 'Normal text under WCAG.'}</p>
          <div class="tabela-ovoj" tabindex="0" role="region" aria-label="Contrast results"><table><thead><tr><th scope="col">Criterion</th><th scope="col">Threshold</th><th scope="col">Result</th></tr></thead><tbody>
          <tr><th scope="row">1.4.3 Contrast (Minimum), AA</th><td>${st(aa, 1)}:1</td><td class="${r >= aa ? 'ok' : 'ne'}">${r >= aa ? '✓ meets' : '× does not meet'}</td></tr>
          <tr><th scope="row">1.4.6 Contrast (Enhanced), AAA</th><td>${st(aa === 3 ? 4.5 : 7, 1)}:1</td><td class="${r >= aaa ? 'ok' : 'ne'}">${r >= aaa ? '✓ meets' : '× does not meet'}</td></tr>
          </tbody></table></div>`;
        if (napovej) q('-st').textContent = `Ratio ${prikaz} to 1. AA ${r >= aa ? 'met' : 'not met'}, AAA ${r >= aaa ? 'met' : 'not met'}.`;
      };
      q('-cb').addEventListener('input', () => { q('-b').value = q('-cb').value.toUpperCase(); posodobi(false); });
      q('-cp').addEventListener('input', () => { q('-p').value = q('-cp').value.toUpperCase(); posodobi(false); });
      ['-b', '-p', '-v', '-d'].forEach(s => { q(s).addEventListener('input', () => posodobi(false)); q(s).addEventListener('change', () => posodobi(true)); });
      ['-cb', '-cp'].forEach(s => q(s).addEventListener('change', () => posodobi(true)));
      el.querySelectorAll('[data-siva]').forEach(g => g.addEventListener('click', () => { q('-b').value = g.dataset.siva; q('-p').value = '#FFFFFF'; posodobi(true); }));
      posodobi(false);
    }
  };

  /* 2 · Bit and byte (P02, A1) */
  P.biti = {
    naslov: 'eight bits, several meanings',
    izrisi(el) {
      const id = uid('b'), utezi = [128, 64, 32, 16, 8, 4, 2, 1];
      el.innerHTML = `<div class="poskus"><p>Switch individual bits on or off. A program can read the same sequence of zeros and ones as a number or as a character; the meaning is set by the encoding convention.</p>
        <div class="biti" role="group" aria-label="Eight bits of one byte">${utezi.map((u, i) => `<div class="bit"><button type="button" aria-pressed="${i === 1 || i === 7 ? 'true' : 'false'}" data-i="${i}"><span class="vr">${i === 1 || i === 7 ? 1 : 0}</span><span class="sr-only">, bit with weight ${u}</span></button><small>${u}</small></div>`).join('')}</div>
        <div id="${id}-iz" class="izid" role="status" aria-live="polite"></div></div>`;
      const gumbi = [...el.querySelectorAll('.bit button')];
      const posodobi = () => {
        const biti = gumbi.map(g => g.getAttribute('aria-pressed') === 'true' ? 1 : 0);
        const n = biti.reduce((s, b, i) => s + b * utezi[i], 0);
        const znak = n >= 32 && n <= 126 ? `“${esc(String.fromCharCode(n))}”` : 'not a printable ASCII character';
        el.querySelector('#' + id + '-iz').innerHTML = `<p class="izid-velik">${biti.join('')}</p><p>As an unsigned number: <strong>${n}</strong>${n ? ` (${utezi.filter((u, i) => biti[i]).join(' + ')})` : ''}. As a character in the ASCII table: <strong>${znak}</strong>. The last four bits alone (${biti.slice(4).join('')}) mean ${biti.slice(4).reduce((s, b, i) => s + b * [8, 4, 2, 1][i], 0)}.</p>`;
      };
      gumbi.forEach(g => g.addEventListener('click', () => { const v = g.getAttribute('aria-pressed') !== 'true'; g.setAttribute('aria-pressed', String(v)); g.querySelector('.vr').textContent = v ? '1' : '0'; posodobi(); }));
      posodobi();
    }
  };

  /* 3 · Switch: ignore repeat and hold duration (P02, P09) */
  P.ponovitev = {
    naslov: 'when does a press count',
    izrisi(el) {
      const id = uid('s');
      el.innerHTML = `<div class="poskus"><p>Every press has two events: press and release. Depending on the settings, the program decides whether the press counts. Operate the switch with the mouse, by touch, or with the space bar when the button has focus.</p>
        <div class="polja">
          <label for="${id}-pp">Ignore repeat: <span id="${id}-ppv">0 ms</span><input type="range" id="${id}-pp" min="0" max="1500" step="50" value="0"></label>
          <label for="${id}-tp">Hold duration: <span id="${id}-tpv">0 ms</span><input type="range" id="${id}-tp" min="0" max="1000" step="50" value="0"></label>
        </div>
        <button type="button" class="stikalo-gumb" id="${id}-g">SWITCH</button>
        <p id="${id}-sk" role="status">Presses: 0 · counted: 0 · ignored: 0</p>
        <ul class="dnevnik" id="${id}-dn" aria-label="Log of recent presses"></ul>
        <div class="vrsta-gumbov"><button type="button" class="gumb drugotni" id="${id}-x">Clear the log</button></div>
        <p>Suggestion: first press twice quickly at 0 ms, then set ignore repeat to 500 ms and try again. Finally set the hold duration to 300 ms and press the switch only briefly.</p></div>`;
      const q = s => el.querySelector('#' + id + s);
      let zacetek = null, zadnji = null, drzi = false, vsi = 0, ok = 0, ne = 0;
      const t0 = performance.now();
      const pp = q('-pp'), tp = q('-tp'), g = q('-g');
      pp.addEventListener('input', () => { q('-ppv').textContent = pp.value + ' ms'; });
      tp.addEventListener('input', () => { q('-tpv').textContent = tp.value + ' ms'; });
      const dol = () => { if (drzi) return; drzi = true; g.classList.add('pritisnjeno'); zacetek = performance.now(); };
      const gor = () => {
        if (!drzi) return; drzi = false; g.classList.remove('pritisnjeno');
        const konec = performance.now(), traj = Math.round(konec - zacetek), od = zadnji === null ? null : Math.round(zacetek - zadnji);
        vsi++; let izid;
        if (traj < +tp.value) { izid = 'ignored: press too short'; ne++; }
        else if (od !== null && od < +pp.value) { izid = 'ignored: repeat'; ne++; }
        else { izid = 'counted'; ok++; zadnji = zacetek; }
        const li = document.createElement('li');
        li.innerHTML = `#${vsi} at ${Math.round(zacetek - t0)} ms · duration ${traj} ms · since last accepted ${od === null ? '–' : od + ' ms'} · <strong class="${izid === 'counted' ? 'ok' : 'ne'}">${izid}</strong>`;
        q('-dn').prepend(li);
        q('-sk').textContent = `Presses: ${vsi} · counted: ${ok} · ignored: ${ne}`;
      };
      g.addEventListener('pointerdown', e => { e.preventDefault(); g.setPointerCapture?.(e.pointerId); dol(); });
      g.addEventListener('pointerup', gor); g.addEventListener('pointercancel', gor);
      g.addEventListener('keydown', e => { if (e.code === 'Space' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) dol(); } });
      g.addEventListener('keyup', e => { if (e.code === 'Space' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); gor(); } });
      g.addEventListener('click', e => e.preventDefault());
      q('-x').addEventListener('click', () => { q('-dn').innerHTML = ''; vsi = ok = ne = 0; zadnji = null; q('-sk').textContent = 'Presses: 0 · counted: 0 · ignored: 0'; });
    }
  };

  /* 4 · Scanning: linear and row-column (P09). The grid is the one from the lecture (Slovenian alphabet). */
  const ZNAKI = [['A', 'B', 'C', 'Č', 'D', 'E'], ['F', 'G', 'H', 'I', 'J', 'K'], ['L', 'M', 'N', 'O', 'P', 'R'], ['S', 'Š', 'T', 'U', 'V', 'Z'], ['Ž', '␣', '⌫', '?', '!', '.']];
  P.pregledovanje = {
    naslov: 'how many highlights to the target',
    izrisi(el) {
      const id = uid('m');
      el.innerHTML = `<div class="poskus"><p>The grid has 5 rows and 6 columns, as on the slide of lecture P09 (Slovenian alphabet). Choose a target character. Assumptions: scanning starts at the beginning of the grid, the pace is the same and the selection is made in time on the first pass.</p>
        <label for="${id}-c" style="max-width:14rem">Target character<select id="${id}-c">${ZNAKI.flat().map(z => `<option value="${z}" ${z === 'T' ? 'selected' : ''}>${z === '␣' ? 'space' : z === '⌫' ? 'delete' : z}</option>`).join('')}</select></label>
        <div id="${id}-iz"></div><p id="${id}-st" class="sr-only" role="status"></p></div>`;
      const izris = (napovej) => {
        const cilj = el.querySelector('#' + id + '-c').value, vsi = ZNAKI.flat(), idx = vsi.indexOf(cilj), r = Math.floor(idx / 6), s = idx % 6;
        const lin = idx + 1, vs = (r + 1) + (s + 1);
        const mreza = (nacin) => `<div class="mreza" aria-hidden="true">${vsi.map((z, i) => {
          const ri = Math.floor(i / 6), si = i % 6; let cls = '', n = '';
          if (nacin === 'lin' && i <= idx) { cls = i === idx ? 'cilj' : 'pot'; n = i + 1; }
          if (nacin === 'vs') { if (si === 0 && ri <= r) { cls = 'pot'; n = ri + 1; } if (ri === r && si <= s) { cls = si === s ? 'cilj' : 'pot'; n = (r + 1) + si + 1; } }
          return `<span class="${cls}">${z}${n ? `<small>${n}</small>` : ''}</span>`;
        }).join('')}</div>`;
        el.querySelector('#' + id + '-iz').innerHTML = `<div class="dve-mrezi">
          <figure><figcaption>Linear: ${lin} highlights, 1 selection</figcaption>${mreza('lin')}</figure>
          <figure><figcaption>Row-column: ${r + 1} + ${s + 1} = ${vs} highlights, 2 selections</figcaption>${mreza('vs')}</figure></div>
          <p>The character ${cilj === '␣' ? 'space' : cilj} is in row ${r + 1}, column ${s + 1}. In row-column scanning the highlight first moves through the rows (the whole row is highlighted) and, after the first selection, through the characters of the chosen row. Both selections are made with the same switch.</p>
          <p>Average for 30 equally likely targets: linear (30 + 1) / 2 = 15.5; row-column (5 + 1) / 2 + (6 + 1) / 2 = 6.5 highlights. This is a theoretical comparison; it does not tell whether the pupil can reliably make two selections or which method suits them.</p>`;
        if (napovej) el.querySelector('#' + id + '-st').textContent = `Linear ${lin} highlights, row-column ${vs}.`;
      };
      el.querySelector('#' + id + '-c').addEventListener('change', () => izris(true));
      izris(false);
    }
  };

  /* 5 · Creative Commons 4.0 licences (P04) */
  P.licence = {
    naslov: 'build a CC 4.0 licence',
    izrisi(el) {
      const id = uid('cc');
      el.innerHTML = `<div class="poskus"><p>All CC licences require attribution (BY). Choose further restrictions and read what the licence allows when its conditions are met.</p>
        <div class="polja"><fieldset><legend>Commercial use</legend>
          <label class="kljukica"><input type="radio" name="${id}-nc" value="" checked> allowed</label><label class="kljukica"><input type="radio" name="${id}-nc" value="NC"> not allowed (NC)</label></fieldset>
          <fieldset><legend>Adaptations</legend>
          <label class="kljukica"><input type="radio" name="${id}-pr" value="" checked> sharing allowed</label><label class="kljukica"><input type="radio" name="${id}-pr" value="SA"> allowed under the same licence (SA)</label><label class="kljukica"><input type="radio" name="${id}-pr" value="ND"> sharing adaptations not allowed (ND)</label></fieldset></div>
        <div id="${id}-iz" class="licenca-izid" role="status" aria-live="polite"></div></div>`;
      const izris = () => {
        const nc = el.querySelector(`input[name="${id}-nc"]:checked`).value, pr = el.querySelector(`input[name="${id}-pr"]:checked`).value;
        const ime = ['BY', nc, pr].filter(Boolean).join('-'), pot = ime.toLowerCase();
        const vrstice = [
          ['Copying and sharing the unchanged work', 'yes, with the author, source, licence and changes indicated'],
          ['Sharing an adaptation', pr === 'ND' ? 'no' : (pr === 'SA' ? 'yes, under the same or a compatible licence' : 'yes, with the changes indicated')],
          ['Commercial use', nc ? 'no; we judge the purpose of the specific use' : 'yes']
        ];
        el.querySelector('#' + id + '-iz').innerHTML = `<p class="ime">CC ${ime} 4.0</p><ul>${vrstice.map(v => `<li><strong>${v[0]}:</strong> ${v[1]}</li>`).join('')}</ul>
          <p>A licence applies only within the rights held by the licensor and does not cover the rights of people depicted or of other works in the frame. Licence text: <a href="https://creativecommons.org/licenses/${pot}/4.0/deed.en" rel="noopener noreferrer">creativecommons.org/licenses/${pot}/4.0</a></p>`;
      };
      el.querySelectorAll('input').forEach(i => i.addEventListener('change', izris)); izris();
    }
  };

  /* 6 · TASL attribution (P04) */
  P.tasl = {
    naslov: 'build a TASL attribution',
    izrisi(el) {
      const id = uid('t');
      el.innerHTML = `<div class="poskus"><p>Enter the details you have checked on the original page. Do not fill in missing details by guesswork; an attribution is not permission.</p>
        <div class="polja">
          <label>T – title of the work<input type="text" id="${id}-t" value="Volume"></label>
          <label>A – author<input type="text" id="${id}-a" value="Sergio Palao"></label>
          <label>S – source (web address)<input type="url" id="${id}-s" value="https://arasaac.org/"></label>
          <label>L – licence with version<input type="text" id="${id}-l" value="CC BY-NC-SA 4.0"></label>
          <label>Link to the licence<input type="url" id="${id}-lu" value="https://creativecommons.org/licenses/by-nc-sa/4.0/"></label>
          <label>Description of changes<input type="text" id="${id}-sp" value="cropped and recoloured"></label>
        </div>
        <div id="${id}-iz"></div></div>`;
      const q = s => el.querySelector('#' + id + s).value.trim();
      const izris = () => {
        const t = q('-t'), a = q('-a'), s = q('-s'), l = q('-l'), lu = q('-lu'), sp = q('-sp');
        const manjka = [!t && 'title', !a && 'author', !s && 'link to source', !l && 'licence', l && !/\d/.test(l) && 'licence version', !lu && 'link to licence'].filter(Boolean);
        const varno = u => /^https?:\/\//i.test(u) ? esc(u) : '';
        el.querySelector('#' + id + '-iz').innerHTML = `<p class="navedba">“${t ? (varno(s) ? `<a href="${varno(s)}" rel="noopener noreferrer">${esc(t)}</a>` : esc(t)) : '[title missing]'}” by ${a ? esc(a) : '[author missing]'}, ${l ? (varno(lu) ? `<a href="${varno(lu)}" rel="noopener noreferrer">${esc(l)}</a>` : esc(l)) : '[licence missing]'}${sp ? `; changes: ${esc(sp)}` : ''}.</p>
          ${manjka.length ? `<p class="opozorila">Missing: ${manjka.join(', ')}. Find the origin first or choose another source.</p>` : '<p>The attribution contains all four elements. Also check whether the licence allows the planned use (for example adaptation, public posting, commercial use).</p>'}`;
      };
      el.querySelectorAll('input').forEach(i => i.addEventListener('input', izris)); izris();
    }
  };

  /* 7 · Next token and temperature (P10–P11). The example sentence is translated from the lecture. */
  P.zeton = {
    naslov: 'continuation probabilities and temperature',
    izrisi(el) {
      const id = uid('z');
      const osnova = [['carpet', 0.45], ['chair', 0.20], ['tree', 0.12], ['other', 0.23]];
      el.innerHTML = `<div class="poskus"><p>The values are made up, as in the lecture example. Temperature changes how pronounced the differences between probabilities are before the model chooses a continuation. The model weights stay the same.</p>
        <p class="izid-velik">The kitten sits on the <span id="${id}-n">…</span></p>
        <label for="${id}-t" style="max-width:24rem">Temperature: <span id="${id}-tv">1.0</span><input type="range" id="${id}-t" min="0.2" max="2" step="0.1" value="1"></label>
        <div class="stolpci" id="${id}-s"></div>
        <div class="vrsta-gumbov"><button type="button" class="gumb" id="${id}-v">Sample a continuation</button><button type="button" class="gumb drugotni" id="${id}-x">Clear</button></div>
        <p id="${id}-h" role="status">No sampling yet.</p></div>`;
      const q = s => el.querySelector('#' + id + s);
      let zgod = [];
      const verj = () => { const T = Number(q('-t').value); const w = osnova.map(([, p]) => Math.pow(p, 1 / T)); const s = w.reduce((a, b) => a + b, 0); return w.map(x => x / s); };
      const izris = () => {
        const v = verj(); q('-tv').textContent = st(q('-t').value, 1);
        q('-s').innerHTML = osnova.map(([b], i) => `<div class="stolpec"><span>${b}</span><span class="trak" aria-hidden="true"><span style="width:${(v[i] * 100).toFixed(1)}%"></span></span><b>${st(v[i] * 100, 0)}%</b></div>`).join('');
      };
      q('-t').addEventListener('input', izris);
      q('-v').addEventListener('click', () => {
        const v = verj(); let r = Math.random(), i = 0; while (i < v.length - 1 && r > v[i]) { r -= v[i]; i++; }
        const b = osnova[i][0]; q('-n').textContent = b === 'other' ? '(another continuation)' : b; zgod.push(b);
        const c = osnova.map(([x]) => `${x} ${zgod.filter(y => y === x).length}`).join(', ');
        q('-h').textContent = `Chosen: ${b}. After ${zgod.length} samples: ${c}.`;
      });
      q('-x').addEventListener('click', () => { zgod = []; q('-n').textContent = '…'; q('-h').textContent = 'No sampling yet.'; });
      izris();
    }
  };

  /* 8 · Digital audio (P08) */
  P.zvok = {
    naslov: 'sample rate, bit depth and amount of data',
    izrisi(el) {
      const id = uid('a');
      el.innerHTML = `<div class="poskus"><p>The calculation applies to uncompressed audio (PCM). A higher setting does not remove echo and does not fix unintelligible speech.</p>
        <div class="polja">
          <label>Sample rate<select id="${id}-f"><option value="8000">8 kHz</option><option value="16000">16 kHz</option><option value="22050">22.05 kHz</option><option value="44100" selected>44.1 kHz (CD)</option><option value="48000">48 kHz</option></select></label>
          <label>Bit depth<select id="${id}-b"><option value="8">8 bits</option><option value="16" selected>16 bits</option><option value="24">24 bits</option></select></label>
          <label>Channels<select id="${id}-k"><option value="1">1 (mono)</option><option value="2" selected>2 (stereo)</option></select></label>
          <label>Duration (s)<input type="number" id="${id}-t" min="1" max="3600" value="60"></label>
        </div><div id="${id}-iz" role="status" aria-live="polite"></div></div>`;
      const q = s => el.querySelector('#' + id + s);
      const izris = () => {
        const f = +q('-f').value, b = +q('-b').value, k = +q('-k').value, t = Math.max(1, Math.min(3600, +q('-t').value || 60));
        const bps = f * b * k, mb = bps * t / 8 / 1e6;
        q('-iz').innerHTML = `<p class="izid-velik">${bps.toLocaleString('en-GB')} bit/s</p>
          <ul><li>Levels per sample: 2<sup>${b}</sup> = ${(2 ** b).toLocaleString('en-GB')}</li>
          <li>Highest frequency the sampling can preserve: below ${(f / 2).toLocaleString('en-GB')} Hz (half the sample rate)</li>
          <li>Size of a ${t} s recording without compression: about ${st(mb, 1)} MB</li></ul>
          <p>We calculate ${f.toLocaleString('en-GB')} × ${b} × ${k} = ${bps.toLocaleString('en-GB')} bits per second.</p>`;
      };
      el.querySelectorAll('select, input').forEach(i => i.addEventListener('change', izris)); izris();
    }
  };

  /* 9 · Text spacing (WCAG 1.4.12) */
  P.razmiki = {
    naslov: 'text spacing test',
    izrisi(el) {
      const id = uid('r');
      el.innerHTML = `<div class="poskus"><p>The test sets line height to 1.5, spacing after paragraphs to 2 times, letter spacing to 0.12 and word spacing to 0.16 times the font size. Watch whether the content stays visible and usable.</p>
        <div class="vrsta-gumbov"><button type="button" class="gumb" id="${id}-g" aria-pressed="false">Turn on the spacing test</button>
        <label class="kljukica"><input type="checkbox" id="${id}-o"> The instruction box has a fixed height</label></div>
        <div class="vzorec razmiki-vzorec" id="${id}-v"><div id="${id}-p"><p><strong>Your task:</strong> choose the symbol that means muted sound. Then press the Submit button.</p><p>If you are not sure, compare the two speaker symbols.</p></div></div>
        <p id="${id}-st" role="status"></p></div>`;
      const q = s => el.querySelector('#' + id + s);
      const izris = () => {
        const vk = q('-g').getAttribute('aria-pressed') === 'true', om = q('-o').checked;
        q('-v').classList.toggle('vkljuceno', vk); q('-p').classList.toggle('omejeno', om);
        q('-g').textContent = vk ? 'Turn off the spacing test' : 'Turn on the spacing test';
        const p = q('-p'); const odrezano = om && p.scrollHeight > p.clientHeight + 2;
        q('-st').textContent = odrezano ? 'Part of the instruction is cut off: a box with a fixed height cannot accommodate larger spacing. This would be a barrier under criterion 1.4.12.' : (vk ? 'Spacing is increased; the content is fully visible.' : 'The original appearance is shown.');
      };
      q('-g').addEventListener('click', () => { q('-g').setAttribute('aria-pressed', String(q('-g').getAttribute('aria-pressed') !== 'true')); izris(); });
      q('-o').addEventListener('change', izris); izris();
    }
  };

  /* 10 · Word error rate (P09, stations) */
  function besede(t) { return t.toLowerCase().replace(/[.,;:!?»«"“”()–-]/g, ' ').split(/\s+/).filter(Boolean); }
  function poravnaj(r, h) {
    const d = Array.from({ length: r.length + 1 }, (_, i) => [i, ...Array(h.length).fill(0)]);
    for (let j = 1; j <= h.length; j++) d[0][j] = j;
    for (let i = 1; i <= r.length; i++) for (let j = 1; j <= h.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (r[i - 1] === h[j - 1] ? 0 : 1));
    const ops = []; let i = r.length, j = h.length;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (r[i - 1] === h[j - 1] ? 0 : 1)) { ops.unshift(r[i - 1] === h[j - 1] ? ['=', h[j - 1]] : ['z', h[j - 1], r[i - 1]]); i--; j--; }
      else if (i > 0 && d[i][j] === d[i - 1][j] + 1) { ops.unshift(['i', r[i - 1]]); i--; }
      else { ops.unshift(['d', h[j - 1]]); j--; }
    }
    return { napake: d[r.length][h.length], n: r.length, ops };
  }
  P.wer = {
    naslov: 'compare recognised text with the original',
    izrisi(el) {
      const id = uid('w');
      el.innerHTML = `<div class="poskus"><p>Word error rate (WER) counts substituted, deleted and inserted words relative to the original. Punctuation and capital letters are not counted.</p>
        <div class="polja"><label>Original<textarea id="${id}-r">The sand has not dissolved.</textarea></label><label>Recognised text<textarea id="${id}-h">The sand has now dissolved.</textarea></label></div>
        <div class="vrsta-gumbov"><button type="button" class="gumb" id="${id}-g">Compare</button></div><div id="${id}-iz" role="status" aria-live="polite"></div></div>`;
      const q = s => el.querySelector('#' + id + s);
      const izris = () => {
        const r = besede(q('-r').value), h = besede(q('-h').value);
        if (!r.length || !h.length) { q('-iz').innerHTML = '<p class="ne">Enter both texts.</p>'; return; }
        const w = poravnaj(r, h), p = Math.round(100 * w.napake / w.n);
        q('-iz').innerHTML = `<p class="izid-velik">WER ${p}%</p><p>Errors: ${w.napake} of ${w.n} words in the original.</p>
          <p class="wer-razlika">${w.ops.map(o => o[0] === '=' ? esc(o[1]) : o[0] === 'z' ? `<span class="z" title="substitution for ${esc(o[2])}">${esc(o[1])}<span class="sr-only"> (substitution for ${esc(o[2])})</span></span>` : o[0] === 'i' ? `<span class="i">${esc(o[1])}<span class="sr-only"> (deleted)</span></span>` : `<span class="d">${esc(o[1])}<span class="sr-only"> (inserted)</span></span>`).join(' ')}</p>
          <p>A single substituted word can reverse the meaning of an observation, so besides the rate we always check whether the meaning is preserved.</p>`;
      };
      q('-g').addEventListener('click', izris); izris();
    }
  };

  /* 11 · Event, state, rule, response (P07) */
  const IKONE = {
    glasnost: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 19h8l10-8v26l-10-8H8z"/><path d="M32 18a8 8 0 0 1 0 12M36 13a14 14 0 0 1 0 22"/></svg>',
    zvocnik: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 19h8l10-8v26l-10-8H8z"/></svg>',
    utisano: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 19h8l10-8v26l-10-8H8z"/><path d="m32 18 10 12M42 18 32 30"/></svg>'
  };
  P.enaloga = {
    naslov: 'same press, different response',
    izrisi(el) {
      const id = uid('e');
      el.innerHTML = `<div class="poskus"><p><strong>Task:</strong> choose the symbol that means sound off, then press Check. Try four paths: Check without a choice, wrong twice, double press during processing, and the correct choice. Watch the state and the log.</p>
        <div class="simboli" role="group" aria-label="Symbols">${[['glasnost', 'volume'], ['zvocnik', 'speaker'], ['utisano', 'crossed-out speaker']].map(([k, n]) => `<button type="button" class="simbol" aria-pressed="false" data-s="${k}">${IKONE[k]}<span>${n}</span></button>`).join('')}</div>
        <div class="vrsta-gumbov"><button type="button" class="gumb" id="${id}-p">Check</button><button type="button" class="gumb drugotni" id="${id}-x">Start again</button></div>
        <div class="okvir primer" style="margin:0"><p id="${id}-o" role="status">Choose a symbol.</p></div>
        <p><strong>State:</strong> <span id="${id}-s"></span></p>
        <ul class="dnevnik" id="${id}-d" aria-label="Log of events and rules"></ul></div>`;
      const q = s => el.querySelector('#' + id + s);
      let st0 = { izbira: null, poskusi: 0, namig: 0, obdelava: false, resena: false };
      let s = { ...st0 };
      const imena = { glasnost: 'volume', zvocnik: 'speaker', utisano: 'crossed-out speaker' };
      const stanje = () => { q('-s').textContent = `choice: ${s.izbira ? imena[s.izbira] : 'none'}; valid attempts: ${s.poskusi}; hint level: ${s.namig}; processing: ${s.obdelava ? 'in progress' : 'no'}; solved: ${s.resena ? 'yes' : 'no'}`; };
      const log = (dogodek, pravilo) => { const li = document.createElement('li'); li.innerHTML = `<strong>${esc(dogodek)}</strong> → ${esc(pravilo)}`; q('-d').prepend(li); };
      el.querySelectorAll('.simbol').forEach(b => b.addEventListener('click', () => {
        if (s.resena) return;
        el.querySelectorAll('.simbol').forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true');
        s.izbira = b.dataset.s; log('Choice changed', `state: choice = ${imena[s.izbira]}; not counted as an attempt`); stanje();
      }));
      q('-p').addEventListener('click', () => {
        if (s.obdelava) { log('Check pressed during processing', 'duplicate submission; not counted and the response is not skipped'); return; }
        if (s.resena) { log('Check pressed after solving', 'the task is solved; the response stays'); return; }
        if (!s.izbira) { q('-o').textContent = 'Choose a symbol first.'; log('Check pressed without a choice', 'empty submission; attempts stay at ' + s.poskusi); stanje(); return; }
        s.obdelava = true; q('-o').textContent = 'Checking the answer …'; stanje(); log('Check pressed', 'input received; processing');
        setTimeout(() => {
          s.obdelava = false; s.poskusi++;
          if (s.izbira === 'utisano') { s.resena = true; q('-o').textContent = 'Correct. The sound is off when the speaker is crossed out. As evidence of understanding, a new example would follow now, for example the icon in the computer taskbar.'; log('Valid submission: correct', 'confirmation with a reason; offer a new example'); }
          else if (s.namig === 0) { s.namig = 1; q('-o').textContent = `That is the ${imena[s.izbira]}. Sound off is shown by a crossed-out speaker. Find it.`; log('Valid submission: wrong (1)', 'correctness and reason; direct attention to the cross'); }
          else { s.namig = 2; q('-o').textContent = 'Compare: with a speaker without lines the sound works, with a crossed-out speaker it is off. Choose again.'; log(`Valid submission: wrong (${s.poskusi})`, 'higher hint level: comparing two symbols'); }
          stanje();
        }, 600);
      });
      q('-x').addEventListener('click', () => { s = { ...st0 }; el.querySelectorAll('.simbol').forEach(x => x.setAttribute('aria-pressed', 'false')); q('-o').textContent = 'Choose a symbol.'; q('-d').innerHTML = ''; stanje(); });
      stanje();
    }
  };

  /* 12 · Artificial neuron: weighted sum (P10–P11, chapter 3) */
  P.nevron = {
    naslov: 'how one weight changes the sum',
    izrisi(el) {
      const id = uid('n');
      el.innerHTML = `<div class="poskus">
        <p>The first input has the value 1 and the weight 0.8. Change only the second input or its weight. Before each change, predict whether the sum will be smaller, the same or larger.</p>
        <div class="polja">
          <label>Value of the second input<select id="${id}-x"><option value="1" selected>1</option><option value="0">0</option></select></label>
          <label>Weight of the second input<select id="${id}-w"><option value="-0.3" selected>−0.3</option><option value="0">0</option><option value="0.3">0.3</option></select></label>
        </div>
        <div class="nevron-shema" aria-hidden="true">
          <span class="nv">x₁ = 1</span><span class="nu">× 0.8</span>
          <span class="nv" id="${id}-xv">x₂ = 1</span><span class="nu" id="${id}-wv">× (−0.3)</span>
          <span class="ns">Σ</span>
        </div>
        <p class="izid" id="${id}-iz" role="status" aria-live="polite"></p>
        <p class="opomba">This is the weighted sum before any bias and activation function. The value is not a probability. Changing a weight by hand illustrates its effect; training would adjust the weights according to prediction errors.</p></div>`;
      const q = s => el.querySelector('#' + id + s);
      const f = n => Number(n).toLocaleString('en-GB', { maximumFractionDigits: 2 }).replace('-', '−');
      const izr = () => {
        const x = Number(q('-x').value), w = Number(q('-w').value), v = 0.8 + x * w;
        q('-xv').textContent = 'x₂ = ' + x; q('-wv').textContent = '× ' + (w < 0 ? '(' + f(w) + ')' : f(w));
        const op = x === 0 ? 'The second input is 0, so its contribution stays 0 whatever the weight.' : w < 0 ? 'A negative weight reduces the sum by 0.3.' : w > 0 ? 'A positive weight increases the sum by 0.3.' : 'A weight of 0 does not change the sum.';
        q('-iz').innerHTML = `<strong>1 × 0.8 + ${x} × ${w < 0 ? '(' + f(w) + ')' : f(w)} = ${f(v)}</strong>. ${op}`;
      };
      q('-x').addEventListener('change', izr); q('-w').addEventListener('change', izr); izr();
    }
  };

  /* 13 · Does the draft keep the class agreement? (P10–P11, chapter 8) */
  P.dogovor = {
    naslov: 'check all four combinations',
    izrisi(el) {
      const id = uid('d');
      el.innerHTML = `<div class="poskus">
        <p>Original class agreement: “On days when it is not raining we have PE on the playground, when it rains we have it in the gym. Whatever the weather, we may leave the classroom only when the teacher gives the signal.” Choose the circumstances and first predict the place and permission to leave yourself.</p>
        <div class="polja">
          <label>Weather<select id="${id}-v"><option value="oblacno" selected>cloudy, not raining</option><option value="soncno">sunny</option><option value="dez">raining</option></select></label>
          <label>Teacher’s signal<select id="${id}-z"><option value="ne" selected>not given yet</option><option value="da">given</option></select></label>
        </div>
        <div class="tabela-ovoj" tabindex="0" role="region" aria-label="Comparison of the three versions"><table class="primerjava-dogovor">
          <caption>What follows from each version in the chosen circumstances</caption>
          <thead><tr><th scope="col">Version</th><th scope="col">Place for PE</th><th scope="col">May we leave?</th></tr></thead>
          <tbody id="${id}-t"></tbody></table></div>
        <p class="izid" id="${id}-iz" role="status" aria-live="polite"></p></div>`;
      const q = s => el.querySelector('#' + id + s);
      const izr = () => {
        const v = q('-v').value, znak = q('-z').value === 'da';
        const izv = { p: v === 'dez' ? 'gym' : 'playground', o: znak ? 'yes' : 'no, we wait for the signal' };
        const osn = { p: v === 'dez' ? 'gym' : v === 'soncno' ? 'playground' : 'no instruction', o: 'unclear: does “go” mean leave now?' };
        const pop = { p: v === 'dez' ? 'gym' : 'playground', o: znak ? 'yes' : 'no, we wait for the signal' };
        const vr = (ime, r, ref) => `<tr><th scope="row">${ime}</th><td class="${r.p === ref.p ? 'ok' : 'ne'}">${r.p}</td><td class="${r.o === ref.o ? 'ok' : 'ne'}">${r.o}</td></tr>`;
        q('-t').innerHTML = vr('Original agreement', izv, izv) + vr('Draft with an error', osn, izv) + vr('Corrected version', pop, izv);
        const raz = [osn.p !== izv.p ? 'place' : '', osn.o !== izv.o ? 'leaving' : ''].filter(Boolean);
        q('-iz').textContent = raz.length ? `The draft differs from the original in: ${raz.join(' and ')}. The corrected version matches in both decisions.` : 'All three versions match.';
      };
      q('-v').addEventListener('change', izr); q('-z').addEventListener('change', izr); izr();
    }
  };

  window.POSKUSI = P;
})();
