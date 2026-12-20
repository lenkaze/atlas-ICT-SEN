/* Learning paths, fictional case studies and the text of the About page. */
window.ATLAS.poti.push(
  {
    id: 'od-pritiska-do-dokaza', naslov: 'From a press to evidence',
    opis: 'We follow Luka from pressing a switch to a checked conclusion about support: where the barrier arises, how we find it and what we may conclude from a trial.',
    vprasanje: 'How do I separate a system error from the pupil’s knowledge, and when do I have enough evidence for the next decision?',
    koraki: ['vhod', 'namera-dogodek-odziv', 'nastavitve-stikala', 'veriga-dostopa', 'detektiv-poti', 'nadzorovan-preizkus', 'linearno-pregledovanje', 'vrsticno-stolpcno', 'delez-samostojnih', 'omejen-sklep']
  },
  {
    id: 'cilj-dostop-dokaz', naslov: 'Objective, access and evidence',
    opis: 'The common thread of the course: what the technology does, whether the pupil can use it and what they show with it about their knowledge.',
    vprasanje: 'What will the pupil do themselves, and how will I recognise that they understand?',
    koraki: ['tri-ravni', 'funkcija-dostop-dosezek', 'miselno-delo', 'dostop-vsebinska-pomoc', 'umikanje-pomoci', 'kdo-odloca', 'ucni-cilj', 'dokaz-ucenja', 'miselna-skladnost', 'prenos']
  },
  {
    id: 'dostopno-e-gradivo', naslov: 'Accessible e-material: from barrier to evidence',
    opis: 'Redesigning Luka’s online task, in which he scored 0 out of 3: designing for variability, WCAG criteria, fixes and evidence that they work.',
    vprasanje: 'Does the fix preserve the learning objective, and how will I show that it works?',
    koraki: ['kaj-meri-rezultat', 'ovira-odnos', 'udl', 'wcag', 'pomenska-struktura', 'besedilna-alternativa', 'kontrast-besedila', 'barva-ni-edina', 'tipkovnica', 'vlecenje', 'casovna-omejitev', 'preverjevalnik', 'dokaz-popravka', 'dnevnik-pregleda']
  },
  {
    id: 'smem-uporabiti', naslov: 'May I use this picture?',
    opis: 'Luka’s picture list A–F: from describing the act, through the legal basis, to the licence, the attribution and the record of sources.',
    vprasanje: 'Which act do I intend, for which audience, and which basis covers it?',
    koraki: ['najprej-dejanje', 'avtorsko-delo', 'avtor-imetnik-primerek', 'stiri-poti', 'neposredno-poucevanje', 'elektronsko-poucevanje', 'dostopni-format', 'licence-cc', 'zbirka-predelava', 'tasl', 'evidenca-virov']
  },
  {
    id: 'video-ki-uci', naslov: 'A video that teaches and is accessible',
    opis: 'We redesign Luka’s video instruction with its six barriers using Mayer’s principles, then add alternatives and test it in the player.',
    vprasanje: 'Is the instruction understandable without sound, without the picture and at the pupil’s own pace?',
    koraki: ['vecpredstavnostno-ucenje', 'ctml', 'koherenca', 'prostorska-bliznja', 'casovna-bliznja', 'segmentiranje', 'predhodno-ucenje', 'redundanca', 'podnapisi', 'zvocni-opis', 'opisni-prepis', 'predvajalnik', 'preizkus-mesto-uporabe', 'zgodboris']
  },
  {
    id: 'povratna-informacija', naslov: 'Feedback that guides',
    opis: 'From the rules of a responsive task, through usage data, to a response with a reason, a hint and a new example.',
    vprasanje: 'What do I know after the pupil’s correct answer, and what helps them take the next step?',
    koraki: ['dogodek-stanje-pravilo', 'veljaven-poskus', 'icap', 'podatek-o-uporabi', 'hattie-timperley', 'kr-kcr-ef', 'pravilnost-razlog-korak', 'dostopna-povratna', 'stopnjevanje-namigov', 'ponovni-poskus']
  },
  {
    id: 'pretvorbe', naslov: 'Conversions: text, speech and image',
    opis: 'TTS, screen reader, dictation and OCR: what each conversion does, where it goes wrong and how we check that the meaning is preserved.',
    vprasanje: 'Is the result of the conversion faithful in content, and can the pupil use it?',
    koraki: ['besedilo-slika-besedila', 'tts', 'bralnik-zaslona', 'stt', 'ocr', 'wer', 'samodejni-podnapisi']
  },
  {
    id: 'ui-pri-pouku', naslov: 'Using AI responsibly in teaching',
    opis: 'How an AI system works, where it goes wrong, how I compose a prompt without personal data and how I separate success with assistance from independent knowledge.',
    vprasanje: 'What must I check before I use an AI draft with a pupil?',
    koraki: ['sistem-ui', 'strojno-ucenje', 'pretirano-prilagajanje', 'llm', 'verjetnost-naslednjega', 'izmisljanje', 'pristranskost', 'detektorji-ui', 'pet-sestavin-poziva', 'osebni-podatki-poziv', 'preverjanje-osnutka', 'uspeh-ob-pomoci', 'dostopna-aplikacija']
  }
);

window.ATLAS.primeri.push(
  { skupina: 'The common thread of the lectures', ime: 'Luka', kje: 'P02–P09 (lectures and extended guides)',
    opis: 'Uses a tablet with a switch and scanning; knows symbols, does not read. He is learning to check on his own why there is no sound on the tablet (volume, mute, speaker). With him we meet the path of an event (P02), competence and fading support (P03), the picture list A–F (P04), the video with six barriers (P05), the online task with 0 out of 3 points (P06), the response after three choices (P07), the pause in the video (P08) and the comparison of methods A and B (P09).',
    pojmi: ['namera-dogodek-odziv', 'umikanje-pomoci', 'evidenca-virov', 'snemalna-knjiga', 'kaj-meri-rezultat', 'interaktivnost', 'predvajalnik', 'delez-samostojnih'] },
  { skupina: 'A class with four routes of access (P06, P08)', ime: 'Ana', kje: 'P06, P08',
    opis: 'Uses text and display zoom at 400%. We check whether, after zooming, she still sees the whole instruction, reaches the button, and whether the captions are cut off.',
    pojmi: ['povecava-preoblikovanje', 'razmiki-besedila', 'predvajalnik', 'vzgani-podnapisi'] },
  { skupina: 'A class with four routes of access (P06, P08)', ime: 'Tim', kje: 'P06, P08',
    opis: 'Uses a screen reader and a braille display. He needs the meaning of a picture, headings, names of controls and, in a video, a description of the essential visual information.',
    pojmi: ['pomenska-struktura', 'besedilna-alternativa', 'ime-vloga-stanje', 'zvocni-opis'] },
  { skupina: 'A class with four routes of access (P06, P08)', ime: 'Nejc', kje: 'P06',
    opis: 'Reads more slowly and does not distinguish red and green. We check whether he understands the result without distinguishing colours and whether he has enough time.',
    pojmi: ['barva-ni-edina', 'casovna-omejitev', 'kontrast-besedila'] },
  { skupina: 'A class with four routes of access (P06, P08)', ime: 'Maja', kje: 'P08',
    opis: 'Needs a written record of speech and important sounds. The caption [beep] tells her that a sound was heard; we also check her comprehension of written Slovenian.',
    pojmi: ['podnapisi', 'samodejni-podnapisi', 'dve-poti'] },
  { skupina: 'P09: accessible exercise', ime: 'Tina', kje: 'P09, exam example on page 35',
    opis: 'Explains an observation from a science experiment well orally, but gets tired with longer typing. We try dictation and her own correction of the text, in silence and during a conversation.',
    pojmi: ['stt', 'wer', 'uporabnost-opuscanje', 'sett'] },
  { skupina: 'P09: accessible exercise', ime: 'Ema', kje: 'P09',
    opis: 'Listens to a highlighted paragraph with TTS, but cannot find the “Procedure” section and the “Send” button on her own. We separate reading the content from navigating and operating.',
    pojmi: ['tts', 'bralnik-zaslona', 'ime-vloga-stanje'] },
  { skupina: 'P09: app “Assistive technology in practice”', ime: 'Nika', kje: 'Grade 4, communication',
    opis: 'Shows interest with gestures and gaze; her speech is not always understandable to her conversation partners. Adults ask her yes/no questions; she wants to share her own idea and also to say when she disagrees.',
    pojmi: ['aak', 'komunikacijski-partner', 'ujemanje-lastnosti'] },
  { skupina: 'P09: app “Assistive technology in practice”', ime: 'Luka (writing an explanation)', kje: 'Grade 6, expression and writing',
    opis: 'Another fictional case with the same name: he explains the water cycle well orally, but gets tired with longer handwriting. He wants the explanation to be his own. The classroom is noisy, the home connection unreliable.',
    pojmi: ['stt', 'lokalno-oblak', 'kdo-odloca'] },
  { skupina: 'P09: app “Assistive technology in practice”', ime: 'Eva', kje: 'Grade 5, access to text',
    opis: 'Reads a long text about food webs slowly, while the subject task requires her to compare the relationships between organisms. Access to the content does not prove the development of all reading skills.',
    pojmi: ['tts', 'udl', 'besedilo-slika-besedila'] },
  { skupina: 'P09: app “Assistive technology in practice”', ime: 'Vid', kje: 'Grade 7, listening and conversation',
    opis: 'Uses agreed hearing support. Sound transmission suits him during the teacher’s explanation, but in a group discussion he loses track of who suggested what.',
    pojmi: ['podnapisi', 'samodejni-podnapisi', 'veriga-dostopa'] },
  { skupina: 'P09: app “Assistive technology in practice”', ime: 'Sara', kje: 'Grade 8, digital accessibility',
    opis: 'Uses a screen reader and a keyboard. The new worksheet is a photo of a page with a table and a chart in a PDF: she does not need different content, but a file she can navigate.',
    pojmi: ['dostopni-dokumenti', 'ocr', 'pretvorba-preimenovanje', 'bralnik-zaslona'] },
  { skupina: 'P09: app “Assistive technology in practice”', ime: 'Nejc (steps of a task)', kje: 'Grade 3, organising an activity',
    opis: 'Another fictional case with the same name: in a five-step task he gets lost after an interruption; several reminders on the tablet distract him. A simple device can be a justified choice.',
    pojmi: ['koherenca', 'podporna-tehnologija'] },
  { skupina: 'P09: app “Assistive technology in practice”', ime: 'Tia', kje: 'Grade 5, physical access',
    opis: 'In an experiment with a circuit she wants to trigger a safe demonstration element herself. She reliably performs an agreed movement but often misses a small button; the height of the table does not suit her.',
    pojmi: ['stikalo', 'velikost-cilja', 'kdo-odloca'] },
  { skupina: 'P09: app “Assistive technology in practice”', ime: 'Amir', kje: 'Grade 6, transition and continuity',
    opis: 'Uses electronic communication support with key words in Slovenian and his home language, and is moving to subject teaching.',
    pojmi: ['prehod-okolij', 'ujemanje-lastnosti', 'aak'] },
  { skupina: 'P10–P11: artificial intelligence', ime: 'A pupil and PE', kje: 'Exercise “Where do we have PE today?”',
    opis: 'Understands short sentences, knows the symbols for both places and uses the keyboard. In the simplification GenAI changes the condition “if it rains”, and the response to an error immediately opens a new example.',
    pojmi: ['preverjanje-osnutka', 'pet-sestavin-poziva', 'dostopna-povratna'] },
  { skupina: 'P10–P11: artificial intelligence', ime: 'A pupil and the timetable', kje: 'Exercise “From a prompt to testing a learning timetable”',
    opis: 'With the timetable “reading, snack, drawing” she chooses the activity after the snack. She knows the words and symbols and can use the keyboard; dragging cards is hard for her.',
    pojmi: ['dostopna-aplikacija', 'preizkus-aplikacije', 'osebni-podatki-poziv'] }
);

window.ATLAS.oAtlasu = `
<h1 tabindex="-1">About the atlas</h1>
<p>atlasICT for SEN is an overview of the course <strong>ICT in the Education of Persons with Special Needs</strong> for second-year students of Special and Rehabilitation Pedagogy at the Faculty of Education, University of Ljubljana. This English edition is intended for exchange students (Erasmus+). The concepts from lectures P01–P10 are arranged as a map: lecture, group, concept.</p>
<h2>How to use it</h2>
<ul>
<li>The <strong>map</strong> has three levels: ten lectures in a ring (from P01 to P10 clockwise), the concept groups around the chosen lecture, and the concepts around the chosen group. Zoom in on a lecture or group by clicking it or by turning the mouse wheel over it; turning the wheel back or pressing Esc takes you one step back.</li>
<li>The <strong>side summary</strong> describes the chosen level, shows your progress and lists all lectures, groups or concepts as links. With it you can also move around the atlas with the keyboard or a screen reader.</li>
<li>A <strong>concept</strong> opens in a window above the map: definition, explanation, an illustration where it helps, an example from the lectures, a common pitfall, links to related concepts and the source in the course materials. The ‹ and › buttons take you through the concepts in lecture order.</li>
<li>The <strong>code</strong> of a concept, for example P06-E1, shows its position: lecture, group and order within the group. The codes and the lecture structure are the same as in the Slovenian edition.</li>
<li>The <strong>▶</strong> mark means an experiment in which you change something and observe the effect, for example a contrast ratio, a scanning path, a neuron’s weighted sum or next-token probabilities. A tick <strong>✓</strong> marks concepts you have already opened; a dashed circle marks <strong>going deeper</strong> topics from the lecture appendices.</li>
<li><strong>Learning paths</strong> link concepts from several lectures into a sequence that ends with a short quiz. The <strong>quiz</strong> shows the description of a concept and offers four options; the result is not saved and is not a grade.</li>
<li>The <strong>index</strong> and <strong>search</strong> also include abbreviations and synonyms, such as AAC, TTS, CC or 1.4.3. Extended guides and other materials open in a new tab.</li>
</ul>
<h2>Language of the materials</h2>
<p>The atlas text is in English. The lectures, extended guides, exercises and study literature it links to are in Slovenian; source references (“P09, extended guide, chapter 6 (PDF, pp. 18–20)”) point to those Slovenian materials. Some examples refer to Slovenian conditions: the alphabet in the scanning grid, Slovenian speech technology, and Slovenian and EU legislation (for example the Copyright and Related Rights Act, ZASP, and the Placement of Children with Special Needs Act, ZUOPP-1). Where a Slovenian term or abbreviation is commonly used in the course, such as PINK for AAC, it is given among the synonyms.</p>
<p>The atlas summarises and connects the course content; it does not replace the lectures, extended guides and exercises linked from each lecture. Page references refer to the lecture materials. All pupils in the examples are fictional.</p>
<h2>Accessibility</h2>
<p>The atlas is designed to the WCAG 2.2 AA criteria: keyboard operation, visible focus, semantic headings, text labels alongside colours and no time limits. The map is a visual overview; everything on it can also be reached through the lists in the side summary. Illustrations have a text description. In <em>Display settings</em> you can enlarge the text, choose dark or high-contrast colours and wider spacing, and turn off animations. If you meet a barrier while using the atlas, please report it to the course lecturer.</p>
<h2>Visual identity</h2>
<p>The design follows the visual identity of the University of Ljubljana: text is in anthracite grey, UL red is the accent colour, and the lectures are coloured with the secondary palette of the UL visual identity. If the Univerza Sans typeface is installed on your computer, the atlas uses it; otherwise it falls back to Arial, as the visual identity guidelines specify.</p>
<h2>Privacy</h2>
<p>The atlas uses no cookies, analytics, sign-in or external fonts. The list of explored concepts and the display settings are stored only in your browser; you can delete them with the <em>Reset progress</em> button or by clearing your browser data. External links to sources open only when you choose them.</p>
<h2>Authorship and licence</h2>
<p>Lectures and extended guides: Assist. Prof. Alenka Žerovnik, PhD, University of Ljubljana, Faculty of Education. The atlas texts are summarised from the course lectures and extended guides; Claude (Anthropic) assisted in preparing the texts, the English translation and the programming of the atlas. The content of the atlas is available under the <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en" rel="noopener noreferrer">CC BY-NC-SA 4.0</a> licence, the program code under the MIT licence. Third-party sources linked from the atlas are subject to their own licences.</p>
<p>Suggested citation: Žerovnik, A. (2026). <em>atlasICT for SEN: an atlas of the course ICT in the Education of Persons with Special Needs</em> (English edition). University of Ljubljana, Faculty of Education.</p>
`;
