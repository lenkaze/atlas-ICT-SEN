/* P01 · ICT: function, access and the learning objective */
window.ATLAS.pojmi.push(
{
  id: 'ikt', p: 'p01', s: 'A', t: 'Information and communication technologies', aka: ['ICT', 'IKT'],
  d: 'Technological tools and resources that make it possible to create, process, store, display, transmit and exchange information.',
  r: [
    'They include **devices**, **software** and **communication networks**. A laptop is a device, a word processor is a program, a local network connects devices. A professional explanation therefore needs more than the name of an app: we have to explain what we do with data in it and which components take part.',
    'The course focuses mainly on digital ICT. The broader concept also includes other communication technologies, such as radio and television.'
  ],
  pr: 'A pupil records an explanation with a microphone, the program processes the recording, the pupil listens to it, saves it and submits it to the online classroom. Recording, playback, saving and sending are different actions that we can describe and test separately. The pupil may be able to formulate the answer but unable to operate the small record button; the problem is then not in understanding the content.',
  past: 'Naming the app and thinking that this explains what the pupil and the technology are doing.',
  rel: ['ikt-internet', 'sistem-ikt', 'stiri-sestavine-ikt'],
  vir: 'P01, chapter “What is ICT?”',
  lit: [{ t: 'UNESCO Institute for Statistics (2009): Guide to measuring information and communication technologies (ICT) in education' }]
},
{
  id: 'ikt-internet', p: 'p01', s: 'A', t: 'ICT and the internet',
  d: 'ICT is not the same as the internet: a program can process data offline if its operation does not need a remote service.',
  r: [
    'A network enables connection and exchange, but it is not needed for every task. When choosing material we therefore check which functions work without a network and which need a remote service.',
    'In P02 we widen the question: where the data are, where processing takes place and what works offline.'
  ],
  pr: 'A word processor on the computer converts lower-case letters to capitals without the internet. Submitting the same text to the online classroom, however, needs a connection.',
  past: 'Concluding that ICT always means the internet or, the other way round, that an app works offline because its start screen opened.',
  rel: ['lokalno-oblak', 'wifi-internet-splet'],
  vir: 'P01, chapter “What is ICT?”'
},
{
  id: 'sistem-ikt', p: 'p01', s: 'A', t: 'ICT system',
  d: 'A combination of a user with a purpose, data, and devices, programs and, where needed, networks, which together carry out an action.',
  r: [
    'At the centre is the **user with a purpose**. Data can be represented as text, image, sound or video; in a digital system they have a computer encoding. On input we pass them to the system, the program processes them, and then we can store, transmit or present them.',
    'The input–processing–output–storage–network diagram is a simplified view of connected functions, not a compulsory sequence for every action. Not every playback, for example, requires sending something over the internet again.'
  ],
  pr: 'A pupil photographs a plant leaf. The camera captures the data, the program prepares the display, the pupil names and saves the photo and shares it with the group. From the display alone we do not yet know where the photo is stored, who can see it and whether it has already been sent; we check this in the program.',
  past: 'Reading the diagram as a chain that always runs in full and in the same order.',
  rel: ['vhod', 'obdelava', 'izhod', 'shranjevanje', 'stiri-sestavine-ikt'],
  vir: 'P01, chapter “How does an ICT system work?”'
},
{
  id: 'vhod', p: 'p01', s: 'B', t: 'Input',
  d: 'Data or commands that the system receives, such as a key press, sound at a microphone, a camera image or a sensor reading.',
  r: [
    'A keyboard passes on key presses, a microphone captures sound, a camera an image, a temperature sensor measures temperature. We determine the role of a device by the action: a touch screen is both input (touch) and output (display).',
    'When looking for a barrier, input is often the first place to check: did the system detect the action at all, and how?'
  ],
  pr: 'The wireless network symbol indicates a connection; it does not represent a light or temperature sensor.',
  past: 'Classifying a device by its name only, not by its function in the chosen activity.',
  rel: ['obdelava', 'vloga-naprave', 'namera-dogodek-odziv', 'vhodna-naprava-dogodek'],
  vir: 'P01, chapter “From input to output and storage”'
},
{
  id: 'obdelava', p: 'p01', s: 'B', t: 'Processing',
  d: 'Executing program instructions on data, for example a calculation or a change to the encoding.',
  r: [
    'The processor executes instructions, the program defines the procedure. While working, the system uses working memory. We distinguish the temporary state of the program from the data we save for later use.',
    'It helps pupils to name the data alongside the procedure: what they entered, what changed during processing and what stayed the same.'
  ],
  pr: 'The program converts lower-case letters to capitals. That is processing; the displayed result is output. The content of the message stays recognisable; the letter case changes.',
  past: 'Describing what happens as “the computer does something” instead of precisely describing the change to the data.',
  rel: ['vhod', 'izhod', 'ram-shramba'],
  vir: 'P01, chapter “From input to output and storage”'
},
{
  id: 'izhod', p: 'p01', s: 'B', t: 'Output',
  d: 'A result that the system passes outwards: a display on screen, played sound, a printout or another perceivable result.',
  r: [
    'Output must be perceivable to the user. Perceivable output, however, can be wrong in content: reading aloud can fluently pronounce text that OCR recognised incorrectly.',
    'System feedback, such as “Processing …” or “Submitted”, is part of useful output.'
  ],
  pr: 'With Luka, the selection moves and the symbol is confirmed, but there is no sound. We direct the next check to output: volume, mute, the selected output device, or playing another known sound.',
  past: 'Concluding from the appearance of the screen that the result has also been saved or sent.',
  rel: ['shranjevanje', 'potrditev-oddaje', 'obdelava'],
  vir: 'P01 and P02, the path of data'
},
{
  id: 'shranjevanje', p: 'p01', s: 'B', t: 'Storage', aka: ['Displayed is not yet saved', 'Saving'],
  d: 'Writing data to a medium or to storage so that we can open them again later.',
  r: [
    'Programs can save manually or automatically, but we do not infer the method from the look of the screen. We check the confirmation, the location and whether the file can be opened again.',
    'The browser’s local storage is not a backup: the user or the browser can delete it. To hand in solutions we therefore export to a file.'
  ],
  pr: 'In the P01 lab the displayed result is at first only temporary output. Only the “Save result” button creates a saved copy; “Simulate closing” deletes the temporary state, while the saved copy remains.',
  past: '“It is on the screen, so it is saved.”',
  rel: ['ram-shramba', 'razlicica-datoteke', 'izhod'],
  vir: 'P01, “Displayed is not yet saved”'
},
{
  id: 'tri-ravni', p: 'p01', s: 'C', t: 'Function, purpose and learning objective',
  aka: ['Three levels of judgement'],
  d: 'Three connected questions of a professional explanation: what the device and program do with the data, which need or barrier we are addressing, and what the pupil should understand or be able to do, together with the achievement by which we check it.',
  r: [
    'The levels are not interchangeable. “We will use a tablet” says something about the device. “The pupil will listen to the text” describes an activity. “The pupil will explain the cause of the event in their own words” defines a checkable achievement. To judge whether a choice makes sense we need all three.',
    'Planning can start from the objective and the need, or from exploring the functions of a new tool. What matters is a justified connection, not a fixed direction. Technical understanding prevents us from attributing abilities to a program that it does not have, or declaring its operation to be evidence of learning.'
  ],
  pr: 'Voice input reduces the demand for typing in a longer answer. If the objective is a content explanation, we observe its quality; if the objective is independent spelling, we need a different judgement of the role of voice input.',
  past: 'Assuming that the same function is equally suitable for every objective.',
  rel: ['funkcija-dostop-dosezek', 'ucni-cilj', 'tpack'],
  vir: 'P01, “Three levels that we connect”'
},
{
  id: 'funkcija-dostop-dosezek', p: 'p01', s: 'C', t: 'Function, access and learning achievement',
  d: 'Three kinds of evidence: function tells us what the program does; access, whether the user can perceive, understand and operate it; learning achievement, what the pupil shows with regard to the content objective.',
  r: [
    'In text-to-speech conversion, the program converts written text into synthesised speech. We check access with a specific user and task: can they find the button, stop playback, set the speed, operate it with the keyboard? We judge the learning effect against the objective; from playback alone we do not conclude that the pupil understood the text.',
    'To claim an improvement we need a comparison with a suitable **baseline**: how much help the pupil needed, whether they completed the task, how they answered. One successful attempt is evidence about that attempt.'
  ],
  pr: 'A large play button can help, but it does not guarantee that the whole task is accessible. The existence of a button does not prove that the user has access.',
  past: 'Equating independent listening with understanding the text.',
  rel: ['tri-ravni', 'tts', 'dokaz-ucenja', 'dostop-vsebinska-pomoc'],
  vir: 'P01, “Function, access and effect”'
},
{
  id: 'strokovna-odlocitev', p: 'p01', s: 'C', t: 'Professional decision about technology',
  d: 'A three-step procedure: we explain what the technology is and how it works; we connect it with the objective, the pupil’s activity and the barrier; we check function, access, user experience and learning achievement.',
  r: [
    'We write the decision down in a short paragraph stating the function, the justification and a description of the trial. Such a record allows us to change the decision after new observations.',
    'We do not derive the need only from a diagnostic label; what matters is how the specific pupil functions. The name of an app or enthusiasm for something new does not replace this explanation.'
  ],
  pr: 'For audio reading, we first find out whether the program supports speech synthesis for the text and language used. Then we justify why listening makes sense for this pupil and objective. Finally we observe its use and check understanding with a task.',
  past: 'Justifying the choice by enthusiasm for the tool or by the label of a group of pupils.',
  rel: ['tri-ravni', 'nacrtovalna-vprasanja', 'sett'],
  vir: 'P01, “From technology to a professional decision”'
},
{
  id: 'miselno-delo', p: 'p01', s: 'C', t: 'The pupil’s cognitive work and the technology’s work',
  d: 'In an activity we separate what the pupil does cognitively (compares, sorts, explains, decides) from the work the technology takes over (displays, plays, records, moves).',
  r: [
    'Many clicks do not in themselves mean deep learning, while a short interaction with two well-considered choices can involve demanding decision-making. The number of interactions is not a sufficient measure of quality.',
    'In a collaborative activity we check each pupil’s role. Roles can be set so that one pupil proposes a solution, another gives a reason and a third checks an example.'
  ],
  pr: 'In the first version of the task the program sorts the animal itself and the pupil confirms the suggestion. In the second the pupil chooses the category and justifies the decision, and the program carries out the move. For checking sorting, the second version is more direct evidence.',
  past: 'Considering an activity that responds to every click to be cognitively demanding.',
  rel: ['icap', 'kdo-odloca', 'interaktivnost'],
  vir: 'P01, “What does the pupil do and what does the technology do?”'
},
{
  id: 'razvrscanje-brez-vlecenja', p: 'p01', s: 'D', t: 'Sorting without dragging',
  d: 'An adaptation of operation in which the pupil first selects a card and then the target category, and the program carries out the move according to the pupil’s decision.',
  r: [
    'Dragging involves pressing, maintaining activation, moving and releasing in the right place. If practising dragging is not the objective, this demand can mask knowledge of the categories. With two separate activations we preserve the cognitive activity.',
    'The program must not choose the category itself, otherwise it takes over the sorting. A move can be technically correct while the content category is wrong: the pupil decides, the program executes the command. Keyboard support and an alternative to dragging with two separate clicks are related but different checks (WCAG 2.5.7).'
  ],
  pr: 'A pupil with fine motor difficulties understands the difference between animals and plants but finds it hard to drag the cards. We check the achievement by the correctness of choices with new cards and, if needed, by a justification.',
  past: 'Thinking that a keyboard alternative already provides a way without dragging for a mouse or touch user.',
  rel: ['vlecenje', 'tipkovnica', 'miselno-delo'],
  vir: 'P01, “More accessible sorting without dragging”',
  lit: [{ t: 'W3C: Understanding SC 2.5.7 Dragging Movements', u: 'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html' }]
},
{
  id: 'dostop-ucna-pot', p: 'p01', s: 'D', t: 'Access along the whole learning path',
  d: 'We check access from the opening instruction to the feedback: the pupil must be able to perceive the content, operate the elements and understand the instructions.',
  r: [
    'Besides perceivable, operable and understandable, WCAG also includes robust: content must allow reliable interpretation by a variety of user agents, including assistive technologies.',
    'If the pupil gets stuck at one element, the task as a whole is not yet accessible by that route. The question is not only “Does the button work?”, but “Can the pupil complete the whole task and show their knowledge?”.'
  ],
  pr: 'We open the instruction, choose an answer, open the hint, trigger the check and read the feedback, all without a mouse.',
  past: 'Checking only a single control rather than the whole path to submission and response.',
  rel: ['nacela-wcag', 'preizkus-tipkovnica', 'situacijska-ovira'],
  vir: 'P01, “Access along the whole learning path”'
},
{
  id: 'situacijska-ovira', p: 'p01', s: 'D', t: 'Situational barrier',
  d: 'A barrier that arises from the circumstances of use, such as noise, an unavailable mouse, unclear steps or a small screen.',
  r: [
    'In noise an audio instruction can be unusable; captions or a text version provide another way of access. Without a mouse we need keyboard operation. On a small screen we check reflow, zoom and whether the controls can be reached.',
    'Barriers can also be temporary: a person with a broken arm or full hands has different options for operation than usual (P06).'
  ],
  pr: 'A video with an explanation cannot be heard in a noisy classroom. Captions allow the pupils to get the information anyway.',
  past: 'Understanding accessibility as an issue that concerns only persons with disabilities.',
  rel: ['ovira-odnos', 'dostop-ucna-pot', 'podnapisi'],
  vir: 'P01, “Access along the whole learning path”; P06, chapter 1'
},
{
  id: 'preizkus-tipkovnica', p: 'p01', s: 'D', t: 'Keyboard test',
  d: 'A simple test in which we complete the whole task without a mouse and observe visible focus, a logical order and the announcement of changes.',
  r: [
    'With the Tab key we move between controls, with Enter or the space bar we activate them. We check whether the selected card is clearly marked, whether the program announces the move and whether the decision can be corrected.',
    'The test is a useful start, not a full conformance evaluation. We check screen reader accessibility separately, and testing with real users can reveal barriers that a technical review misses. We describe the result concretely: what we checked, how, and what happened.'
  ],
  pr: 'Instead of “I will check comprehensibility” we write: “After reading the instruction, the pupil will say what they have to do first and how they will submit the answer.” If they need help, we note at which step and what kind.',
  past: 'Declaring a successful keyboard test to be confirmation of accessibility for all users.',
  rel: ['tipkovnica', 'fokus-izbira-aktiviranje', 'rocni-preizkus'],
  vir: 'P01, “Keyboard test”'
},
{
  id: 'strokovni-okvir', p: 'p01', s: 'E', t: 'Professional framework',
  d: 'A structured description of a field (e.g. DigComp, DigCompEdu, TPACK) that provides a shared language, directs our questions and has a clear limit of use.',
  r: [
    'The first function of a framework is a **shared language**: it helps us decide which aspects we are dealing with. The second is **directed questions**: instead of “Is the activity digital?” we ask what the pupil is developing, how the educator acts or how content, pedagogy and technology connect. The third emphasis is the **limit of use**: a framework does not choose an app in the teacher’s place.',
    'Frameworks are not lists of recommended apps, they do not set a diagnosis and they do not prove that a tool is effective. When citing one we state the version or origin.'
  ],
  pr: 'A weak justification: “I chose this tool because of TPACK.” A more precise one: “The pupils compare examples of animals and plants; by selecting the card and the category separately we preserve the content decision and reduce the demand for dragging. We check understanding with new examples.”',
  past: 'Treating the correct name of a framework as a professional justification.',
  rel: ['digcomp', 'digcompedu', 'tpack', 'izbira-okvira'],
  vir: 'P01, “DigComp, DigCompEdu and TPACK” and “What are professional frameworks for?”'
},
{
  id: 'nacrtovalna-vprasanja', p: 'p01', s: 'E', t: 'Questions for planning an activity',
  d: 'Concrete questions with which we begin a plan instead of with the name of an app: who the pupils are, what they know, what they should understand, what they will do themselves and what the program will carry out.',
  r: [
    'Then we explain access: how the pupils will perceive the instruction, operate the task, submit the answer and receive feedback. We also check practical conditions, such as devices, connection and saving.',
    'To check the objective we define an observable achievement: in sorting, the pupil’s choices and justifications; in reading comprehension, answers about the content; in learning a digital procedure, carrying it out independently.'
  ],
  pr: 'The plan “we will use app X” does not yet state the objective, the pupil’s activity, the barrier or the evidence.',
  past: 'Concluding that the activity will work on all devices because it opened on our computer.',
  rel: ['nacrtovalna-karta', 'ucni-cilj', 'dokaz-ucenja'],
  vir: 'P01, “Questions for your own planning”'
}
);
