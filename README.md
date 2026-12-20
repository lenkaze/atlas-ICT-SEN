# atlasICT for SEN

An atlas of the course **ICT in the Education of Persons with Special Needs** (University of Ljubljana, Faculty of Education, 2nd year of Special and Rehabilitation Pedagogy). This is the English edition for exchange students (Erasmus+). The content of lectures P01–P11 is shown as a zoomable map: lecture › group › concept.

- **A map with three levels.** Ten lectures in a ring (P01–P10, clockwise), the groups of the chosen lecture around it, and the concepts around a group. Zoom in on a level by clicking it or with the mouse wheel; turning the wheel back or pressing Esc takes you one step back.
- **A side summary** for each level: description, progress, a list of lectures, groups or concepts (available to keyboard and screen reader users), an “Open the next unexplored concept” button and links to the materials.
- **266 concepts** with a definition, explanation, example, common pitfall, a graph of connections and a source; **56 illustrations** (SVG with a text description) for 72 concepts.
- **17 concepts with an experiment (▶)**, for example text contrast, the scanning path, a neuron’s weighted sum, temperature in token sampling, checking a class agreement.
- 8 learning paths with a quiz, a concept quiz, an index with abbreviations, search with suggestions, and fictional case studies.
- The extended guides and other materials in the `gradiva/` folder are in Slovenian and always open in a new tab.

The design follows the visual identity of the University of Ljubljana: anthracite grey (#58595B) for text, UL red (#E03127) for accents, the secondary palette for the lecture colours, and the Univerza Sans typeface (if installed) with Arial as the fallback.

The atlas is a static site with no external libraries, fonts, cookies or analytics. Progress and display settings stay in the user’s browser.

## Relation to the Slovenian edition

The English edition uses the same structure, concept codes (e.g. P06-E1) and program code as the Slovenian *atlasIKT za OPP*. Internal identifiers in the code and data (file names, concept ids such as `kontrast-besedila`) stay in Slovenian so that the two editions can be maintained side by side. Only the displayed text, the routes and the storage key differ:

| | Slovenian edition | English edition |
|---|---|---|
| Concept | `#/pojem/id` | `#/concept/id` |
| Lecture or group | `#/poglavje/p06/E` | `#/lecture/p06/E` |
| Pages | `#/poti`, `#/kviz`, `#/kazalo`, `#/liki`, `#/o-atlasu` | `#/paths`, `#/quiz`, `#/index`, `#/cases`, `#/about` |
| Browser storage | `atlas-ikt-opp.v1` | `atlas-ict-sen.v1` |
| Single file | `atlasIKT-za-OPP.html` | `atlasICT-for-SEN.html` |

## Publishing on GitHub Pages

1. On GitHub, create a new repository, e.g. `atlas-ICT-SEN` (public, so that students can open it without signing in).
2. Upload the whole content of this folder (*Add file › Upload files* or `git push`). The `.nojekyll` file must be in the root; uploads in the browser sometimes skip it because its name starts with a dot.
3. In the repository, open *Settings › Pages*. Under *Build and deployment* choose *Deploy from a branch*, branch `main`, folder `/ (root)`, and save.
4. After a minute or two the atlas is available at `https://<username>.github.io/atlas-ICT-SEN/`.

Links to individual concepts can be shared, e.g. `…/atlas-ICT-SEN/#/concept/kontrast-besedila` or `…/#/lecture/p06`.

## A single file for Moodle

`atlasICT-for-SEN.html` contains the whole atlas in one file and also works without a server. Add it to Moodle as a file (do not paste the code into the editor, because it may remove the scripts). Links to the extended guides work when the file is in the same folder as the `gradiva/` folder.

After every change to the data, create the file again:

```
python3 orodja/zdruzi.py
```

## Structure

```
index.html            page skeleton
assets/atlas.css      design following the UL visual identity, themes (light, dark, high contrast)
assets/atlas.js       zoomable map, summaries, concept window, paths, quiz, index, search
assets/poskusi.js     experiments (▶)
data/poglavja.js      lectures, groups, objectives, links to materials
data/p01.js … p10.js  concepts of each lecture
data/poti.js          learning paths, case studies and the text of the About page
data/slike.js         concept illustrations (SVG)
gradiva/              extended guides, exercises and apps of the lectures (in Slovenian)
orodja/preveri.js     data check
orodja/zdruzi.py      builds the single file
```

## Editing the content

Each concept is a record in `data/pNN.js`:

```js
{
  id: 'kontrast-besedila',        // unique id, used in links
  p: 'p06', s: 'E',               // lecture and group from data/poglavja.js
  t: 'Text contrast',             // name of the concept
  aka: ['1.4.3', '1.4.6'],        // abbreviations and synonyms (search, index)
  d: 'Short definition …',        // also used in the quiz
  r: ['Explanation, paragraph 1', 'paragraph 2'],
  pr: 'Example from the lecture',
  past: 'Common misconception',
  rel: ['netekstovni-kontrast'],  // related concepts (backlinks are created automatically)
  vir: 'P06, chapter 5',
  lit: [{ t: 'Title of the source', u: 'https://…' }],
  poskus: 'kontrast',             // optional: experiment from assets/poskusi.js
  globlje: true                   // optional: “going deeper” mark
}
```

In the text you can use `**bold**`, `*italic*` and a link to another concept `[text](#/concept/id)`. The code of a concept (e.g. P06-E1) is assigned automatically from its order within the group.

### Group description and illustration

Groups are in `data/poglavja.js` (`{ id: 'E', naslov: '…', opis: '…' }`); the description is shown in the side summary. Add an illustration in `data/slike.js` under the concept id:

```js
S['kontrast-besedila'] = {
  vb: '0 0 480 190',          // viewBox
  opis: 'Text description of the image for screen readers.',
  napis: 'Caption under the image.',
  svg: '…'                    // SVG content; colours with the classes b0–b8, o1/o3/o7, siva, ploskev, poud
};
```

The lecture colours are set in `assets/atlas.js` (the `PALETA` list) or with the `barva` field of a lecture.

Check the data before publishing (requires Node.js):

```
node orodja/preveri.js
```

The script reports duplicate ids, missing fields, links to concepts that do not exist and leftover Slovenian routes.

## Accessibility

The atlas follows WCAG 2.2 AA. The map is a visual overview; all its targets can also be reached through the lists in the side summary. The atlas includes keyboard operation, visible focus, semantic headings and landmarks, focus management on page changes, text labels alongside colours, reflow down to 320 CSS px, and support for reduced motion and forced colours. In *Display settings* users can enlarge text up to 200% (the layout adapts automatically), choose dark or high-contrast colours and wider spacing, and turn off animations. An automated check with axe-core reports no violations; the only exception is the sample in the contrast experiment, which intentionally shows a low-contrast combination. An automated check is no substitute for testing with a screen reader and with users.

## Licence

Atlas content: CC BY-NC-SA 4.0. Program code (`assets/`, `orodja/`): MIT. The materials in the `gradiva/` folder are subject to the licences stated in them. Details in [LICENSE.md](LICENSE.md).

Lectures and extended guides: Assist. Prof. Alenka Žerovnik, PhD, University of Ljubljana, Faculty of Education.
