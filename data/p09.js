/* P09 · Assistive technology */
window.ATLAS.pojmi.push(
{
  id: 'podporna-tehnologija', p: 'p09', s: 'A', t: 'Assistive technology', aka: ['AT', 'PT'],
  d: 'Assistive products and the related systems and services that help a person maintain or improve their ability to carry out activities; in teaching we read its role from the connection between the pupil, the task and the barrier.',
  r: [
    'From the sentence “the pupil used a phone” we do not learn how much they did themselves: a classmate may have taken the photo, the teacher may have turned on reading aloud, or the pupil may have found the instruction, listened to it in parts and carried out all the steps on their own. The device is the same, but the pupil’s role is different. We explain the role of a device with a sentence that says which barrier the pupil overcame with it and what they then did on their own.',
    'The same phone can have an ordinary role in one task and an assistive role in another. Buying a device alone is not the whole support; a [system and a service](#/concept/pripomocek-sistem-storitev) are also needed.',
    'In Slovenia, a placement decision under ZUOPP-1 also includes adaptations of space and equipment and the use of adapted and assistive educational technology.'
  ],
  pr: 'In the experiment “What dissolves in water?” the pupil reads or listens to the instruction, carries out a step, records an observation and explains it to the group. First we determine at which action the barrier arises.',
  past: 'Equating support with a purchase or with physically handing over a device.',
  rel: ['pripomocek-sistem-storitev', 'dostop-do-naloge', 'veriga-dostopa', 'individualna-podpora', 'sett', 'zuopp'],
  vir: 'P09, extended guide, chapter 1 (PDF, pp. 2–7); Study literature L1',
  lit: [{ t: 'WHO (2024): Assistive technology', u: 'https://www.who.int/news-room/fact-sheets/detail/assistive-technology' }]
},
{
  id: 'pripomocek-sistem-storitev', p: 'p09', s: 'A', t: 'Device, system and service',
  aka: ['Support system', 'Support service', 'Assistive product'],
  d: 'Three layers of support: the device is a product or program; the system is the combination of devices, programs, settings and material that together make an action possible; the service is selection, set-up, training, help and maintenance.',
  r: [
    'For the pupil to listen to an instruction, all three must work. **Device**: a phone with a read-aloud function. **System**: the instruction is text the program can read, a Slovenian voice is selected, the pupil can reach the start, pause and repeat buttons; if the teacher sends only a photo of the worksheet, a text recognition step is also needed. **Service**: we choose the solution together with the pupil, teach them the functions and agree who helps when there is a problem and who looks after the equipment.',
    'When the voice does not speak, there are several possible explanations: whether the text can be selected, whether the right language is set, whether the pupil knows how to continue after a pause. Each question leads to a different measure; buying another device would leave some of the problems untouched.'
  ],
  pr: 'On a digital map, a pupil loses her starting point after zooming in. A service that helps her while leaving the choice of route to her: the teacher practises with her moving between the whole map and the zoomed section.',
  past: 'Replacing the device straight away when there is a problem, without checking the system and the service.',
  rel: ['podporna-tehnologija', 'veriga-dostopa', 'tts', 'zaslonsko-povecevalo'],
  vir: 'P09, extended guide, chapter 1 (PDF, pp. 2–7)',
  lit: [{ t: 'WHO (2024): Assistive technology', u: 'https://www.who.int/news-room/fact-sheets/detail/assistive-technology' }]
},
{
  id: 'dostop-do-naloge', p: 'p09', s: 'A', t: 'Access to the task and content hint',
  aka: ['Access to the task', 'Content hint'],
  d: 'Access to the task means that the pupil perceives the instruction, carries out the action and expresses the answer; a content hint directs them to the solution or reveals it, and so changes what the pupil shows on their own.',
  r: [
    'In an experiment in which the pupil compares salt and sand in water, we separate three steps: the **instruction** (reads, listens or follows pictures), the **performance** (compares the samples and records the observation) and the **explanation** (says, writes or communicates with symbols how the samples differ). If the pupil listens to the instruction, they still carry out the comparison themselves.',
    'If the recording already tells them what they will observe, they have received a content hint; we record when they got it. We judge whether help is appropriate for each objective separately: in a reading lesson where the objective is to work out a word from its letters, listening to the same word does not show how the pupil decodes it.'
  ],
  pr: 'Learning objective: “I explain the difference between the two samples.” Access: “I play the instruction and repeat it if needed.” Evidence: “I show the two observations and connect them with my explanation.”',
  past: 'Judging the same device to be suitable for all learning objectives, or counting every kind of help as access.',
  rel: ['dostop-vsebinska-pomoc', 'funkcija-dostop-dosezek', 'delez-samostojnih', 'podporna-tehnologija'],
  vir: 'P09, extended guide, chapter 1 (PDF, pp. 2–7)'
},
{
  id: 'veriga-dostopa', p: 'p09', s: 'A', t: 'Access chain',
  d: 'The path from the user’s action to the result, divided into links: input, connection, program, content and output; we look for the barrier in an individual link.',
  r: [
    'If the device does not support Slovenian, this is a finding in the program link. If the text in a PDF is only an image, the barrier is in the content, not in the reader. This breakdown continues the digital path detective from P02.'
  ],
  pr: 'TTS station: the phone reads “At 25 °C water evaporates faster, e.g. on a shelf.” How does it pronounce “°C” and “e.g.”? If a default voice for another language reads a Slovenian text, the barrier is in the program link (the voice language).',
  past: 'Attributing every barrier to the device or to the pupil.',
  rel: ['detektiv-poti', 'vloga-naprave', 'podporna-tehnologija'],
  vir: 'P09, part 01; stations in the simulator'
},
{
  id: 'vhodna-naprava-dogodek', p: 'p09', s: 'E', t: 'Input device and event', aka: ['HID', 'Press and release'],
  d: 'An input device (e.g. a switch that the computer sees as a keyboard or mouse) passes on events; every press triggers two events, press and release, each with its own time.',
  r: [
    'Depending on the settings, the program decides whether a press counts. Key auto-repeat while a key is held down is not a new intentional press.',
    'Three input devices are common in the classroom: a switch, an eye tracker and a keyboard with large keys.'
  ],
  pr: 'A switch connected as a keyboard sends a space; the app interprets it as “select”.',
  past: 'Equating an event with the user’s intention.',
  rel: ['namera-dogodek-odziv', 'nastavitve-stikala', 'dogodek-stanje-pravilo'],
  vir: 'P09, part 01 “From press to command”; simulator, tab 1'
},
{
  id: 'nastavitve-stikala', p: 'p09', s: 'E', t: 'Ignore repeat and hold duration', poskus: 'ponovitev',
  aka: ['Ignore Repeat', 'Hold Duration', 'Switch settings'],
  d: 'Two settings with which the program filters events: ignore repeat does not count a press that comes too soon after an accepted one; hold duration does not count a press that is too short.',
  r: [
    '**Ignore repeat** (e.g. 500 ms): if a new press starts sooner than the chosen time after the start of the last accepted press, the program ignores it. This removes an unintended double press, but we may also lose a wanted quick second selection, e.g. the first letter right after choosing a row. **Hold duration** (e.g. 300 ms): on release the program checks whether the switch was pressed long enough; a reliable short movement may then have no effect.',
    'In the event log, press and release are visible even for a press that does not count. There is no single time threshold that suits everyone: we change one setting, keep the other, and check whether the setting supports intentional selection.'
  ],
  pr: 'The first accepted press starts at 0 ms, the second at 360 ms and lasts 180 ms. With a repeat threshold of 500 ms the start is too early. With a threshold of 250 ms the start is fine, but with a required hold duration of 300 ms the press is too short. The two settings answer different questions.',
  past: 'Using a bigger switch as the solution to a problem that lies in the processing rule.',
  rel: ['namera-dogodek-odziv', 'vhodna-naprava-dogodek', 'os-aplikacija'],
  vir: 'P02, module 3; P09, extended guide, chapter 5 (PDF, pp. 17–20, 23)'
},
{
  id: 'stikalo', p: 'p09', s: 'E', t: 'The switch in the classroom', aka: ['Switch access'],
  d: 'An input device with one (or more) activation events, used in the classroom for cause and effect, playing a single message or making a selection.',
  r: [
    'Cause and effect: a press triggers an event (e.g. music); an intentional press can be relevant evidence if that is the objective. A single message: a communicator such as BIGmack plays a recorded message. Selection: with scanning the pupil chooses among several options.',
    'A research review (Roche et al., 2015; 18 studies) reported consistently positive findings for switch use; we still check the effect for the specific pupil.'
  ],
  pr: 'A pupil uses a switch to start a song; the objective is an intentional press. For a different objective (choosing between two messages) we need scanning and different evidence.',
  past: 'Counting the use of a switch as a lower level of competence.',
  rel: ['linearno-pregledovanje', 'ravni-digcomp', 'nastavitve-stikala'],
  vir: 'P09 v3, slide 7'
},
{
  id: 'sledenje-pogledu', p: 'p09', s: 'E', t: 'Eye tracking', aka: ['Eye gaze', 'Midas touch', 'Dwell time'],
  d: 'An alternative input in which a camera tracks gaze; a selection is usually triggered by holding the gaze (dwell time) or by another signal.',
  r: [
    'The “Midas touch” problem: if everything we look at triggered an action, the user would make selections unintentionally. That is why we set the dwell time and the size of targets. Individual testing, calibration and suitable positioning are needed; changes in position, light and fatigue affect performance.',
    'A small study (Borgestig et al., 2017; 10 children, no control group) reported 35 of 58 goals achieved after 9–10 months; we do not generalise the result.'
  ],
  pr: 'A pupil steers the pointer with head movements via a camera and often misses. We change only the lighting and compare wrong selections, duration and his description of the effort (P02, case 4).',
  past: 'Counting the equipment as a guarantee that it suits every task or user.',
  rel: ['vhodna-naprava-dogodek', 'velikost-cilja', 'nadzorovan-preizkus'],
  vir: 'P09 v3, slide 8'
},
{
  id: 'tts', p: 'p09', s: 'D', t: 'Text-to-speech', aka: ['TTS', 'Speech synthesis', 'Read aloud'],
  d: 'Converting digital text into synthesised speech; it makes it possible to listen to text that has a text layer.',
  r: [
    'We need a text layer, a suitable voice (language) and playback control: stop, repeat, choosing a paragraph, speed. TTS does not write down a dictated explanation and does not “read” an image without additional processing (OCR).',
    'In the conversion we check that the meaning is preserved, for example how units and abbreviations are pronounced. Examples of tools for Slovenian: Immersive Reader, eBralec. A meta-analysis (Wood et al., 2018; 22 studies) reported a small to moderate mean effect (d = 0.35) of reading with TTS support on reading comprehension.'
  ],
  pr: 'Eva reads long texts slowly; in a subject task with guided listening in segments she compares the relationships between organisms. Success with the content is not evidence of improved decoding, which she practises separately.',
  past: 'Confusing TTS with speech recognition, or equating listening with understanding.',
  rel: ['bralnik-zaslona', 'stt', 'funkcija-dostop-dosezek', 'glas'],
  vir: 'P01, “Function, access and effect”; P09, extended guide, chapter 4 (PDF, pp. 13–16)'
},
{
  id: 'zaslonsko-povecevalo', p: 'p09', s: 'B', t: 'Screen magnifier', aka: ['Magnifier', 'Screen magnification'],
  d: 'A program that enlarges the display of a selected part of the screen; with greater magnification the user can make out the letters more easily, but sees a smaller part of the page.',
  r: [
    'If text extends far beyond the visible area, the user has to go back to the start for every line. We check whether the lines reflow to the window width when zoomed and whether the user can still find the step number after scrolling.',
    'With maps and diagrams, an overview of the whole next to the enlarged section and an accessible button to return to the starting point help.'
  ],
  pr: 'The worksheet has the heading “Procedure”, numbered steps and a “Send” button. With the magnifier the pupil makes out the text of the second step, but after scrolling she no longer knows which step she is reading.',
  past: 'Counting more magnification as always better.',
  rel: ['povecava-preoblikovanje', 'bralnik-zaslona', 'pripomocek-sistem-storitev'],
  vir: 'P09, extended guide, chapter 2 (PDF, pp. 4, 7–9)'
},
{
  id: 'bralnik-zaslona', p: 'p09', s: 'B', t: 'Screen reader', aka: ['Accessibility tree', 'NVDA'],
  d: 'A program that makes it possible to read and navigate the elements of an interface with speech or a braille display; it gets its information from the programmatic structure (the accessibility tree).',
  r: [
    'Unlike TTS, a screen reader also allows orientation and operation by headings, links, fields and buttons. It needs a meaningful structure, names for controls and keyboard access.',
    'If the teacher marked up “Procedure” as a heading, the pupil can jump to it by headings; on a button she hears, for example, “Send, button”. A word that is only enlarged and bold is a heading for a sighted reader, but may be missing from the screen reader’s list of headings.',
    'Inaccessible content does not become accessible by changing the screen reader: the barrier is in the source material. The actual order of announcements depends on the screen reader and its settings.'
  ],
  pr: 'Ema listens to a paragraph with TTS, but cannot find the “Procedure” section and the “Send” button. We try a screen reader that announces headings and buttons, and check whether the material has structure and a named button.',
  past: 'Attributing the barrier to the pupil or to the device before reviewing the source material.',
  rel: ['tts', 'brajeva-vrstica', 'zaslonsko-povecevalo', 'pomenska-struktura', 'ime-vloga-stanje', 'dostopni-dokumenti'],
  vir: 'P09, extended guide, chapter 2 (PDF, pp. 4, 7–9); Sara’s story',
  lit: [{ t: 'W3C WAI: Tools and Techniques', u: 'https://www.w3.org/WAI/people-use-web/tools-techniques/' }]
},
{
  id: 'brajeva-vrstica', p: 'p09', s: 'B', t: 'Braille display', aka: ['Refreshable braille display'],
  d: 'A device that shows the text passed on by the screen reader in tactile braille characters; when moving to the next part of the text, the pattern of dots changes.',
  r: [
    'The user reads the text with their fingers and can, for example, check how an individual word is spelled. Because the braille display shows what the screen reader passes on, correctly marked-up headings and meaningfully named buttons matter for it too.'
  ],
  pr: 'In the instruction for an experiment, a pupil checks the spelling of the word “solution” character by character, which would be harder to do by listening.',
  past: 'Treating the braille display as a standalone program, independent of the structure of the material.',
  rel: ['bralnik-zaslona', 'pomenska-struktura', 'ime-vloga-stanje'],
  vir: 'P09, extended guide, chapter 2 (PDF, pp. 4, 7–9)'
},
{
  id: 'oddaljeni-mikrofon', p: 'p09', s: 'B', t: 'Remote microphone', aka: ['FM system', 'Remote microphone system'],
  d: 'A microphone close to the speaker that transmits their speech to the listener’s compatible hearing device.',
  r: [
    'If the microphone is with the teacher, the pupil has better access to her voice, but in group work may miss a question or an agreement among classmates. We therefore observe both parts of the lesson separately and agree how the peers’ contributions will reach him: they speak in turn, face him and write down the key agreement.',
    'During a live demonstration the teacher speaks facing the class and allows time for the pupil to read the instruction and then look at the experiment. We check [captions](#/concept/podnapisi) and the transcript for technical terms, quantities and negations.'
  ],
  pr: 'Through the remote microphone the pupil hears the teacher well, but in group work he misses his classmates’ suggestions. The classmates speak in turn and write their suggestions on a shared sheet as they go.',
  past: 'Concluding from hearing the teacher well that the pupil also follows the group conversation.',
  rel: ['podnapisi', 'situacijska-ovira', 'pripomocek-sistem-storitev'],
  vir: 'P09, extended guide, chapter 2 (PDF, pp. 4, 7–9)'
},
{
  id: 'stt', p: 'p09', s: 'D', t: 'Speech-to-text', aka: ['STT', 'Dictation', 'Speech recognition'],
  d: 'Capturing speech into a proposed written text that the user checks and corrects if needed.',
  r: [
    'We need a microphone, language support (in some tools Slovenian is a preview language with lower accuracy and punctuation), and a check of noise and privacy. Dictation does not guarantee a correct transcript or a good content explanation.',
    'Part of the test is the pupil’s review and correction of the text, not just the fact that text appeared. The same function can give a different result in silence and during a group conversation.'
  ],
  pr: 'A pupil dictates “The sand has not dissolved”, but the text reads “The sand has now dissolved”: the meaning has changed. “25 °C” written as “25 degrees Celsius”, on the other hand, does not change the meaning.',
  past: 'Counting the success of the teacher’s demonstration in silence as proof that it works during a group experiment.',
  rel: ['tts', 'wer', 'samodejni-podnapisi', 'tri-ravni'],
  vir: 'P09, extended guide, chapter 4 (PDF, pp. 13–16); Tina’s case'
},
{
  id: 'ocr', p: 'p09', s: 'D', t: 'Optical character recognition', aka: ['OCR'],
  d: 'Processing that suggests a text version from an image of text; it can contain errors in characters, numbers and order.',
  r: [
    'OCR is an intermediate step, not a confirmation of accessibility. We compare the recognised text with the original and check the order of sentences and columns, and any omitted, added or changed information. A table can get mixed up.',
    'A high share of recognised words does not guarantee the correct sequence of an instruction. If capturing two columns is not reliable, we try capturing each column separately or a prepared text version.'
  ],
  pr: 'The computer fluently reads “Add salt. Write the conclusion. Stir.”, but in the original stirring comes before the conclusion. First we read the recognised text without speech: if the order is already wrong there, we fix the layout (e.g. capturing the columns separately). Changing the voice does not fix mixed-up columns.',
  past: 'Judging suitability by the absence of wrongly recognised letters.',
  rel: ['besedilo-slika-besedila', 'wer', 'dostopni-dokumenti'],
  vir: 'P02, module 5; P09, extended guide, chapter 4 (PDF, pp. 13–16)'
},
{
  id: 'wer', p: 'p09', s: 'D', t: 'Word error rate', aka: ['WER'], poskus: 'wer',
  d: 'A measure that counts substituted, deleted and inserted words relative to the original and divides them by the number of words in the original.',
  r: [
    'At the P09 stations we do not count punctuation or capital letters. WER is a useful summary, but it does not tell us whether an error changed the meaning: a single substituted word can reverse an observation. The difference “°C” ↔ “degrees Celsius” is not necessarily an error.'
  ],
  pr: '“The sand has not dissolved” → “The sand has now dissolved”: one substitution out of five words (WER 20%), yet the meaning is the opposite.',
  past: 'Counting a low WER as proof that the meaning is preserved.',
  rel: ['stt', 'ocr', 'samodejni-podnapisi'],
  vir: 'Switch simulator and materials for stations, tab 3 (example adapted from Slovenian)'
},
{
  id: 'neposredna-posredna-izbira', p: 'p09', s: 'E', t: 'Direct and indirect selection',
  d: 'In direct selection the pupil selects the wanted option directly (touch, mouse, gaze); in indirect selection (scanning) a highlight moves across the options and the pupil confirms the selection.',
  r: [
    'In direct selection the pupil points to the target themselves; if they find it hard to hit a small field precisely, they know which letter they need but cannot enter it. With scanning they reach many fields with one reliable movement, but with automatic advance they have to follow the highlight and time their movement to its arrival.',
    'Scanning is not necessarily the fastest method; the wrong pace makes selection harder. Communication apps (e.g. TD Snap) often support touch, gaze and scanning.'
  ],
  pr: 'Nika selects directly on larger fields; on small ones her selection is less reliable.',
  past: 'Choosing scanning only because the pupil uses a switch, without trying other routes.',
  rel: ['linearno-pregledovanje', 'vrsticno-stolpcno', 'koracno-pregledovanje'],
  vir: 'P09, extended guide, chapter 5 (PDF, pp. 17–20)'
},
{
  id: 'oznacitev', p: 'p09', s: 'F', t: 'Highlight and highlight time', poskus: 'pregledovanje',
  aka: ['Highlight', 'Scan time', 'Highlight time'],
  d: 'A highlight is one display of the option (or the whole row) that is next in line for selection; the highlight time says how long, in automatic scanning, the program shows each option.',
  r: [
    'Counting rules on the 5 × 6 grid (30 fields, including space, delete and punctuation; the lecture uses the Slovenian alphabet): we start at the top left, the first option shown counts as the first highlight, we also count the target, and we assume a timely press on the first pass. If the program highlights a whole row at once, that is one highlight.',
    '**Highlight time** is not the same as **hold duration**: the first determines how long an option is available, the second how long the user must hold the switch. If a pupil often selects the character right after the one they wanted, we ask when they wanted to press, lengthen the highlight time, keep the layout and compare several attempts.',
    'For the duration of a selection we measure the actual time to confirmation and record missed selections and effort: if the highlight moves every second, in linear scanning J is first shown after ten moves.'
  ],
  pr: 'The letter N (row 3, column 3): linear 2 × 6 + 3 = 15 highlights and one press; row-column 3 + 3 = 6 highlights and two presses. If N is missed in linear scanning, all 30 fields are added: 45 highlights, still one press.',
  past: 'Changing the layout and the timing at the same time after missed selections, so that we do not know what helped.',
  rel: ['linearno-pregledovanje', 'vrsticno-stolpcno', 'nastavitve-stikala', 'casovna-omejitev'],
  vir: 'P09, extended guide, chapter 6 (PDF, pp. 18–20, 33–34)'
},
{
  id: 'linearno-pregledovanje', p: 'p09', s: 'F', t: 'Linear scanning', poskus: 'pregledovanje',
  d: 'The highlight moves automatically through the individual options one after another; the pupil confirms the selection with one switch when the target is highlighted.',
  r: [
    'The highlight moves from left to right and, at the end of a row, to the start of the next. The number of [highlights](#/concept/oznacitev) to the target is its position in the sequence: for each complete previous row we add six, then the fields up to and including the target. If each of the 30 targets is chosen once, the first needs 1 highlight and the last 30; the pairs (1 + 30), (2 + 29) … give 15 × 31 = 465, so the average is 465 / 30 = **15.5**.',
    'Switch scanning is the sequential highlighting of options from which the user selects with a press (P06). The speed, number and order of the options are part of the individual setting.'
  ],
  pr: 'J is the 5th character in row 2: 1 × 6 + 5 = 11 highlights. T is the 3rd character in row 4: 3 × 6 + 3 = 21 highlights and one timely confirmation. The letter A is reached at the very first highlight.',
  past: 'Concluding from the number of highlights which method suits the pupil.',
  rel: ['vrsticno-stolpcno', 'neposredna-posredna-izbira', 'casovna-omejitev'],
  vir: 'P09, extended guide, chapter 6 (PDF, pp. 18–20, 33–34); simulator, tab 2'
},
{
  id: 'vrsticno-stolpcno', p: 'p09', s: 'F', t: 'Row-column scanning', poskus: 'pregledovanje',
  d: 'The highlight first moves through the rows; when the pupil confirms a row, it moves through the characters in it, and the pupil confirms the character with the same switch.',
  r: [
    'Highlighting a whole row counts as one step, even though six fields are highlighted. The number of highlights is r + c (the row and column numbers). The average for a 5 × 6 grid is (1 + 5) / 2 + (1 + 6) / 2 = 3 + 3.5 = **6.5**; the half appears only in the average, a single selection always needs a whole number. **Two confirmations do not mean two switches.**',
    'This is a theoretical comparison; it does not prove less effort or a shorter actual performance. We compare the same target, grid and speed, and record correctness, presses, help and the pupil’s sense of control.'
  ],
  pr: 'J (row 2, column 5): 2 + 5 = 7; T (row 4, column 3): 4 + 3 = 7. For T we spend two more highlights on the row and two fewer on the column. A needs two confirmations (row and field), while linear scanning needs one highlight: the average advantage does not hold for every character.',
  past: '“The second method uses two switches and is therefore better for every pupil.”',
  rel: ['linearno-pregledovanje', 'koracno-pregledovanje', 'omejen-sklep'],
  vir: 'P09, extended guide, chapter 6 (PDF, pp. 18–20, 33–34); simulator, tab 2'
},
{
  id: 'koracno-pregledovanje', p: 'p09', s: 'F', t: 'Step scanning', aka: ['Two-switch step scanning'],
  d: 'Scanning with two switches: one moves the highlight, the other selects; the user sets the pace.',
  r: [
    'In automatic scanning the pace is set by a setting, in step scanning by the user. Which comparison makes sense depends on the question: the path to the target (linear or row-column) or control of pace (automatic or step).'
  ],
  pr: 'Luka’s method A: one switch and automatic advance. Method B: two switches for moving and selecting at his own pace.',
  past: 'Mixing up a comparison of paths with a comparison of control of pace.',
  rel: ['vrsticno-stolpcno', 'delez-samostojnih', 'omejen-sklep'],
  vir: 'P09, extended guide, chapters 5 and 8 (PDF, pp. 17–20, 23–28)'
},
{
  id: 'fizicno-vodilo', p: 'p09', s: 'C', t: 'Keyguard', aka: ['Keyboard guard', 'Physical guide'],
  d: 'A plate with holes over the keys that guides the movement and helps hit the intended key.',
  r: [
    'A wrong word in the text can have at least two causes: the pupil intended to choose a different letter but pressed the neighbouring key (an error in carrying out the movement), or dictated the word correctly but the program recognised it wrongly (an error in conversion). Before proposing a solution, we establish at which step the intention and the text diverge.',
    'When trying a keyguard we observe whether the pupil presses the neighbouring key less often and how much effort longer typing takes.'
  ],
  pr: 'A pupil often enters the neighbouring letter. With and without the keyguard he writes two comparable sentences; we record errors, corrections and his description of the effort.',
  past: 'Attributing every wrong letter to not knowing how to spell.',
  rel: ['zaslonska-tipkovnica', 'stt', 'namera-dogodek-odziv'],
  vir: 'P09, extended guide, chapter 3 (PDF, pp. 10–12)'
},
{
  id: 'zaslonska-tipkovnica', p: 'p09', s: 'C', t: 'On-screen keyboard',
  d: 'The keys are displayed on the screen; the user selects a letter by touch, pointer or gaze, or confirms it with a switch during scanning.',
  r: [
    'With gaze control we also check how the user confirms an intended selection and how they undo an unintended one. With scanning, the layout of the keys is part of the setting, because it affects the number of highlights to the target.'
  ],
  pr: 'At home a pupil selects book titles with an on-screen keyboard; at the book club she has limited time for a suggestion.',
  past: 'Considering an on-screen keyboard equally accessible regardless of the selection method.',
  rel: ['neposredna-posredna-izbira', 'sledenje-pogledu', 'oznacitev', 'fizicno-vodilo'],
  vir: 'P09, extended guide, chapter 3 (PDF, pp. 10–12)'
},
{
  id: 'aak', p: 'p09', s: 'C', t: 'Augmentative and alternative communication (AAC)',
  aka: ['AAC', 'PINK', 'NDK', 'AAK', 'Augmentative and Alternative Communication'],
  d: 'Ways of communicating that supplement speech or enable the pupil to communicate by another route; with them the pupil composes their own message, asks, refuses and corrects.',
  r: [
    'The pupil is not limited to answers prepared in advance by the teacher. The partner waits for the answer and responds to the actual message. The number of symbols is not a measure of the quality of communication; there is no prerequisite that would justify postponing AAC support.',
    'Support can be physical (a communication board) or electronic (a device with speech output). Speech output alone does not guarantee autonomous communication; who composed the content depends on the options available to the pupil and on the conversation.',
    'The Slovenian lecture (p. 12) uses the term **podporna in nadomestna komunikacija (PINK)**; the letter I stands for the conjunction “in” (and). Materials from CIRIUS Kamnik use nadomestna in dopolnilna komunikacija (NDK); English sources use augmentative and alternative communication (AAC).'
  ],
  pr: 'A classmate asks: “Did you say the salt stayed at the bottom?” The pupil selects “no”, then “sand” and “at the bottom”. The classmate waits and checks: “You mean the sand?” The pupil confirms and asks: “What about the salt?” He repaired the misunderstanding and opened a new question himself; with one prepared sentence he could hardly have shown both.',
  past: 'Counting the repetition of a prepared sentence as the pupil’s own communication.',
  rel: ['komunikacijski-partner', 'ujemanje-lastnosti', 'konstruktivno-aak', 'aac-aak'],
  vir: 'P09, extended guide, chapter 3 (PDF, pp. 10–12); Nika’s story; Study literature L6',
  lit: [{ t: 'ASHA: Augmentative and Alternative Communication (Practice Portal)', u: 'https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/' }, { t: 'CIRIUS Kamnik: Alternative communication (in Slovenian)', u: 'https://cirius-kamnik.si/zdravstvo/medicinska-rehabilitacija/logopedija/nadomestna-komunikacija/' }]
},
{
  id: 'komunikacijski-partner', p: 'p09', s: 'C', t: 'Communication partner', aka: ['Partner-assisted scanning', 'Communication passport'],
  d: 'A conversation partner who waits, models, responds to the user’s actual message and checks the meaning; in partner-assisted scanning they offer the options and the user confirms with a reliable signal.',
  r: [
    'The partner must not steer the content or present guessing as the user’s answer. Training in use also includes the partners: family, classmates, teachers.',
    'A personal communication passport sets out how the user wants to communicate and how to support them; it does not replace direct conversation with them.'
  ],
  pr: 'Adults often complete Nika’s message before she finishes it. With an expanded board and the partner waiting, Nika initiates 5, 6 and 6 messages herself in three conversations and also uses “I disagree”.',
  past: 'Praising a “correct answer” that was chosen by the adult.',
  rel: ['aak', 'kdo-odloca'],
  vir: 'P09; app Assistive technology in practice, Nika’s story'
},
{
  id: 'ujemanje-lastnosti', p: 'p09', s: 'C', t: 'Feature matching', aka: ['Feature matching'],
  d: 'Choosing support by matching the features of a device to the user’s needs, strengths and environments, not by the name of a product.',
  r: [
    'We compare features (selection method, vocabulary, languages, mounting, power supply, backup) with evidence about the user. For a multilingual user we check language accessibility.'
  ],
  pr: 'Amir uses key words in Slovenian and in his home language. A new tablet in Slovenian only does not take into account communication at home and the agreed settings.',
  past: 'Choosing the best-known product without comparing its features with the needs.',
  rel: ['aak', 'sett', 'prehod-okolij'],
  vir: 'Study literature L6 (ASHA); app Assistive technology in practice'
},
{
  id: 'sett', p: 'p09', s: 'G', t: 'SETT', aka: ['Student, Environments, Tasks, Tools'],
  d: 'A framework (Zabala) for collaboratively organising information before choosing support: the student, the environments, the tasks and then the tools, with assumptions checked again.',
  r: [
    '**S** (Student) – what the pupil can do and what they want to achieve themselves. **E** (Environments) – where and with whom they will work, how much time they have, what help is available. **T** (Tasks) – which concrete steps make up the task. **T** (Tools and strategies) – only then tools, settings, strategies and how they will be tried. For each component we separate information from the description, an open question and a way of checking.',
    'The choice is a justified trial: together we define the barrier, prepare the material, teach the use of one function, allow practice, then separately record the performance, help, effort and the pupil’s response. If there has been no trial yet, we write a plan and the expected evidence, not invented results.'
  ],
  pr: 'A pupil explains an observation well orally, but gets tired with longer typing. Before proposing dictation, we check whether the task requires a written record at all (a shared record) or just reporting to the group orally, and whether she is comfortable dictating in front of others. Then, with two comparable observations, we compare the current method with dictation and record sentence formulation, corrections, help and effort.',
  past: 'Choosing a device first and only then looking for a task for it.',
  rel: ['qiat', 'delez-samostojnih', 'omejen-sklep', 'strokovna-odlocitev'],
  vir: 'P09, extended guide, chapter 7 (PDF, pp. 22, 27, 35); Study literature L2',
  lit: [{ t: 'Zabala (2002): A brief introduction to the SETT framework', u: 'https://www.joyzabala.com/_files/ugd/f175f6_f2bae0b2b12942eda4fd66c7467059d0.pdf' }]
},
{
  id: 'qiat', p: 'p09', s: 'G', t: 'QIAT quality indicators', aka: ['QIAT', 'Quality Indicators for Assistive Technology'],
  d: 'Quality indicators for assistive technology services (assessment of needs, implementation, evaluation of effectiveness, transition) with common errors that they help to identify.',
  r: [
    'Assessment of needs is carried out by a team, functionally and in customary environments, with documented justifications. Implementation includes responsibilities, training, maintenance and a data collection plan; evaluation of effectiveness requires quantitative and qualitative indicators and reassessment.',
    'QIAT comes from the US system; we read its legal references as the context of the source, not as rules of the Slovenian system.'
  ],
  pr: 'An implementation plan with a person responsible, a deadline, a backup solution and one quantitative and one qualitative indicator.',
  past: 'Limiting the plan to acquiring the device.',
  rel: ['sett', 'prehod-okolij', 'uporabnost-opuscanje'],
  vir: 'Study literature L3, L4, L8',
  lit: [{ t: 'QIAT: Indicators', u: 'https://qiat.org/indicators/' }, { t: 'QIAT: Evaluation of Effectiveness of AT', u: 'https://qiat.org/indicators/indicator-5-evaluation-of-effectiveness-of-at/' }]
},
{
  id: 'uporabnost-opuscanje', p: 'p09', s: 'G', t: 'Usability and abandonment of devices', aka: ['AT abandonment'],
  d: 'Support is useful when the user actually uses it in their activity; a poorly matched choice that ignores the user often leads to abandonment.',
  r: [
    'A study by Phillips and Zhao (1993) of 227 adults found that 29.3% of devices had been abandoned. The pupil’s opinion is not an add-on after the purchase, but part of choosing and evaluating support.'
  ],
  pr: 'Tina says that dictation is less tiring for her than typing, but she wants to keep the option of correcting with the keys. We take this into account in the next trial.',
  past: 'Choosing support without the pupil’s voice.',
  rel: ['sett', 'delez-samostojnih', 'qiat'],
  vir: 'P09 v3, slide 25'
},
{
  id: 'delez-samostojnih', p: 'p09', s: 'H', t: 'Share of independent correct selections',
  d: 'In a trial we separate correct selections from independent correct selections, and calculate the share only from the opportunities actually carried out.',
  r: [
    'If we are interested in correctness, we also count answers after a hint; if we are interested in independence, the numerator keeps only correct selections without a hint. In both cases the denominator contains all the opportunities carried out.',
    'A session that is cancelled (e.g. because of a flat battery) has no opportunities carried out; by calculating 18 out of 32 we would attribute to Luka eight errors he did not make. We record the failure under the reliability of the equipment and agree who checks the power supply before the lesson.',
    'Besides the share, we record help, effort and the pupil’s response.'
  ],
  pr: 'Method A (4 sessions of 8 opportunities): 4, 5, 3 and 4 correct, 16 of 32 in total (50%); two followed a hint, so 14 of 32 were independent correct selections (43.75%). Method B (3 sessions carried out): 5, 6 and 7, 18 of 24 in total (75%), without hints. The difference in independent correct selections is 75 − 43.75 = 31.25 percentage points; with all correct selections (50% vs 75%) we would be answering a different question.',
  past: 'Counting a cancelled session as eight errors, or calculating the share of independent selections among the correct ones (14 of 16 = 87.5%).',
  rel: ['omejen-sklep', 'koracno-pregledovanje', 'dostop-do-naloge', 'sett'],
  vir: 'P09, extended guide, chapter 8 (PDF, pp. 23–28)'
},
{
  id: 'omejen-sklep', p: 'p09', s: 'H', t: 'Limited conclusion',
  d: 'We limit a conclusion from a trial to the described task, sessions and conditions, and derive the next trial from it, not a general advantage for all pupils or tasks.',
  r: [
    'Between methods A and B, **the number of switches and the way of advancing** (automatic or step) changed at the same time. The data therefore help to choose the next trial, but they do not tell us which of the two factors decisively influenced the success.',
    'Luka’s data and his opinion, expressed three times, support trying B in a longer task; they do not prove that B is better for every task or for all pupils. We still check the effort in longer work, the reliability of the equipment and the reasons for double presses with A (when he wanted to repeat a selection, when the press was triggered unintentionally).'
  ],
  pr: '“In the sessions carried out, Luka made 18 of 24 independent correct selections with B and 14 of 32 with A; he described B as easier. This supports trying B in a longer task.”',
  past: 'Concluding a lasting or general advantage from a short trial.',
  rel: ['delez-samostojnih', 'previdna-razlaga', 'dokaz-popravka', 'nadzorovan-preizkus'],
  vir: 'P09, extended guide, chapter 8 (PDF, pp. 23–28)'
},
{
  id: 'prehod-okolij', p: 'p09', s: 'G', t: 'Transition between environments',
  d: 'In a transition to a new environment we transfer not only the equipment, but also the settings, knowledge, responsibilities and backup solutions; the support follows the person and the activity.',
  r: [
    'We prepare a checklist before, during and after the transition. Transferring a file is not the whole transition; we check how it works in the new rooms, the languages and the support of several adults. Involving the user remains key.'
  ],
  pr: 'Amir is moving to subject teaching: “I don’t want to explain again in every classroom how I communicate.”',
  past: 'Handing over the device without an agreement on settings and a backup.',
  rel: ['qiat', 'ujemanje-lastnosti', 'komunikacijski-partner'],
  vir: 'Study literature L8; Amir’s story'
},
{
  id: 'zuopp', p: 'p09', s: 'G', t: 'Assistive technology in the Slovenian system', aka: ['ZUOPP-1', 'Placement of Children with Special Needs Act'],
  d: 'Under the Slovenian Placement of Children with Special Needs Act (ZUOPP-1), a placement decision also includes adaptations of space and equipment and the use of adapted and assistive educational technology.',
  r: [
    'We separate the professional starting point of foreign sources (QIAT, ASHA) from the legal framework in Slovenia. For advice on devices, a school can turn to specialised professional centres.'
  ],
  pr: 'In the individualised programme we write down which support is used, who is responsible for maintenance and how we check the effect.',
  past: 'Taking US legal requirements from the literature as Slovenian rules.',
  rel: ['podporna-tehnologija', 'qiat'],
  vir: 'P09 v3, conclusion (In practice)'
}
);
