/* P07 · Digital interactivity and feedback */
window.ATLAS.pojmi.push(
{
  id: 'interaktivnost', p: 'p07', s: 'A', t: 'Interactivity of a learning environment',
  d: 'The environment responds to the pupil’s action; technical responsiveness alone does not yet prove cognitive engagement.',
  r: [
    'A press can open the next page, pause a video, change a parameter or trigger feedback. Moreno and Mayer distinguish dialoguing, controlling, manipulating, searching and navigating; a task can include several types.',
    'Choosing a path is meaningful interactivity, but it is not in itself a check of knowledge. Interactive technology and interactive engagement in the ICAP sense are not the same concept.'
  ],
  pr: 'After three choices Luka gets a point. We know that the last choice was correct; we do not know whether he understands what the cross next to the speaker means, whether he eliminated answers or chose at random.',
  past: 'Counting a task’s response to every click as interactive learning.',
  rel: ['dogodek-stanje-pravilo', 'icap', 'miselno-delo'],
  vir: 'P07, chapters 1 and 2; Moreno and Mayer (2007)'
},
{
  id: 'dogodek-stanje-pravilo', p: 'p07', s: 'A', t: 'Event, state, rule and response', poskus: 'enaloga',
  aka: ['Event', 'State', 'Rule', 'Response'],
  d: 'An event is what the program detects; the state is the data currently stored; a rule determines what the program does when an event occurs in that state; the response is the perceivable consequence, and the new state determines what is possible next.',
  r: [
    'Events are, for example, activating the “Check” button, changing a choice, the end of a video or a timer running out. The state contains the selected symbol, the number of submitted attempts, opened hints and whether a submission is already in progress.',
    'The program detects only the data it was designed for: it does not automatically know whether Luka hesitates because he does not understand, is tired or is repositioning his switch. It can, however, distinguish an empty choice from a wrong one if the author has planned such a rule and the tool allows it. In Scratch, with micro:bit and on web pages behaviour often starts with an event; in H5P part of the behaviour is chosen in the settings and part is set by the content type.'
  ],
  pr: 'The same press, different states: if nothing is selected, a sensible response is “Choose a symbol first” and the number of attempts stays the same; if a wrong symbol is selected, the rule records a valid attempt and shows a hint.',
  past: 'Forgetting the empty choice and an unintended double submission.',
  rel: ['namera-dogodek-odziv', 'veljaven-poskus', 'pravila-pedagoske', 'cloveski-program'],
  vir: 'P07, chapter 2'
},
{
  id: 'veljaven-poskus', p: 'p07', s: 'A', t: 'Defining an attempt',
  d: 'Before counting, we define what the data mean, for example that an “attempt” is a processed valid content choice; an empty submission and a duplicate event of the same submission are not a new attempt.',
  r: [
    '“Number of attempts” as the number of valid submissions is zero before the first submission and one after it. If we use “number of the next attempt”, it starts at one. Both solutions are feasible, but we must not mix them in the same table.',
    'We confirm that input was received so that the pupil does not press again out of uncertainty; during processing we prevent a double submission without losing the answer.'
  ],
  pr: 'A double press during processing does not add an attempt and does not skip the explanation.',
  past: 'Comparing logs that define an “attempt” differently.',
  rel: ['dogodek-stanje-pravilo', 'podatek-o-uporabi'],
  vir: 'P07, chapters 2 and 3'
},
{
  id: 'pravila-pedagoske', p: 'p07', s: 'A', t: 'Rules are pedagogical decisions',
  d: 'Every branch of a task (skip the question, reveal the solution, offer different support) affects the pupil’s further work and the meaning of the result.',
  r: [
    'We decide whether the purpose of the activity is learning, consolidation or checking without help. The same correct answer under different conditions is not the same evidence: if we offer help during a check, we interpret the achievement as performance with support.',
    'We weigh benefit and risk together: unlimited attempts allow practice, but may permit eliminating options without understanding. The chosen tool must support the planned design; we try it out instead of judging by the names of the settings.'
  ],
  pr: 'When learning the meaning of a symbol, a useful step after the second error is a comparison of two symbols with the difference highlighted, followed by a new choice.',
  past: 'Treating the branching of a task as a merely technical setting.',
  rel: ['dogodek-stanje-pravilo', 'stopnjevanje-namigov'],
  vir: 'P07, chapter 3'
},
{
  id: 'icap', p: 'p07', s: 'B', t: 'ICAP', aka: ['Passive', 'Active', 'Constructive', 'Interactive engagement'],
  d: 'A framework (Chi and Wylie) for passive, active, constructive and interactive engagement, classified by observable behaviour and the contribution produced.',
  r: [
    '**P**assive: receiving. **A**ctive: directed manipulation of the content, e.g. purposefully choosing among given options or highlighting. **C**onstructive: generating new inferences that go beyond what is offered. **I**nteractive: co-creating, in which partners respond to each other’s contributions.',
    'We classify an activity at a given moment, not the pupil’s personality or abilities. The order is a conditional prediction about activities under comparable conditions, not a guaranteed scale of outcomes. Quiet listening can be accompanied by intensive thinking, while visible clicking does not prove it.',
    'Pair work is not automatically interactive: if the pupils only take turns pressing, they are not co-constructing understanding. Clicking a prepared reason does not prove a constructive contribution.'
  ],
  pr: 'After choosing a symbol we do not just ask “Is it right?”, but “Which part of the symbol was decisive? Show it or build a reason.” Then the pupil compares their reason with another one.',
  past: '“An exercise with twenty clicks is the interactive level of ICAP.”',
  rel: ['konstruktivno-aak', 'miselno-delo', 'generativna-dejavnost', 'interaktivnost'],
  vir: 'P07, chapter 4; Chi and Wylie (2014)'
},
{
  id: 'konstruktivno-aak', p: 'p07', s: 'B', t: 'Adapt the expression, keep the cognitive goal',
  d: 'A constructive or interactive contribution is not tied to fluent speech or writing; the pupil can express it with AAC, pointing or building a model.',
  r: [
    'We judge how much of the connection the pupil created themselves and how much the template already told them. AAC makes it possible to suggest, ask, agree with a reason, add or object, not just to press for confirmation.'
  ],
  pr: 'In a new example the pupil predicts the state of the sound and builds a reason from the combination of symbols “crossed out – speaker – no sound”, which is not offered as a ready-made answer.',
  past: 'Offering the pupil only a choice of ready-made answers because of their mode of communication.',
  rel: ['icap', 'aak', 'generativna-dejavnost'],
  vir: 'P07, chapter 4'
},
{
  id: 'podatek-o-uporabi', p: 'p07', s: 'C', t: 'Usage data', aka: ['Usage log', 'Learning analytics'],
  d: 'A record of an action detected by the system; its meaning depends on the definition of the event, the logging rules and the circumstances of access.',
  r: [
    'A log shows detected events, not understanding directly. A slower answer is not automatically evidence of less knowledge: the time can include scanning the options, going back, listening to the response, thinking and device delay.',
    'First we define what the data mean: whether an “attempt” means every press or a valid submission, whether opening the same hint is counted several times, whether time runs during a pause. An empty value does not necessarily mean zero events. We collect only the data we need, state the purpose clearly and explain to users what is recorded.'
  ],
  pr: 'A cautious record: “The system records three valid submissions and two opened hints. After the last hint Luka chose the symbol correctly. We do not yet have his reason; next time we check a related symbol and the use of support.”',
  past: 'Interpreting 95 seconds as poor knowledge or low motivation.',
  rel: ['podatek-informacija', 'veljaven-poskus', 'digcompedu', 'previdna-razlaga'],
  vir: 'P07, chapter 5'
},
{
  id: 'sistemska-potrditev', p: 'p07', s: 'D', t: 'System confirmation and learning feedback',
  d: 'A system confirmation says that the system has accepted the input; learning feedback directs attention to the content and the next action.',
  r: [
    'A pupil may need both: the first reduces uncertainty about whether things work, the second supports progress towards the objective. When to confirm receipt and when to give the learning explanation are separate decisions.'
  ],
  pr: '“Your answer has been saved” and “The sound is off when the speaker is crossed out; compare the two symbols”.',
  past: 'Counting the message “Saved” as feedback on learning.',
  rel: ['potrditev-oddaje', 'hattie-timperley', 'statusno-sporocilo'],
  vir: 'P07, chapter 6'
},
{
  id: 'hattie-timperley', p: 'p07', s: 'D', t: 'Where am I going, how am I going, where to next?',
  aka: ['Hattie and Timperley', 'Feed up, feed back, feed forward', 'Levels of feedback'],
  d: 'Hattie and Timperley link feedback with three questions: the goal and the success criterion, the current state relative to the goal, and the next feasible step.',
  r: [
    'The level of the response says what it is directed at: the task, the process or self-regulation. The self level (“well done”) tells the pupil little about what to keep or change; an encouraging tone does not replace content information.',
    'The choice of level follows the need: if the pupil does not know what a symbol means, they need information about the task; if they confuse two similar symbols, a comparison process; if they know the difference but submit without checking, support for self-checking.'
  ],
  pr: 'GenAI suggests “Excellent!” for the answer “He came too late” to a question about the cause. Better: “You said what happened. We are still looking for the cause. What happened to the bus?”',
  past: 'Counting general praise or an overall percentage as useful feedback.',
  rel: ['pravilnost-razlog-korak', 'kr-kcr-ef', 'samouravnavanje'],
  vir: 'P07, chapter 6; Hattie and Timperley (2007)'
},
{
  id: 'kr-kcr-ef', p: 'p07', s: 'D', t: 'KR, KCR and EF', aka: ['Knowledge of results', 'Knowledge of correct response', 'Elaborated feedback'],
  d: 'KR tells whether the answer is correct; KCR shows the correct answer; EF adds an elaboration, such as a reason, a relationship or an example.',
  r: [
    'Van der Kleij, Feskens and Eggen (2015) combined 40 studies with 70 effect sizes in computer-based learning environments. The mean effect sizes were 0.05 for KR, 0.32 for KCR and 0.49 for EF.',
    'The values are not percentages of improvement or a prediction for a specific pupil. The aggregate result supports the thoughtful use of elaboration; it does not prove the same effect for all tasks or for pupils with special needs.'
  ],
  pr: '“Wrong.” (KR) · “The correct answer is: the crossed-out speaker.” (KCR) · “That is the volume. You can recognise muted by the cross next to the speaker. Find it.” (EF)',
  past: 'Reading an effect size of 0.49 as a 49% improvement.',
  rel: ['hattie-timperley', 'pravilnost-razlog-korak'],
  vir: 'P07, chapter 6; Van der Kleij et al. (2015)'
},
{
  id: 'pravilnost-razlog-korak', p: 'p07', s: 'D', t: 'Correctness, reason and next step',
  d: 'A working framework for designing a response: what the chosen answer means or whether it fits the objective, which feature or relationship the pupil should attend to, and what they can now compare, check or try.',
  r: [
    'We use the framework once the objective has been explained. It is not a requirement that every message must contain three long sentences. Whether a response is useful we find out only from the next activity.'
  ],
  pr: 'The pupil places a metal spoon among the wooden objects: “This spoon does not belong with the wooden objects. It is made of metal. Compare it with the metal key and choose the right group.”',
  past: 'Writing the prediction “after the response he will compare the symbols” as an observation.',
  rel: ['hattie-timperley', 'kr-kcr-ef', 'dostopna-povratna'],
  vir: 'P07, chapters 1 and 7'
},
{
  id: 'samouravnavanje', p: 'p07', s: 'D', t: 'Self-regulation',
  d: 'The pupil plans, monitors and checks their own work; a response can direct them to a checking strategy.',
  r: [
    'In DigCompEdu (3.4) the teacher guides pupils in planning, monitoring and reflecting on their own learning with digital support.'
  ],
  pr: 'The pupil knows the difference between the symbols but often submits without checking. Response: “Before you submit, check whether the speaker is crossed out.”',
  past: 'Offering a self-regulation-level response to a pupil who does not yet know the meaning.',
  rel: ['hattie-timperley', 'digcompedu'],
  vir: 'P07, Concepts; chapter 6'
},
{
  id: 'dostopna-povratna', p: 'p07', s: 'D', t: 'Accessible feedback',
  d: 'A good explanation helps only if the pupil can perceive and use it: the response is programmatically detectable, does not rely on colour alone and stays available long enough.',
  r: [
    'A response that appears for a moment in a corner of the screen can go unnoticed; an audio explanation without a replay can vanish. Luka, who does not read, also gets the essential information through a symbol, a display of the difference or speech; usability must not depend on sound alone.',
    'Criterion 2.2.1 does not literally prescribe that every message must stay until it is closed; a permanently available explanation that the pupil closes or replays themselves is a sensible practical solution. With H5P we check the recommendations for the exact content type and version, and the finished task.'
  ],
  pr: 'After checking the answer: a programmatically marked status message with a symbol and text, a “Try again” button and focus that stays in a sensible place.',
  past: 'Conveying the response with colour or a brief flash.',
  rel: ['statusno-sporocilo', 'barva-ni-edina', 'casovna-omejitev'],
  vir: 'P07, chapter 7'
},
{
  id: 'statusno-sporocilo', p: 'p07', s: 'D', t: 'Status message', aka: ['Status Messages', '4.1.3'],
  d: 'A notification about the result of an action, progress or an error without a change of context, which assistive technology can present without it receiving focus (WCAG 4.1.3, AA).',
  r: [
    'The criterion does not mean that focus may never move in an app. For a status after checking an answer, an unnecessary move can interrupt the work, so we check what a sensible continuation is.'
  ],
  pr: 'The screen reader reads out the message “Your answer has been submitted”, while the user stays on the button with which they continue.',
  past: 'Showing the message only visually, without programmatic markup.',
  rel: ['dostopna-povratna', 'potrditev-oddaje', 'ime-vloga-stanje'],
  vir: 'P07, chapter 7',
  lit: [{ t: 'W3C: Understanding SC 4.1.3', u: 'https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html' }]
},
{
  id: 'stopnjevanje-namigov', p: 'p07', s: 'E', t: 'Graduated hints',
  d: 'A hint helps the pupil take a step; it does not do everything for them. We start with support that may be sufficient and increase it if needed.',
  r: [
    'Graduation is not making the text longer: each level adds new help, such as directing attention, a clearer comparison or a model of the procedure. After the model the pupil again gets an opportunity for their own action. We record the help used.',
    'Research does not support one best timing of an explanation for everyone; we take prior knowledge, difficulty and the objective into account and allow the help to be accessed again.'
  ],
  pr: 'With fractions: “First check the wholes, then compare one part of each.” If we need an elaboration: “With a whole of the same size, more equal parts means each part is smaller.”',
  past: 'Revealing the solution at the first error.',
  rel: ['pedagoska-opora', 'ponovni-poskus', 'pravila-pedagoske'],
  vir: 'P07, chapter 8'
},
{
  id: 'ponovni-poskus', p: 'p07', s: 'E', t: 'A retry as new evidence',
  d: 'A retry should yield new evidence: shuffling the options reduces answering by a memorised position but does not eliminate guessing, so we add a justification or a different display of the same feature.',
  r: [
    'A correct answer after the solution has been revealed can be part of learning, but it is not the same as evidence of solving independently without support.'
  ],
  pr: 'After a hint Luka correctly chooses the muted speaker. Then we show a different icon in the computer taskbar and ask him to mark the decisive part and express the reason with symbols.',
  past: 'Counting a new point in the same place as evidence of understanding.',
  rel: ['prenos', 'stopnjevanje-namigov', 'klik-razumevanje'],
  vir: 'P07, chapter 8'
},
{
  id: 'prenos', p: 'p07', s: 'E', t: 'Transfer of learning',
  d: 'Applying a learned relationship or procedure in a changed situation; one successful example does not yet prove lasting and general mastery.',
  r: [
    'A new example keeps the essential relationship but changes the display, position, device or numbers. Explaining the reason gives more information about understanding than a correct click alone.'
  ],
  pr: 'With a whole of the same size, the pupil chooses an eighth as a bigger part than a quarter. For transfer we use a third and a sixth of the same whole and ask for a reason; the conditions of the same whole and equal parts are essential.',
  past: 'Counting the repetition of a familiar answer as transfer.',
  rel: ['ponovni-poskus', 'klik-razumevanje', 'dokaz-ucenja', 'potopitev'],
  vir: 'P07, chapter 8; P05, chapter 9'
},
{
  id: 'vprasanja-v-videu', p: 'p07', s: 'E', t: 'Questions in a video',
  d: 'A question placed next to the content it refers to can support following during viewing, and connecting and applying at the end.',
  r: [
    'In the study by Szpunar and colleagues, interpolated tests in recorded lectures reduced mind wandering and improved the final test; we do not generalise this into a guarantee for every video or every pupil. A “Want more?” button is a choice of path, not evidence of knowledge. A question in a video must be accessible.'
  ],
  pr: 'After the segment on volume the video pauses and asks what the pupil will check if the icon is on but there is no sound.',
  past: 'Counting the choice of a path in a video as a check of knowledge.',
  rel: ['segmentiranje', 'video-poziv'],
  vir: 'P07, chapter 8; Szpunar, Khan and Schacter (2013)'
},
{
  id: 'cloveski-program', p: 'p07', s: 'E', t: 'Human program',
  d: 'An activity in which one group member writes down the rules of a responsive task and another, as the “computer”, follows only what is written; we discover gaps before building in a digital tool.',
  r: [
    'Each row of the rule table contains the current state, the condition “if …”, the response, the new state and the expected pupil action. Test cases: submitting without a choice, two consecutive wrong answers, a double press and a correct choice with continuation.',
    'The roles are programmer, computer, pupil and observer. The report separates the plan (“the hint will direct the comparison”) from what was observed (“after the hint the pupil pointed to the cross”). The role play is a simulation of the rules, not evidence of an effect on a real pupil.'
  ],
  pr: 'Row: wrong, first attempt → “That is the volume. Sound off is shown by a crossed-out speaker. Find it.” → the response stays available; the pupil opens the retry and compares.',
  past: 'Counting technically correct branching as a useful explanation.',
  rel: ['dogodek-stanje-pravilo', 'veljaven-poskus', 'pravilnost-razlog-korak'],
  vir: 'P07, chapter 9'
}
);
