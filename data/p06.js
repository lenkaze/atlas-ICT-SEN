/* P06 · Accessible and inclusive learning materials */
window.ATLAS.pojmi.push(
{
  id: 'kaj-meri-rezultat', p: 'p06', s: 'A', t: 'What the result of an online task measures',
  d: 'We interpret a result in the circumstances in which it arose: first we check whether the pupil perceived the instruction, chose an answer and submitted it, and only then do we connect it with mastery of the content.',
  r: [
    'In the online task “Check the sound” Luka scores 0 out of 3, yet on paper he answers correctly three times by pointing. The difference is a reason to review how the task was delivered: the decisive factor may be the demand for dragging, the time, an unclear instruction or a combination.',
    'The demands of the interface are not automatically part of the knowledge. If we replace them with a more accessible way, we keep the difficulty of the content and get more useful evidence. Even 3/3 in one delivery does not prove independent use on another device or transfer.'
  ],
  pr: 'Objective: the pupil recognises the button that turns the sound on. Does he have to drag precisely? Does he have to read? Does he have to submit within thirty seconds?',
  past: 'Concluding from 0 points that the pupil does not know the content.',
  rel: ['ovira-odnos', 'dokaz-ucenja', 'omejen-sklep'],
  vir: 'P06, chapter 1'
},
{
  id: 'ovira-odnos', p: 'p06', s: 'A', t: 'Barrier as a relationship',
  d: 'We describe a barrier as a relationship between the way of access and the demand of the task, not as a characteristic of the pupil.',
  r: [
    '“Luka can’t do the task” says too little. “With his switch, Luka cannot perform the required dragging of the symbol to the button” already shows the connection between access and demand and makes it possible to plan a fix.',
    'Barriers can be temporary or situational (a broken arm, full hands). The descriptions of fictional pupils direct the review to concrete actions; they are not a recipe for all pupils with the same disability.'
  ],
  pr: 'Four fictional pupils from P06: Luka (switch with scanning; knows symbols, does not read), Ana (zoom to 400%), Tim (screen reader and braille display), Nejc (slower reading; does not distinguish red and green).',
  past: 'Replacing a description of a barrier with a diagnosis.',
  rel: ['situacijska-ovira', 'kaj-meri-rezultat', 'individualna-podpora'],
  vir: 'P06, chapter 1'
},
{
  id: 'udl', p: 'p06', s: 'B', t: 'Universal Design for Learning', aka: ['UDL', 'UDL 3.0'],
  d: 'Planning different meaningful routes to the same learning objective for the expected variability among learners, according to three principles: engagement, representation, and action and expression.',
  r: [
    '**Why – engagement**: interests and identities, effort and persistence, emotional capacity. **What – representation**: perception, language and symbols, building knowledge. **How – action and expression**: interaction, expression and communication, strategy development (CAST UDL Guidelines 3.0).',
    'UDL is not a list of compulsory additions and does not mean dividing the class into “learning types”. We keep the objective and the pupil’s active role: the pupil recognises the purpose, uses resources, sets goals and monitors progress.',
    'Listening can provide access to a story when we judge comprehension of the content; if we are checking reading skill, listening does not replace the required reading activities.'
  ],
  pr: 'For the objective “the pupil sorts objects by material”, everyone can learn the content with real objects, pictures and a short explanation, and show their knowledge by sorting or by an oral justification, if both ways preserve the objective.',
  past: 'Adding choice to liven up a task without the choice serving the objective.',
  rel: ['dostopnost', 'individualna-podpora', 'ucni-stili'],
  vir: 'P06, chapter 2',
  lit: [{ t: 'CAST (2024): UDL Guidelines 3.0', u: 'https://udlguidelines.cast.org/' }]
},
{
  id: 'dostopnost', p: 'p06', s: 'B', t: 'Accessibility',
  d: 'The possibility of perceiving, operating and understanding content with different ways of access and assistive technologies.',
  r: [
    'We check the accessibility of material with testable criteria (WCAG). The criteria do not check the whole pedagogical quality of a task.',
    'The aspects overlap: the option of an audio answer may be planned for everyone (UDL), but the record button must also be accessible.'
  ],
  pr: 'A task with two separate selections instead of dragging and with named buttons is an accessible digital route; Luka’s switch is individual support.',
  past: 'Thinking that an accessible task by itself provides a suitable switch, or the other way round.',
  rel: ['udl', 'individualna-podpora', 'wcag'],
  vir: 'P06, chapter 2'
},
{
  id: 'individualna-podpora', p: 'p06', s: 'B', t: 'Individual support',
  d: 'An adaptation for a specific person, their tasks and environment, such as the choice of switch and scan speed.',
  r: [
    'An accessible task does not provide Luka with a suitable switch, and his switch cannot fix a badly built button. UDL enables meaningful routes, accessibility makes the digital route feasible, and individual support connects it with the pupil’s way of operating.',
    'Distinguishing the three aspects is a didactic device, not an official hierarchy of three levels.'
  ],
  pr: 'For a pupil who uses a switch we choose a suitable switch and scanning setting and check whether he independently selects the object and the group.',
  past: 'Expecting an individual device to remove errors in the material.',
  rel: ['udl', 'dostopnost', 'podporna-tehnologija'],
  vir: 'P06, chapter 2'
},
{
  id: 'wcag', p: 'p06', s: 'C', t: 'WCAG 2.2', aka: ['Web Content Accessibility Guidelines'],
  d: 'The W3C Web Content Accessibility Guidelines with four principles, thirteen guidelines and eighty-six success criteria in force.',
  r: [
    'A principle is a broad starting point, while a criterion is a requirement precise enough to define a test and judge conformance. The numeric code (e.g. 2.1.1) lets us talk about the same requirement. WCAG 2.2 added nine criteria and removed 4.1.1.',
    'Met criteria do not tell us whether the task teaches the right content or suits a particular pupil. In exam answers, what matters is the chain barrier–criterion–fix–evidence, not memorising numbers.'
  ],
  pr: 'Barrier: the headings of the three parts of the task are only bold paragraphs. Criterion: 1.3.1 (A). Fix: semantic headings. Test: the list of headings in Word or the H key with the NVDA screen reader.',
  past: 'Taking WCAG conformance as evidence of pedagogical quality.',
  rel: ['nacela-wcag', 'ravni-skladnosti', 'dnevnik-pregleda'],
  vir: 'P06, chapter 3',
  lit: [{ t: 'W3C (2024): WCAG 2.2', u: 'https://www.w3.org/TR/WCAG22/' }]
},
{
  id: 'nacela-wcag', p: 'p06', s: 'C', t: 'Four principles of accessibility', aka: ['Perceivable', 'Operable', 'Understandable', 'Robust', 'POUR'],
  d: 'Content must be perceivable, operable, understandable and robust, so that it can be interpreted reliably by a variety of user agents, including assistive technologies.',
  r: [
    'The principles connect the guidelines and criteria. In P01 we used them as questions for the whole learning path: does the pupil perceive the instruction, operate the elements, understand the instructions, and does it work with their assistive technology?'
  ],
  pr: 'The “Submit” button is perceivable but cannot be reached with the keyboard: the operable principle is not met.',
  past: 'Checking only perceivability (e.g. contrast) and overlooking operation and understandability.',
  rel: ['wcag', 'dostop-ucna-pot'],
  vir: 'P01 and P06'
},
{
  id: 'ravni-skladnosti', p: 'p06', s: 'C', t: 'Levels A, AA and AAA',
  d: 'The levels describe criteria, not degrees of a pupil’s disability; conformance at level AA includes the applicable A and AA criteria.',
  r: [
    'AAA is the highest level, which W3C does not recommend as a general requirement for all content on all sites. As the professional standard for learning materials in this course we use WCAG 2.2 AA, together with pedagogical judgement and user testing.'
  ],
  pr: 'A contrast of 4.54:1 meets AA for normal text, but not AAA (7:1).',
  past: 'Linking levels A, AA and AAA with degrees of disability.',
  rel: ['wcag', 'kontrast-besedila'],
  vir: 'P06, chapters 3 and 9'
},
{
  id: 'pomenska-struktura', p: 'p06', s: 'D', t: 'Semantic structure', aka: ['Info and Relationships', '1.3.1'],
  d: 'The programmatically determinable role of elements such as a heading, list, table header, button and field label (WCAG 1.3.1, A).',
  r: [
    'Text can look like a prominent heading but be an ordinary paragraph in code; a screen reader user moving by headings will not find it. We use semantic headings of the right levels and a logical hierarchy, real lists and marked-up table headers.',
    'Descriptive headings are covered by 2.4.6 (AA). Large or bold text is not in itself a heading.'
  ],
  pr: 'Tim cannot find the heading “Check the sound” because it is only a bold paragraph. We check the fix with the list of headings and the reading order.',
  past: 'Creating a heading only with font size.',
  rel: ['ime-vloga-stanje', 'bralnik-zaslona', 'dostopni-dokumenti'],
  vir: 'P06, chapter 3',
  lit: [{ t: 'W3C: Understanding SC 1.3.1', u: 'https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html' }]
},
{
  id: 'ime-vloga-stanje', p: 'p06', s: 'D', t: 'Name, role and value', aka: ['Name, Role, Value', '4.1.2'],
  d: 'A control must tell the user what it is, what it will do and what state it is in (WCAG 4.1.2, A).',
  r: [
    '“Submit answer, button” announces the name and the role; “selected” or “expanded” announces the state. A real button is therefore more than a label in a drawn rectangle. The exact announcement depends on the screen reader, the browser and the settings.'
  ],
  pr: 'A screen reader announces an icon button without a name only as “button”; the user does not know what it will do.',
  past: 'Drawing a button and adding a click event to it, without a proper role and name.',
  rel: ['pomenska-struktura', 'bralnik-zaslona', 'tipkovnica'],
  vir: 'P06, chapter 3'
},
{
  id: 'besedilna-alternativa', p: 'p06', s: 'D', t: 'Text alternative', aka: ['Alt text', 'alt', 'Non-text Content', '1.1.1'],
  d: 'Text that, in the given context, conveys the purpose or the essential information of non-text content (WCAG 1.1.1, A).',
  r: [
    'We ask what the picture contributes to this explanation or task. We do not list every detail, but convey the essential information or function. The same picture can have a different alternative in another context. The file name “IMG_2041.jpg” does not help.',
    'Three questions before publishing: does the description contain the information needed for the task; does it include unnecessary details; does it perform a thinking step that the pupil should perform?'
  ],
  pr: 'For the question “Can you safely continue along this route?” the description “photo of a street” leaves out the obstacle. “A pedestrian crossing leads to the pavement; right behind it an orange fence closes the footpath” gives the information for the pupil’s judgement.',
  past: 'Taking the presence of an alt attribute as proof that the alternative is appropriate in content.',
  rel: ['alternativa-pri-nalogi', 'zvocni-opis', 'prostorska-bliznja'],
  vir: 'P06, chapter 4',
  lit: [{ t: 'W3C WAI: Images Tutorial', u: 'https://www.w3.org/WAI/tutorials/images/' }]
},
{
  id: 'alternativa-pri-nalogi', p: 'p06', s: 'D', t: 'Information, not the conclusion',
  d: 'In a learning task, a text alternative provides the information on which the pupil builds a judgement, not the required conclusion itself.',
  r: [
    'The description “No, choose another route” already performs the thinking step. In a task that checks recognition of a symbol, naming the function can give away the answer, while a very general description (“a tablet with two buttons”) does not provide equivalent information.',
    'For cases where a text presentation would invalidate a test or exercise, criterion 1.1.1 requires at least a descriptive identification. This does not settle the question of pedagogical equivalence: we plan a valid alternative way of demonstrating the same objective.'
  ],
  pr: 'In the task “Choose the symbol for muted sound”, the alternative “crossed-out speaker” describes the shape, not the meaning “muted”.',
  past: 'Giving away the correct answer in the alternative.',
  rel: ['besedilna-alternativa', 'dokaz-ucenja'],
  vir: 'P06, chapter 4'
},
{
  id: 'kontrast-besedila', p: 'p06', s: 'E', t: 'Text contrast', aka: ['Contrast (Minimum)', '1.4.3', '1.4.6'], poskus: 'kontrast',
  d: 'The luminance ratio between the text colour and the background colour; level AA requires at least 4.5:1 for normal text and 3:1 for large text (WCAG 1.4.3), AAA 7:1 and 4.5:1 respectively (1.4.6).',
  r: [
    'Visual judgement is not enough: a light grey instruction can look acceptable on the teacher’s screen while the pupil finds it hard to read. **Large text** means at least 18 pt (24 CSS px), or 14 pt (about 18.67 px) in bold; a heading is not automatically large text.',
    'When judging the ratio we do not round up: a value just below the threshold does not meet the requirement. Higher contrast does not solve all readability problems; we also check zoom, spacing and layout.'
  ],
  pr: 'Three greys on a white background from the lecture: #999999 (about 2.85:1) does not meet AA; #767676 (about 4.54:1) meets AA; #58595B (about 7.01:1) also meets AAA.',
  past: 'Rounding a ratio of 4.49:1 up to 4.5:1.',
  rel: ['netekstovni-kontrast', 'barva-ni-edina', 'ravni-skladnosti'],
  vir: 'P06, chapter 5; learning lab Accessible e-material',
  lit: [{ t: 'W3C: Understanding SC 1.4.3', u: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html' }, { t: 'WebAIM: Contrast Checker', u: 'https://webaim.org/resources/contrastchecker/' }]
},
{
  id: 'netekstovni-kontrast', p: 'p06', s: 'E', t: 'Non-text contrast', aka: ['1.4.11'],
  d: 'Visual information required to identify controls and their states, and important graphical objects, need at least 3:1 against adjacent colours (WCAG 1.4.11, AA).',
  r: [
    'The criterion does not mean that every border of every button must have contrast. When we design our own focus indicator, we make sure it is clearly visible and has enough contrast.'
  ],
  pr: 'The outline of an answer option in light green on a white background cannot be seen; the pupil can hardly tell whether the answer is selected.',
  past: 'Demanding contrast for every decorative border, or overlooking the selected state.',
  rel: ['kontrast-besedila', 'fokus-izbira-aktiviranje'],
  vir: 'P06, chapter 5'
},
{
  id: 'barva-ni-edina', p: 'p06', s: 'E', t: 'Colour is not the only carrier of information', aka: ['Use of Color', '1.4.1'],
  d: 'Colour must not be the only way of conveying information, a response or a prompt to act (WCAG 1.4.1, A); we add text, a symbol, a pattern or another distinction.',
  r: [
    'A green or red outline signals correctness only to a user who can tell the two colours apart and knows what they mean. Contrast and independence from colour are different checks: even a red and a green with good contrast do not guarantee an understandable message.'
  ],
  pr: 'Instead of a red outline alone next to the answer 8 to the question 3 + 4: “The answer 8 is not correct. Count again: 3 and 4 more.” The text conveys the meaning; the guidance adds pedagogical value.',
  past: '“Press the red button” as the only instruction.',
  rel: ['kontrast-besedila', 'poudarjanje', 'dostopna-povratna'],
  vir: 'P06, chapter 5'
},
{
  id: 'tipkovnica', p: 'p06', s: 'F', t: 'Keyboard access', aka: ['Keyboard', 'No Keyboard Trap', '2.1.1', '2.1.2'],
  d: 'All functionality must be available through a keyboard (WCAG 2.1.1, A), and the user must not get stuck in a keyboard trap (2.1.2, A).',
  r: [
    'Keyboard access also matters for other ways of operating: some scanning programs, on-screen keyboards and voice control use the keyboard interface. Operation without a mouse is the starting point for Luka’s switch, but it is not a guarantee that everything will work with his settings.'
  ],
  pr: '“Submit” cannot be reached with the keyboard → 2.1.1 → we use a real button with visible focus → with Tab we reach the button and submit with Enter, then we also check with Luka’s switch.',
  past: 'Declaring success with the keyboard to be success with the switch.',
  rel: ['fokus-izbira-aktiviranje', 'preizkus-tipkovnica', 'vlecenje'],
  vir: 'P06, chapter 6',
  lit: [{ t: 'W3C: Understanding SC 2.1.1', u: 'https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html' }]
},
{
  id: 'fokus-izbira-aktiviranje', p: 'p06', s: 'F', t: 'Focus, selection and activation',
  aka: ['Visible focus', 'Focus Order', 'Focus Visible', '2.4.3', '2.4.7', '2.4.11'],
  d: 'Three different actions: focus shows where the user will act; selection, which option is marked; activation triggers the action.',
  r: [
    'The Tab key usually moves focus forward, Shift + Tab backwards. Buttons are activated with Enter or the space bar; in groups of options we also use the arrow keys. We check the actual behaviour of the chosen control.',
    'Focus must follow a meaningful order (2.4.3, A) and be visible (2.4.7, AA). Under 2.4.11 (AA) the focused element must not be entirely hidden by author-created content, such as a banner; being fully unobscured is the stricter requirement of 2.4.12 (AAA).'
  ],
  pr: 'In the test: the focus outline marks where we will act, a dot marks the selected option, and only the button submits the choice.',
  past: 'Taking a move of focus to an answer as submitting the answer.',
  rel: ['tipkovnica', 'netekstovni-kontrast', 'preizkus-tipkovnica'],
  vir: 'P06, chapter 6'
},
{
  id: 'vlecenje', p: 'p06', s: 'F', t: 'Dragging and its alternative', aka: ['Dragging Movements', '2.5.7'],
  d: 'A function that requires dragging must offer a single-pointer alternative without dragging, unless dragging is essential (WCAG 2.5.7, AA).',
  r: [
    'A keyboard alternative alone does not meet this criterion: we also check two separate taps or clicks. Keyboard access is reviewed separately.',
    'When sorting, the pupil first selects the object and then the target. The function thus does not depend on continuous dragging.'
  ],
  pr: 'Luka cannot perform the drag → 2.5.7 and 2.1.1 → severity H → selecting the symbol and the target in two steps → test with the keyboard and then with Luka’s switch.',
  past: 'Thinking that a keyboard route is enough for a touch user.',
  rel: ['razvrscanje-brez-vlecenja', 'velikost-cilja', 'tipkovnica'],
  vir: 'P06, chapter 6',
  lit: [{ t: 'W3C: Understanding SC 2.5.7', u: 'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html' }]
},
{
  id: 'velikost-cilja', p: 'p06', s: 'F', t: 'Target size', aka: ['Target Size (Minimum)', '2.5.8', '2.5.5'],
  d: 'A pointer target must be at least 24 × 24 CSS pixels or meet an exception (WCAG 2.5.8, AA); the stricter criterion 2.5.5 (AAA) sets 44 × 44 CSS pixels.',
  r: [
    'The exceptions include sufficient spacing (24 CSS pixel circles centred on smaller targets must not intersect other targets or circles), an equivalent large enough control on the same page, links in running text, unmodified browser controls and an essential presentation.',
    'The minimum threshold of the standard is not a recommendation of the optimal size for every pupil. With switch scanning, the number of options, their order and the speed also matter.'
  ],
  pr: 'In the prompt for the app (P10) we specify buttons of at least 44 × 44 px and then check selection and correction with the pupil using their way of operating.',
  past: 'Understanding the 24 × 24 threshold as the recommended size for everyone.',
  rel: ['vlecenje', 'css-piksel', 'dostopna-aplikacija'],
  vir: 'P06, chapters 6 and 9'
},
{
  id: 'casovna-omejitev', p: 'p06', s: 'F', t: 'Adjustable time', aka: ['Time limit', 'Timing Adjustable', '2.2.1'],
  d: 'For a non-essential time limit, the user must be able to turn it off before it starts, adjust it to at least ten times the default, or extend it after a warning (WCAG 2.2.1, A).',
  r: [
    'When extending, at least 20 seconds must be available for a simple action, and at least ten extensions. The criterion has exceptions.',
    'For the objective “recognises a symbol”, a short time limit mainly measures speed of operation, so the simplest appropriate solution may be to remove the limit. When speed is part of the objective (e.g. reading fluency), we define the objective, conditions and justification precisely; the mere existence of a timer does not prove it is necessary.'
  ],
  pr: 'Thirty seconds for three answers: because of scanning, Luka misses the deadline even though the objective is not speed → we remove the limit → we check independent completion at his pace.',
  past: 'Keeping a timer because it was in the template.',
  rel: ['dostopna-povratna', 'linearno-pregledovanje'],
  vir: 'P06, chapter 6',
  lit: [{ t: 'W3C: Understanding SC 2.2.1', u: 'https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html' }]
},
{
  id: 'preverjevalnik', p: 'p06', s: 'G', t: 'Automated accessibility checker', aka: ['WAVE', 'Lighthouse'],
  d: 'A tool that flags some technical problems but cannot by itself judge all meanings and circumstances; it is an aid to review, not a certificate of accessibility.',
  r: [
    'In the lecture, WAVE shows fourteen errors on a site and Lighthouse a score of 72/100. These are outputs of different procedures; they do not mean that the content is accessible to a certain percentage of pupils, and they do not tell us whether the pupil reaches the objective.',
    'The presence of alternative text does not mean the description is useful; a correctly recognised button does not tell us whether the instruction is understandable to a pupil who does not read.'
  ],
  pr: 'The record “WAVE shows no error” is a narrower finding than “The pupil selected and submitted the answer with the keyboard”.',
  past: 'Reading a tool’s score as a percentage of accessibility.',
  rel: ['rocni-preizkus', 'dokaz-popravka'],
  vir: 'P06, chapter 7'
},
{
  id: 'rocni-preizkus', p: 'p06', s: 'G', t: 'Manual and user testing',
  d: 'Manual review: we complete the task without a mouse, with a screen reader and with zoom; user testing: we observe what the pupil does with their own technology.',
  r: [
    'The questions “Where am I?”, “What now?” and “Did it work?” direct attention to orientation, the next step and the system’s response. We observe hesitation, going back and the need for explanation. We record any help offered; we do not describe a performance with help as independent.',
    'In the workshop we share the roles: keyboard, focus, dragging and time (Luka); headings, descriptions and names (Tim); zoom, contrast and colour (Ana, Nejc); guardian of the objective. Roles in a review do not replace testing with the pupil.'
  ],
  pr: 'Before the session we write down the planned test, after it the observed outcome. If we have not yet given Luka the task, we cannot write that he completed it successfully.',
  past: 'Presenting a test plan as completed evidence.',
  rel: ['preverjevalnik', 'dokaz-popravka', 'preizkus-tipkovnica'],
  vir: 'P06, chapters 7 and 8'
},
{
  id: 'dokaz-popravka', p: 'p06', s: 'G', t: 'Evidence that a fix works',
  d: 'A description of a test actually carried out and of the observed behaviour, together with the circumstances and limitations.',
  r: [
    'A useful record: “In the browser on the school computer I reached all the options with Tab, selected an answer with the keyboard and submitted it; the focus stayed visible.” In user testing we add what the pupil did, which support they used and whether they needed help.',
    'A limitation makes the finding more precise: “With his switch on the school computer Luka answers 3/3. It has not yet been checked on the tablet.” This does not mean we can postpone fixing an error that is already known.'
  ],
  pr: 'Exit ticket: “The Submit button cannot be reached with the keyboard → 2.1.1 → a real button with visible focus → we submit the answer with Tab and Enter. Limitation: the switch test has not yet been carried out.”',
  past: 'Concluding from one successful test that “the task works for everyone”.',
  rel: ['rocni-preizkus', 'dnevnik-pregleda', 'omejen-sklep'],
  vir: 'P06, chapter 7'
},
{
  id: 'dnevnik-pregleda', p: 'p06', s: 'G', t: 'Review and redesign log',
  d: 'A table that records, for each barrier, whom it affects, where it arises, which criterion or principle addresses it, the fix, the severity and the method of checking.',
  r: [
    'Severity: **H** (high) when the pupil cannot complete the task; **M** (medium) when they complete it with difficulty or with help; **L** (low) when the problem is disruptive but does not prevent completion. This is a working scale for the activity, not a classification of WCAG levels.',
    'Peer review checks: the objective stays the same; the fix does not give away the solution; the evidence contains the user’s action; the limitations are stated.'
  ],
  pr: 'The seven starting barriers of Luka’s online task: the heading is an ordinary paragraph; a picture without a useful description; a light grey instruction; dragging small symbols; “Submit” cannot be reached and the focus is not visible; the result is conveyed only by colour; thirty seconds for three answers.',
  past: 'Writing down a fix without saying how we will check it.',
  rel: ['wcag', 'dokaz-popravka', 'rocni-preizkus'],
  vir: 'P06, chapter 8'
},
{
  id: 'povecava-preoblikovanje', p: 'p06', s: 'H', t: 'Resize and reflow', aka: ['Reflow', 'Resize Text', '1.4.4', '1.4.10'], globlje: true,
  d: 'Text must be resizable up to 200% without loss of content or functionality (1.4.4, AA); content must reflow down to a width of 320 CSS pixels without scrolling in two directions (1.4.10, AA).',
  r: [
    'A width of 320 CSS pixels corresponds to 400% zoom at a starting width of 1280 CSS pixels. Parts that require a two-dimensional layout for their meaning (e.g. some tables) are exempt.',
    'For Ana we check whether, after zooming, she still sees the whole instruction and can reach the button.'
  ],
  pr: 'With the learning test “text 200%” in the lab, we make the final judgement with actual browser zoom as well (Ctrl or Cmd and +).',
  past: 'Checking zoom only by seeing that the picture is bigger, not whether a button or caption gets cut off.',
  rel: ['razmiki-besedila', 'css-piksel', 'predvajalnik'],
  vir: 'P06, chapter 9 (optional extension)'
},
{
  id: 'razmiki-besedila', p: 'p06', s: 'H', t: 'Text spacing', aka: ['1.4.12'], globlje: true, poskus: 'razmiki',
  d: 'Content must tolerate the user’s spacing settings without loss of content or functionality: line height 1.5 times, paragraph spacing 2 times, letter spacing 0.12 times and word spacing 0.16 times the font size (1.4.12, AA).',
  r: [
    'The criterion does not require the author to set all these spacings by default; it checks whether the content tolerates the user’s change. The default spacing is not the same as the WCAG test.',
    'A typical barrier is a box with a fixed height that cuts off the instruction when spacing increases.'
  ],
  pr: 'In the lab “Accessible e-material” we turn on the spacing test and review all text, buttons and instructions: nothing may disappear or become unusable.',
  past: 'Thinking that the criterion prescribes the default appearance of text.',
  rel: ['povecava-preoblikovanje', 'berljivost-pisave'],
  vir: 'P06, chapter 9; learning lab Accessible e-material',
  lit: [{ t: 'W3C: Understanding SC 1.4.12', u: 'https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html' }]
},
{
  id: 'css-piksel', p: 'p06', s: 'H', t: 'CSS pixel', globlje: true,
  d: 'A unit of measurement for display in a web interface; it is not necessarily the same as a physical pixel on the screen.',
  r: [
    'Target sizes, viewport widths and font sizes in WCAG are expressed in CSS pixels. When choosing for a pupil, we check the actual size, spacing and way of operating.'
  ],
  pr: 'A 44 × 44 CSS pixel button on a phone with a dense screen is made up of many more physical pixels.',
  past: 'Equating CSS pixels with physical screen pixels.',
  rel: ['velikost-cilja', 'povecava-preoblikovanje'],
  vir: 'P06, chapter 9'
},
{
  id: 'dostopni-dokumenti', p: 'p06', s: 'H', t: 'Accessible documents', aka: ['WCAG2ICT', 'DOCX', 'PPTX', 'PDF'], globlje: true,
  d: 'For non-web documents we check heading styles, lists, table headers and descriptions; in presentations also slide titles and reading order; in PDFs tags, order and text.',
  r: [
    'WCAG2ICT is an informative W3C document (2025) that explains how WCAG criteria apply to non-web documents and software; it is not a normative standard in itself.',
    'A scan containing only an image of the page has no machine-readable text; OCR can add it, but does not guarantee the correct structure. We review the final file the pupil receives, because export can change accessibility.'
  ],
  pr: 'Sara needs a file she can navigate. A corrected original with headings and a meaningful alternative for the chart is more suitable than a larger photo.',
  past: 'Checking the source document instead of the exported file.',
  rel: ['pomenska-struktura', 'ocr', 'pretvorba-preimenovanje'],
  vir: 'P06, chapter 9'
},
{
  id: 'berljivost-pisave', p: 'p06', s: 'H', t: 'Readable typeface and layout', aka: ['Visual Presentation', '1.4.8'], globlje: true,
  d: 'We choose a typeface that supports all the letters of the language (e.g. Slovenian č, š, ž), a suitable size and a clear form; clear paragraphs, left-aligned text and a manageable line length help.',
  r: [
    'Criterion 1.4.8 (AAA) covers, among other things, a maximum of 80 characters per line, alignment without full justification and line spacing. WCAG does not prescribe a single compulsory typeface or a universal default size.',
    'The rule “a sans-serif typeface is always best” is oversimplified; what matters is the rendering and actual use.'
  ],
  pr: 'In the lab “Accessible e-material”, 18 px, a width of 64 ch and a line spacing of 1.6 are starting recommendations, not WCAG requirements.',
  past: 'Looking for one “right” typeface for all pupils.',
  rel: ['razmiki-besedila', 'kodiranje-znakov'],
  vir: 'P06, chapter 9; learning lab Accessible e-material'
},
{
  id: 'zdsma-en301549', p: 'p06', s: 'H', t: 'ZDSMA and EN 301 549', aka: ['Accessibility of Websites and Mobile Applications Act'], globlje: true,
  d: 'The Slovenian Accessibility of Websites and Mobile Applications Act (ZDSMA) governs the accessibility of websites and mobile apps of public sector bodies; the European standard EN 301 549 contains ICT accessibility requirements and in version V4.1.1 is based on WCAG 2.2.',
  r: [
    'ZDSMA has an exception for kindergartens, primary and secondary schools, which does not, however, cover basic information about the institution, enrolment and other administrative information, such as the calendar and timetables. The body responds to a notification or request within eight days; if it cannot yet give a substantive answer, it states the expected time within that period and justifies the delay.',
    'Publishing the standard and publishing its harmonised reference in the Official Journal of the EU are separate steps; for a legal assessment we check the applicable reference and the scope of the regulation.'
  ],
  pr: 'The school calendar and timetable on the school’s website are administrative information to which the exception does not apply.',
  past: 'Understanding the exception for schools as an exception for all content on a school website.',
  rel: ['wcag', 'ravni-skladnosti'],
  vir: 'P06, chapter 9'
}
);
