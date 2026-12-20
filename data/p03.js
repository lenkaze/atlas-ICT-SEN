/* P03 · Digital competence and lesson planning */
window.ATLAS.pojmi.push(
{
  id: 'digitalna-kompetenca', p: 'p03', s: 'A', t: 'Digital competence',
  d: 'Connected knowledge, skills and attitudes for the confident, critical and responsible use of digital technologies.',
  r: [
    '**Knowledge** means understanding concepts, connections and rules. **Skill** shows in performance. **Attitude** includes readiness to act responsibly, to experiment thoughtfully and to seek help appropriately. In a real task the components work together.',
    'Confidence is not proof of correctness. Being critical means judging information and consequences; responsibility shows in protecting data, respecting others or handling devices. An appropriate request for help can be a well-considered decision.'
  ],
  pr: 'Luka uses a tablet with a switch. Knowledge: he knows that sound comes from an output device. Skill: he reaches the volume setting and changes it. Attitude: when there is a problem he tries things out and asks for help if needed.',
  past: 'Treating clicking speed as a measure of competence, or concluding from one event about a person’s overall digital competence.',
  rel: ['opis-dosezka', 'digcomp'],
  vir: 'P03, chapter 1'
},
{
  id: 'opis-dosezka', p: 'p03', s: 'A', t: 'Precise description of an achievement',
  d: 'A record that describes the task, the conditions, the pupil’s decision and the support used, instead of a general judgement of the person.',
  r: [
    'Instead of “uses the tablet poorly” we write: “Opens the settings with the switch on his own; still needs a content hint when choosing the audio output.”',
    'For learning we need more than the question “Can they do it?”: “What do they understand?”, “What do they carry out?” and “How do they act when the task is not exactly the same as the exercise?”. We adapt the form of the answer to the pupil’s access, but keep the required knowledge.'
  ],
  pr: 'Not precise enough: “Luka can turn up the volume.” More precise: “Faced with a familiar problem, he chooses to check the volume himself; he accesses the setting with the switch and checks the effect of the change without a content hint from the teacher.”',
  past: 'Taking a slower pace as evidence of poorer understanding.',
  rel: ['digitalna-kompetenca', 'ravni-digcomp', 'dostop-vsebinska-pomoc'],
  vir: 'P03, chapters 1 and 4'
},
{
  id: 'digcomp', p: 'p03', s: 'B', t: 'DigComp 3.0', aka: ['European Digital Competence Framework for Citizens'],
  d: 'The European framework of digital competence for citizens, with five areas and 21 competences; it describes what a user does with digital technologies.',
  r: [
    'Areas: 1 Information search, evaluation and management; 2 Communication and collaboration; 3 Content creation; 4 Safety, wellbeing and responsible use; 5 Problem identification and solving. An area is a broader group of activities; a competence describes the content more precisely.',
    'The framework is not tied to age or to a school role: we also describe the teacher’s own digital practice with DigComp. **The tool does not determine the competence**: in the same app a pupil may search for a photo (1.1), judge its source (1.2), send a message (2.1), create a card (3.1) or fix a sound problem (5.1). We choose the central competence with the sentence “In this task we want the pupil to be able to …”.',
    'A missing author or date is a reason for further checking, not proof of falsehood. An attractive or unusual photo alone does not prove that AI was used.'
  ],
  pr: 'The same photo, different objectives: if the pupil searches for it, we observe searching; if they check its origin, evaluation; if they include it, with permission, in their own instructions, content creation and responsible use.',
  past: 'Citing “DigComp 5.1” and thinking that the plan has thereby been described.',
  rel: ['ravni-digcomp', 'digcompedu', 'izbira-okvira', 'strokovni-okvir'],
  vir: 'P03, chapters 2 and 3',
  lit: [{ t: 'Cosgrove and Cachia (2025): DigComp 3.0, JRC', u: 'https://doi.org/10.2760/0001149' }]
},
{
  id: 'ravni-digcomp', p: 'p03', s: 'B', t: 'Proficiency levels in DigComp 3.0',
  d: 'Four levels (basic, intermediate, advanced, highly advanced) describe the complexity of the task, autonomy, adapting to circumstances and the scope of responsibility.',
  r: [
    'At the basic level it is about simple tasks with support where needed; the intermediate level emphasises solving well-defined tasks independently; the higher levels include more complex situations, creating solutions and supporting others.',
    'The levels are not labels for people. Someone may send messages independently yet still need help when checking the reliability of information. In teaching we prefer to write “in this task, with this support”. **An adapted way of operating does not in itself mean a lower level of competence.**'
  ],
  pr: 'In both cases Luka turns up the volume. The first time following the instruction “Choose the volume and turn it up”, the second time recognising on his own that the volume needs checking and using his adapted input. The difference lies in recognising the problem and in the autonomy of the decision.',
  past: 'Placing a pupil at a level on the basis of one successful click, or because they use a switch.',
  rel: ['digcomp', 'opis-dosezka', 'dostop-vsebinska-pomoc'],
  vir: 'P03, chapter 4'
},
{
  id: 'digcompedu', p: 'p03', s: 'B', t: 'DigCompEdu', aka: ['European Framework for the Digital Competence of Educators'],
  d: 'The European framework for the digital competence of educators, with six areas and 22 competences; it deals with the pedagogical use of technology.',
  r: [
    'Areas: 1 Professional engagement, 2 Digital resources, 3 Teaching and learning, 4 Assessment, 5 Empowering learners, 6 Facilitating learners’ digital competence. The number of apps used is not a measure of progress.',
    'In assessment (4.2 analysing evidence) digital data are not yet an explanation of learning: a longer time may mean more demanding thinking, an access problem or an interruption. Area 6 is the link with DigComp; similar titles do not mean that the two frameworks are the same.',
    'The framework also includes progression stages A1–C2 (awareness, exploration, integration, expertise, leadership, innovation). These are not the same four levels as in DigComp 3.0.'
  ],
  pr: 'The app records three presses of “Submit”. The teacher notices that the pupil did not get a confirmation. Instead of concluding that he was not paying attention, she checks the interface feedback and teaches the pupil to check the submission status (4.2 and 6.5).',
  past: 'Equating DigCompEdu 6.5 (the teacher developing problem solving) with DigComp 5.1 (the pupil solving a technical problem).',
  rel: ['digcomp', 'tpack', 'podatek-o-uporabi'],
  vir: 'P03, chapter 5',
  lit: [{ t: 'Redecker (2017): DigCompEdu, JRC', u: 'https://doi.org/10.2760/159770' }]
},
{
  id: 'tpack', p: 'p03', s: 'B', t: 'TPACK', aka: ['Technological pedagogical content knowledge', 'CK', 'PK', 'TK', 'PCK', 'TCK', 'TPK'],
  d: 'A model of a teacher’s connected technological, pedagogical and content knowledge when teaching in a particular context.',
  r: [
    '**CK** is content knowledge, **PK** pedagogical knowledge (explanation, practice, feedback, support), **TK** technological knowledge (the possibilities and limits of tools). The intersections: **PCK** guides the explanation of specific content and the anticipation of typical difficulties, **TCK** helps choose a representation of the content with technology, **TPK** connects the possibilities of technology with the way of learning.',
    'The shared intersection is a well-considered connection of all three in a particular task, not the sum of three lists. Everything is placed in **context**: prior knowledge, mode of communication, equipment, time, environment, professional collaboration.',
    'TPACK is not a scale for the pupil and not a recipe “always use a digital tool”. When learning sequencing, cards or objects may at first allow errors to be observed better; later a robot shows the commands being executed.'
  ],
  pr: 'The list “volume – mute – speaker” supports learning only if the pupil uses it to choose and check steps. If the teacher chooses all the answers for him, the technology works, but the plan provides no evidence of understanding.',
  past: '“I chose the tool because of TPACK” without describing which feature of the tool serves which objective.',
  rel: ['tri-vloge-tehnologije', 'izbira-okvira', 'strokovni-okvir'],
  vir: 'P03, chapter 6',
  lit: [{ t: 'Mishra and Koehler (2006): Technological pedagogical content knowledge', u: 'https://doi.org/10.1111/j.1467-9620.2006.00684.x' }]
},
{
  id: 'izbira-okvira', p: 'p03', s: 'B', t: 'Choosing a framework by what is being judged',
  d: 'We choose a framework according to what we are judging (the pupil’s practice, the teacher’s pedagogical decision, or the connection of content, pedagogy and technology), not according to who appears in the sentence.',
  r: [
    '“The teacher checks who can see her document” describes her own digital practice (DigComp). “The teacher prepares an activity in which pupils check the audience of a post” emphasises the pedagogical development of pupils’ competences (DigCompEdu).',
    'The mental sequence when preparing a lesson: first the pupil’s knowledge and practice, then the teacher’s decisions, finally how well they fit together (TPACK).'
  ],
  pr: 'Three questions about the same tablet. DigComp: does Luka recognise that he has to check the sound? DigCompEdu: how does the teacher develop and monitor this ability? TPACK: do the list of steps, the switch and the exercise together support understanding of audio output?',
  past: 'Choosing a framework according to whether a teacher is mentioned in the sentence.',
  rel: ['digcomp', 'digcompedu', 'tpack'],
  vir: 'P03, chapter 2'
},
{
  id: 'tri-vloge-tehnologije', p: 'p03', s: 'C', t: 'Three roles of technology',
  d: 'Technology can be the content of learning, a tool for learning or a means of access; all three roles can be present in the same learning situation.',
  r: [
    'We treat it as **content** when we learn how it works, how to use it safely or how to solve problems with it. We use it as a **tool** for presenting, creating, practising or monitoring. As **access** it enables the pupil to perceive the content, operate the activity or express an answer.',
    'This is a didactic distinction for reflection; a device does not have to be put in one box for ever. The label “tablet” in the TK column does not yet explain the plan.'
  ],
  pr: 'If the pupil is learning why there is no sound, the settings are part of the content. If the tablet only displays a picture list, it has the role of a tool. If the switch makes selection possible, access is what matters.',
  past: 'Always treating technology only as a means of carrying out the task.',
  rel: ['tpack', 'dostop-vsebinska-pomoc', 'racunalnisko-opismenjevanje'],
  vir: 'P03, chapters 6 and 7'
},
{
  id: 'dostop-vsebinska-pomoc', p: 'p03', s: 'C', t: 'Access and content support',
  d: 'Access makes perceiving and operating possible (switch, magnification, screen reader, voice input); content support indicates what to choose or how to solve the problem.',
  r: [
    'If the pupil judges the next step himself and carries it out with the switch, the decision remains his. If the teacher states the correct choice at every step, we also record this support, regardless of the input device.',
    'We decide in advance what helps with access and what already gives a content answer. When checking, we keep the access and record or withdraw the content support.'
  ],
  pr: 'To test independence after a guided exercise we prepare a new example without content hints and keep the pupil’s usual way of access (P10). Removing the device with which the pupil makes selections would test something else.',
  past: 'Removing the access device as well when “fading support”.',
  rel: ['pedagoska-opora', 'umikanje-pomoci', 'kdo-odloca', 'funkcija-dostop-dosezek'],
  vir: 'P03, chapters 4 and 7'
},
{
  id: 'pedagoska-opora', p: 'p03', s: 'C', t: 'Pedagogical scaffolding',
  d: 'Help with learning a not yet mastered practice, adjusted according to needs and observed achievements.',
  r: [
    'The teacher can model the procedure, break it down, add a picture hint or prepare a partly worked example. Scaffolding should allow the pupil to take part in the very decision we are developing.',
    'If the objective is to choose the right step, constantly pointing at the correct button can take away exactly that decision.'
  ],
  pr: 'At first the teacher shows how to open the setting. Then Luka chooses the step with the help of a picture list. Once he can do this, the teacher no longer points to the correct symbol.',
  past: 'Treating support that gives the answer as neutral help with carrying out the task.',
  rel: ['umikanje-pomoci', 'dostop-vsebinska-pomoc', 'stopnjevanje-namigov'],
  vir: 'P03, chapter 7'
},
{
  id: 'umikanje-pomoci', p: 'p03', s: 'C', t: 'Fading support',
  d: 'Adjusting content support on the basis of observations, e.g. from modelling through a less direct hint to independent use; the access device stays in place.',
  r: [
    'This is not a compulsory sequence for every pupil and every task. If the pupil gets stuck, we check understanding and access and increase the support again if needed.',
    'An adapted keyboard or a switch can remain permanently. An external list can also be a sensible permanent support in everyday independent work, as long as it does not replace the decision we are developing. The aim is not to remove supports as quickly as possible, but better learning and meaningful independence.'
  ],
  pr: 'The switch stays, the hint is reduced: the switch provides access and does not solve the content problem for Luka.',
  past: '“After the first success we remove the switch to develop independence.”',
  rel: ['pedagoska-opora', 'dostop-vsebinska-pomoc'],
  vir: 'P03, chapter 7'
},
{
  id: 'konkretno-simbolno', p: 'p03', s: 'C', t: 'From concrete to symbolic',
  d: 'A principle by which we connect a concept with experience: we first present the same idea with objects, then with cards or symbols and later with commands.',
  r: [
    'Progression is not a race towards the screen: each representation should help understand the same idea.'
  ],
  pr: 'We first build a sequence with objects, then with cards, later with commands for a robot.',
  past: 'Considering a digital representation to be automatically a higher stage of learning.',
  rel: ['uporabi-spremeni-ustvari', 'tpack'],
  vir: 'P03, chapter 7'
},
{
  id: 'uporabi-spremeni-ustvari', p: 'p03', s: 'C', t: 'Use – Modify – Create', aka: ['Use–Modify–Create'],
  d: 'A pathway that starts with a working example: the pupil explores and uses it, modifies it purposefully and then designs a solution of their own.',
  r: [
    'The phases are not strictly linear: faced with a new challenge, the pupil can return to exploring a working example. To check understanding we ask what they expect after a change and why.'
  ],
  pr: 'The pupil runs a program for a robot, changes one command and predicts where the robot will move, then builds a sequence of their own.',
  past: 'Carrying out the phases mechanically, without predicting and justifying the changes.',
  rel: ['konkretno-simbolno', 'tpack'],
  vir: 'P03, chapter 7; Lee et al. (2011)'
},
{
  id: 'kdo-odloca', p: 'p03', s: 'C', t: 'Independence: who decides',
  d: 'When judging independence we are interested in who makes the decision, not merely who physically touches the device.',
  r: [
    'A pupil may communicate a choice by eye gaze or a symbol, while another person, by agreement, supports carrying it out. We separate this clearly in the record.',
    'We do not attribute the chosen adaptations to a diagnosis automatically; we try them out with the user and draw on professional collaboration. Effective support helps the pupil show knowledge; it does not hide who made the decision.'
  ],
  pr: 'Analysing a plan: the objective is choosing a command independently, but the teacher guides the pupil’s finger to the correct arrow. We describe the difference between the objective and the distribution of decision-making without judging the pupil’s abilities.',
  past: 'Taking physical execution by an adult’s hand as evidence of the pupil’s decision, or the other way round.',
  rel: ['dostop-vsebinska-pomoc', 'komunikacijski-partner', 'ucencevo-dejanje'],
  vir: 'P03, chapters 7 and 9'
},
{
  id: 'ucni-cilj', p: 'p03', s: 'D', t: 'Learning objective',
  d: 'A statement of what the pupil will know, under which conditions they will show it and what the teacher will observe.',
  r: [
    '“The pupil uses the app” is too vague for judging learning. An objective can include an accessible form of response without lowering the difficulty of the content; an oral explanation, a choice of symbols and a performance are different routes to evidence.',
    'When writing or reviewing a plan we ask: if we remove the name of the app, is the essential knowledge still clear?'
  ],
  pr: '“When the sound does not work, the pupil uses a picture list to choose and check a sensible next step.”',
  past: 'Writing the use of a device as the objective.',
  rel: ['ucencevo-dejanje', 'dokaz-ucenja', 'nacrtovalna-karta', 'tri-ravni'],
  vir: 'P03, chapter 8'
},
{
  id: 'ucencevo-dejanje', p: 'p03', s: 'D', t: 'The pupil’s action',
  d: 'What the pupil actually does during the activity; in a plan we recognise it by verbs such as recognises, compares, sorts, predicts, checks, justifies, corrects.',
  r: [
    'If the teacher carries out all the key steps while the pupil watches, the plan does not offer enough opportunity for demonstrated independent use. Modelling can be a suitable start; then we need an opportunity for the pupil to contribute the decision or the explanation.'
  ],
  pr: 'A mismatch: the objective is to justify the choice of a trustworthy source, but the activity is copying the first search result. A fix: the pupil compares two sources and names the criterion used.',
  past: 'Counting watching a demonstration as the pupil’s action.',
  rel: ['ucni-cilj', 'dokaz-ucenja', 'kdo-odloca'],
  vir: 'P03, chapter 8'
},
{
  id: 'dokaz-ucenja', p: 'p03', s: 'D', t: 'Evidence of learning',
  d: 'An observed response, action or product that is connected with the target knowledge and judged against criteria, with the circumstances and support clearly recorded.',
  r: [
    'A successful output does not yet explain understanding: pressing a switch that triggers a sound confirms that the sound was triggered, not whether the pupil understands how to check the audio output. Evidence for that objective is choosing a suitable step in a new situation and an accessible explanation of the choice.',
    'We also plan the conditions and criteria. We record an access barrier and a content error separately. We set the number of situations according to the objective; the three situations in the lecture are a teaching example, not a measurement standard.'
  ],
  pr: 'If the objective is to understand where a file is stored, a nice-looking document is not suitable evidence. More telling is that the pupil chooses the agreed folder, names the file and finds it again later.',
  past: 'Using clicking speed or the number of links collected as evidence when they do not match the objective.',
  rel: ['ucni-cilj', 'prenos', 'funkcija-dostop-dosezek', 'preizkus-mesto-uporabe'],
  vir: 'P03, chapter 8; P08, Concepts'
},
{
  id: 'nacrtovalna-karta', p: 'p03', s: 'D', t: 'Planning map',
  d: 'Seven components of an activity plan: objective, the pupil’s action, technology and its role, support and access, evidence, link to the frameworks, and context.',
  r: [
    'The record should be concrete enough for another teacher to understand what the pupil will do and what will be observed. Even a short activity allows thoughtful planning.',
    'The plan is the subject of reasoned review: a colleague checks whether the evidence fits the objective and whether the support preserves the pupil’s key decision; the author prepares a revised plan. In peer review each member can argue for one perspective (content, pedagogy, technology).'
  ],
  pr: 'Pupils in the 7th grade of the adapted programme with a lower educational standard write instructions for making a sandwich. A classmate carries out the instructions literally and reveals that the information on which slice to put the filling is missing.',
  past: 'Assessing open-ended plans by how well they match one model answer instead of by the quality of the justification.',
  rel: ['ucni-cilj', 'miselna-skladnost', 'nacrtovalna-vprasanja'],
  vir: 'P03, chapter 9 and the planning map'
},
{
  id: 'miselna-skladnost', p: 'p03', s: 'D', t: 'Cognitive alignment check',
  d: 'Before handing in a plan we imagine the pupil’s actions step by step and check whether they could complete the task successfully without the knowledge we want to check.',
  r: [
    'If the task could be solved by copying or guessing, we change the evidence or the activity. We also check whether the form of the answer requires an irrelevant skill, such as fast typing when the objective is judging information.'
  ],
  pr: 'Plan: “The teacher marks the correct answer in green, the pupil selects it with the switch; the evidence is three correct clicks.” The task can be solved without judgement, so the evidence does not fit the objective.',
  past: 'Counting correct answers as evidence without checking how they came about.',
  rel: ['nacrtovalna-karta', 'dokaz-ucenja'],
  vir: 'P03, chapter 9'
},
{
  id: 'racunalnisko-opismenjevanje', p: 'p03', s: 'D', t: 'ICT as content in the NIS programme',
  aka: ['Computer literacy', 'PP NIS', 'Adapted programme with a lower educational standard'],
  d: 'In the Slovenian adapted programme with a lower educational standard (PP NIS), computer literacy is a special education activity in grades 4, 5 and 6, one lesson per week.',
  r: [
    'The elective subject computer science in the last stage of basic education (curriculum from 2020) includes word processing, multimedia and computer networks. This explains why ICT can be a learning content in its own right.',
    'When planning we always check the programme and its curriculum; PP NIS is not the same as the special education programme.'
  ],
  pr: 'The curriculum objective “The pupil writes a simple algorithm for an everyday task” can be linked with the instructions for making a sandwich.',
  past: 'Equating the different adapted and special programmes.',
  rel: ['tri-vloge-tehnologije', 'ucni-cilj'],
  vir: 'P03, chapter 6; PP NIS curricula'
}
);
