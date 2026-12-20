/* P05 · How we learn from words, pictures and sound */
window.ATLAS.pojmi.push(
{
  id: 'vecpredstavnostno-ucenje', p: 'p05', s: 'A', t: 'Multimedia learning',
  d: 'Learning from words and pictures that complement each other meaningfully; several different media are not enough in themselves.',
  r: [
    'Words can be spoken or written; pictures include depictions of objects, diagrams, photos and animations. Learning value arises when the two representations complement each other in content. The number of media is not a measure of quality.',
    'The starting point of judgement is the pupil’s action: the quality of a video does not show in the number of effects, but in whether the pupil carries out the target procedure sensibly after learning. A successful viewing is not yet successful use.'
  ],
  pr: 'A photo of a speaker next to an explanation of its role helps build a connection; a decorative photo does not guarantee the same effect.',
  past: 'Counting two media on screen as two meaningfully connected representations.',
  rel: ['ctml', 'nacelo-vecpredstavnosti', 'koherenca'],
  vir: 'P05, chapters 1 and 2'
},
{
  id: 'ctml', p: 'p05', s: 'A', t: 'Cognitive theory of multimedia learning', aka: ['CTML'],
  d: 'A theory (Mayer) that explains understanding through two connected processing channels, the limited capacity of online processing and active cognitive work.',
  r: [
    'For design this means: we consider the relationship between the verbal and the pictorial representation, we do not load everything at once and we direct the pupil to the important relationships.',
    'The sensory modality and the mental representation are not the same. We perceive written words through vision and then organise them into a verbal representation; print is not a third channel. A picture and a long text therefore compete for visual attention. Speech usually enters through the auditory channel.',
    'The model describes processes; it does not sort pupils into fixed types and is not a map of individual brains.'
  ],
  pr: 'The diagram explains why a distant label causes searching and why a meaningful depiction of a relationship helps. It does not tell us the exact capacity of a specific pupil.',
  past: 'Concluding from the theory that every explanation must contain speech, or that we never need text.',
  rel: ['izbiranje-organizacija-integracija', 'delovni-spomin', 'odvecna-bistvena-generativna'],
  vir: 'P05, chapter 2 (P05, p. 8)',
  lit: [{ t: 'Mayer (2021): Multimedia Learning, 3rd edition' }]
},
{
  id: 'izbiranje-organizacija-integracija', p: 'p05', s: 'A', t: 'Selecting, organising and integrating',
  d: 'Three processes of meaningful learning: the pupil selects relevant words and images, organises them into a verbal and a pictorial representation, and integrates them with each other and with prior knowledge.',
  r: [
    '**Selecting** means directing attention to what is needed for the objective. **Organising** arranges the selected information into a coherent representation. **Integrating** connects the verbal and pictorial models with each other and with prior knowledge from long-term memory.',
    'If the pupil does not understand a term, simply replaying the recording may not remove the barrier; we need an explanation of the concept, a comparison or prior familiarisation with the component.'
  ],
  pr: 'The label “muted” has to become connected with the state of the speaker and the corresponding symbol, not remain a separate caption.',
  past: 'Expecting text and picture to connect by themselves because they are on the same screen.',
  rel: ['ctml', 'delovni-spomin', 'prostorska-bliznja'],
  vir: 'P05, chapter 2'
},
{
  id: 'delovni-spomin', p: 'p05', s: 'A', t: 'Working and long-term memory',
  d: 'Working memory is a system of limited online processing; long-term memory stores the knowledge and experience with which the pupil connects new content.',
  r: [
    'The availability of working memory resources depends on the task and on prior knowledge. Limited memory is not a recipe with four items: a unit can be an unfamiliar character or an already connected group of information. We do not universally prescribe four icons per page; we observe how many new relationships the pupil has to process at once.'
  ],
  pr: 'Someone who already knows a speaker as an object can connect a new icon with its role more quickly.',
  past: '“We put at most four items on each screen.”',
  rel: ['ctml', 'kognitivna-obremenitev', 'obrat-strokovnosti'],
  vir: 'P05, chapters 2 and 3'
},
{
  id: 'odvecna-bistvena-generativna', p: 'p05', s: 'B', t: 'Extraneous, essential and generative processing',
  d: 'Three kinds of cognitive work: extraneous processing arises from presentation demands that do not serve the objective; essential processing from the difficulty of the content relative to prior knowledge; generative processing is work for meaning.',
  r: [
    'Not every effort is undesirable. The aim is not to remove thinking, but to free resources for it. We **reduce extraneous** processing (e.g. remove unrelated music), **manage essential** processing (an introduction to the components, meaningful steps) and **foster generative** processing (a question about why a step would help).',
    'If we merely shorten a demanding explanation to unconnected keywords, we may also remove relationships that the pupil needs. Less content is not automatically a better explanation.'
  ],
  pr: 'Searching for a distant legend and matching delayed speech are extraneous processing; understanding what “output device” means is essential; explaining why mute has to be checked first is generative.',
  past: 'Counting harder or longer work as deeper learning, or easier work as evidence of better learning.',
  rel: ['koherenca', 'segmentiranje', 'generativna-dejavnost', 'kognitivna-obremenitev'],
  vir: 'P05, chapter 3 and appendix A1'
},
{
  id: 'kognitivna-obremenitev', p: 'p05', s: 'B', t: 'Cognitive load theory', aka: ['Intrinsic load', 'Germane load'],
  d: 'A theory (Sweller et al.) that relates load to the complexity of interacting content elements relative to knowledge (intrinsic) and to the demands of the presentation (extraneous).',
  r: [
    'Mayer’s generative processing and germane load are related but not identical constructs. The current view does not treat germane load as a third independent box added to intrinsic and extraneous load, but as resources devoted to dealing with intrinsic complexity.',
    'In design the key question is which part we devote the available resources to. We do not merge the theories into one list of boxes.'
  ],
  pr: 'The pupil has to learn new symbols, their names and roles at the same time: intrinsic complexity is high, so pre-training the components helps.',
  past: 'Adding up three types of load as independent quantities.',
  rel: ['odvecna-bistvena-generativna', 'delovni-spomin', 'ocena-napora'],
  vir: 'P05, chapter 3'
},
{
  id: 'obrat-strokovnosti', p: 'p05', s: 'B', t: 'Expertise reversal effect',
  d: 'Support that benefits a novice can become redundant or disruptive for someone with expertise.',
  r: [
    'A novice has to coordinate new symbols, names and roles, while an expert treats them as a connected whole. A worked example helps the novice, while over-explaining what is already mastered hinders the expert.',
    'We check prior knowledge in the specific task; we do not infer from a diagnosis or a year of study what an individual already understands.'
  ],
  pr: 'An expert has to go through all the introductory steps of the video. We offer a short overview and a move to a more demanding example; the objective and the criteria stay the same.',
  past: 'Offering everyone the same amount of support regardless of prior knowledge.',
  rel: ['predhodno-ucenje', 'segmentiranje', 'delovni-spomin'],
  vir: 'P05, chapter 3; Kalyuga (2007)'
},
{
  id: 'ucni-stili', p: 'p05', s: 'B', t: 'Learning styles meshing hypothesis', aka: ['Learning styles'],
  d: 'The assumption that adapting teaching to a pupil’s supposed fixed type (e.g. “auditory”, “visual”) improves learning; it lacks adequate research support.',
  r: [
    'A preference is not evidence of a learning style: someone may prefer listening, but that does not mean they will learn better if all teaching is adapted to an auditory type.',
    'Functional access, however, remains a real need: if a pupil cannot hear speech, they need another route to the information. UDL offers meaningful options according to the barriers and the objective.'
  ],
  pr: '“Because our pupils are visual types, we leave out speech” is an unfounded conclusion; a justified decision comes from the content, the objective and access.',
  past: 'Replacing a functional need for access with a “learning style”.',
  rel: ['udl', 'modalnost'],
  vir: 'P05, chapter 3; Pashler et al. (2008)'
},
{
  id: 'ocena-napora', p: 'p05', s: 'B', t: 'Effort rating and evidence of learning',
  d: 'A subjective rating of effort complements evidence of performance, but on its own does not show understanding or transfer of knowledge.',
  r: [
    'The experiment with counting in sevens in the lecture draws attention to design and to the experience of effort. Different sequences, the order and practice affect the result, so a classroom comparison alone does not prove a cause.',
    'In a redesign, besides the effort rating we collect correctness, justification, independence and performance in a changed situation.'
  ],
  pr: 'On day one 3 of 5 correct (effort 7/9), on day two after the redesign 4 of 5 (effort 4/9), but with one content hint and with the voice, labels and segmentation changed at the same time. The conclusion “segmenting has been shown to improve understanding for all pupils” is not justified.',
  past: 'Declaring lower effort to be evidence of better learning.',
  rel: ['kognitivna-obremenitev', 'dokaz-ucenja', 'omejen-sklep'],
  vir: 'P05, chapter 3; final task “What do the data on the redesign allow us to conclude?”'
},
{
  id: 'koherenca', p: 'p05', s: 'C', t: 'Coherence',
  d: 'Removing interesting but irrelevant words, pictures and sounds while keeping the necessary relationships, orientation and support.',
  r: [
    'We judge an element by its function: what information it carries, which relationship it explains and what happens if we remove it. A heading, a step number and clear feedback are not extraneous just because they add words.',
    'Coherence does not demand a cold environment or a general ban on pictures; it demands a justified relationship between the objective and the elements present. For a different objective (e.g. recognising rhythm) music can be the central content.'
  ],
  pr: 'From Luka’s video we remove the dancing mascot and the music, which make it harder to judge whether the device’s sound works; we keep the heading and the step number.',
  past: 'A clean page without the important relationships can be less understandable than a meaningfully labelled picture.',
  rel: ['odvecna-bistvena-generativna', 'poudarjanje', 'redundanca'],
  vir: 'P05, chapter 4 (P05, p. 12)'
},
{
  id: 'poudarjanje', p: 'p05', s: 'C', t: 'Signalling', aka: ['Signaling', 'Cueing'],
  d: 'Directing attention and showing structure with meaningful verbal, pictorial or vocal cues.',
  r: [
    'An arrow, an outline, numbering or an emphasised word shows where to look and how the explanation is organised. A cue should appear when the part is important and should not obscure its appearance.',
    'Signalling is not a competition for attention: if all buttons have equally strong outlines or an arrow flashes unrelated to the explanation, the signal becomes a distraction. The meaning of a cue remains understandable without colour and without animation.'
  ],
  pr: 'An outline and a short label “volume” next to the right button at the moment of the explanation. Instead of “press the red button” we add a visible word label, a shape or a symbol.',
  past: 'Using several flashing arrows at once, or colour as the only carrier of an instruction.',
  rel: ['koherenca', 'barva-ni-edina', 'casovna-bliznja', 'gibanje-utripanje'],
  vir: 'P05, chapter 4 (P05, p. 13); P08'
},
{
  id: 'redundanca', p: 'p05', s: 'C', t: 'Redundancy',
  d: 'The risk of unnecessary duplication, especially of a long identical text alongside a complex picture and speech; it is not a reason for removing necessary access.',
  r: [
    'When a complex picture is accompanied by speech and a long identical text, the pupil has to coordinate reading, listening and looking. The problem is not every repeated word, but the relationship between the demands of the presentation, the pace and the pupil’s needs. A short label next to part of a picture has a different function from a whole paragraph.',
    'Text is useful for a new term, a foreign language, self-paced study or when speech is not accessible. **Captions are not redundant decoration**: recorded speech and important sounds in synchronised media need captions (WCAG 1.2.2). The redundancy principle is not a reason to deny access to deaf and hard-of-hearing people.'
  ],
  pr: 'We replace a long paragraph that the voice reads word for word with a key label next to part of the diagram; we keep accessible captions.',
  past: '“We remove the captions because of redundancy.”',
  rel: ['modalnost', 'podnapisi', 'koherenca'],
  vir: 'P05, chapter 6 (P05, p. 16)'
},
{
  id: 'prostorska-bliznja', p: 'p05', s: 'C', t: 'Spatial contiguity',
  d: 'We place a word clearly and close to the part of the picture it refers to.',
  r: [
    'A distant legend requires matching numbers, looking back and forth and holding information; attention is spent on orientation instead of understanding.',
    'Proximity must keep things visible: a label must not cover a button. On a small screen we check whether the label still belongs to the same part after reflow. For non-visual access we need a description of the relationship and an accessible name for the right control.'
  ],
  pr: 'On the left the leaf, stem and roots are numbered 1–3 with a legend below; on the right each name is next to the corresponding part of the plant. The content is the same, there is less searching.',
  past: 'Trying to solve a spatial problem with faster speech.',
  rel: ['casovna-bliznja', 'poudarjanje', 'besedilna-alternativa'],
  vir: 'P05, chapter 5 (P05, p. 14)'
},
{
  id: 'casovna-bliznja', p: 'p05', s: 'C', t: 'Temporal contiguity',
  d: 'We synchronise the related explanation with the event shown.',
  r: [
    'If the voice says “press” three seconds after the press is shown, the pupil has to hold the event in mind and connect it with the word afterwards. The cue at the button, the short label and the speech should refer to the same moment.',
    'Simultaneity applies to a connected unit, not to all steps at once; this is why it works together with segmenting. A pause for reflection afterwards is not the same as an unintended delay of the instruction.'
  ],
  pr: 'A distant legend is a spatial problem, delayed speech a temporal one. Both increase extraneous processing, but they need different solutions.',
  past: 'We do not solve every problem with words and pictures with the same principle.',
  rel: ['prostorska-bliznja', 'segmentiranje', 'zvocni-opis'],
  vir: 'P05, chapter 5; P08, chapter 3'
},
{
  id: 'segmentiranje', p: 'p05', s: 'D', t: 'Segmenting',
  d: 'Dividing a complex explanation into meaningful segments, between which the pupil controls the progress.',
  r: [
    'Segments follow the logic of the procedure and the actions, not an arbitrary number of seconds. Cutting in the middle of an important relationship makes understanding worse. Each segment should contain a connected unit: a demonstration, a short explanation and an action.',
    'The control must really be usable: Next, Back and Repeat buttons with clear names, visible focus, reachable with the pupil’s way of operating. Didactic segmenting is broader than the minimum WCAG requirements on time limits and moving content; we judge both levels. Segmenting does not mean that the pupil never sees the whole.'
  ],
  pr: 'We divide Luka’s video into checking the volume, mute and the speaker. Luka continues on his own and can repeat a step.',
  past: 'Counting cutting into equal parts as the pupil controlling their learning.',
  rel: ['predhodno-ucenje', 'casovna-bliznja', 'video-poziv', 'predvajalnik'],
  vir: 'P05, chapter 7; P08, chapter 3; Rey et al. (2019)'
},
{
  id: 'predhodno-ucenje', p: 'p05', s: 'D', t: 'Pre-training',
  d: 'Before the explanation of how something works, the pupil learns the names and roles of the key components.',
  r: [
    'This is not learning the whole procedure in advance, but preparation so that the pupil can later follow the relationships between the parts. We check actual prior knowledge and do not repeat everything to everyone in the same way.',
    'We check meaning, not just recognition of a picture: a pupil can point to a familiar icon without understanding its role. The answer can be a choice, an action, speech or AAC.'
  ],
  pr: 'Before the procedure Luka connects the object speaker with its symbol and its role; then he also learns the symbols “volume” and “muted”.',
  past: 'Understanding pre-training as an additional, longer introduction without checking meaning.',
  rel: ['segmentiranje', 'obrat-strokovnosti', 'konkretno-simbolno'],
  vir: 'P05, chapter 7 (P05, p. 17)'
},
{
  id: 'modalnost', p: 'p05', s: 'D', t: 'Modality',
  d: 'The principle that, under certain conditions, speech alongside a complex picture relieves visual processing compared with extensive on-screen text.',
  r: [
    'The principle assumes that the pupil perceives and understands the speech and that the segment is not too long or impossible to replay. Spoken information passes quickly, so the pupil’s control, replay and a short written note of key terms remain important.',
    'When sound does not work, speech cannot be the only carrier of the instruction. Key information must also be accessible without sound.'
  ],
  pr: 'An instruction on fixing a sound problem also needs a visual route: the button and its state, an understandable symbol and a short label. Captions support readers; Luka, as a non-reader, also needs a pictorial representation and an action.',
  past: 'Applying modality without its conditions: perceivable speech, understandable language and a manageable pace.',
  rel: ['redundanca', 'ucni-stili', 'preizkus-brez-kanala'],
  vir: 'P05, chapter 6 (P05, p. 18); Leahy and Sweller (2011)'
},
{
  id: 'nacelo-vecpredstavnosti', p: 'p05', s: 'E', t: 'Multimedia principle',
  d: 'Words and meaningful pictures together support the building of connected representations better than words alone, if the picture adds meaning.',
  r: [
    'Decoration does not guarantee a learning effect. In the classification of fifteen principles in the lecture appendix, this basic principle is placed among the supports for generative processing. The principles are not fifteen compulsory additions to every material.'
  ],
  pr: 'We connect a depiction of the speaker’s state with a short explanation of what it means.',
  past: 'Adding a picture that does not contribute to understanding the relationship.',
  rel: ['vecpredstavnostno-ucenje', 'generativna-dejavnost'],
  vir: 'P05, “15 principles: purpose, condition and example”'
},
{
  id: 'personalizacija', p: 'p05', s: 'E', t: 'Personalisation', aka: ['Personalization'],
  d: 'A conversational, direct style of address that invites meaningful processing and remains respectful of age, independence and the difficulty of the objective.',
  r: [
    '“Look at the button on the edge of the tablet” can invite action more clearly than a long impersonal sentence. Conversational does not mean diminutives, excessive familiarity or a childish tone. The text still expresses precisely the relationship being learned.'
  ],
  pr: '“Look at the symbol next to the button and say what will change after you press it.”',
  past: 'Replacing a conversational style with a childish tone for older pupils and students.',
  rel: ['glas', 'utelesenje'],
  vir: 'P05, chapter 8 (P05, p. 19)'
},
{
  id: 'glas', p: 'p05', s: 'E', t: 'Voice principle',
  d: 'We use a clear and friendly voice suitable for learning; clarity, understandable language, pace and the possibility of replay matter.',
  r: [
    'The principle is not a licence to claim that every human recording is better than every synthesised one. In the study cited in the lecture there was no statistically significant difference in learning outcomes between a modern synthesised voice and a human voice; this is not yet proof of general equivalence.',
    'A familiar synthesised voice can be part of a pupil’s communication system (AAC). Research on voice in multimedia explanations does not directly prove the effectiveness of that system for communication; we do not change a familiar voice because of a general formula.'
  ],
  pr: 'We choose an understandable pronunciation of terms and allow a segment to be replayed.',
  past: '“A human voice is always better, so AAC is not suitable.”',
  rel: ['personalizacija', 'aak', 'tts'],
  vir: 'P05, chapter 8; Dinçer et al. (2022)'
},
{
  id: 'slika-govorca', p: 'p05', s: 'E', t: 'Image principle',
  d: 'Adding the speaker’s image does not in itself improve learning; the image can be essential to the content, for example for sign language or lip-reading.',
  r: [
    'A face can take up space without contributing to the objective. It is different when the face, lips or gestures are necessary for the content.'
  ],
  pr: 'We keep the speaker’s face when it carries content, for example important information for lip-reading; but we do not shrink an important view of the device just for decoration.',
  past: '“We add the lecturer’s face to every shot because it guarantees better learning outcomes.”',
  rel: ['utelesenje', 'koherenca'],
  vir: 'P05, chapter 8'
},
{
  id: 'utelesenje', p: 'p05', s: 'E', t: 'Embodiment',
  d: 'Meaningful gestures, gaze and facial expressions of a speaker or character that direct attention to an important part of the explanation.',
  r: [
    'The benefit comes from a meaningful social cue connected with the content. A character that only dances at the edge does not do the same job as a character that points to the right button while explaining. Gestures must be synchronised and must not cover the essential display.'
  ],
  pr: 'During the explanation the character points to the speaker’s connector.',
  past: '“The avatar should move all the time, because more movement means stronger embodiment.”',
  rel: ['slika-govorca', 'poudarjanje', 'personalizacija'],
  vir: 'P05, chapter 8'
},
{
  id: 'potopitev', p: 'p05', s: 'E', t: 'Immersion',
  d: 'A more immersive presentation (3D, VR) is not automatically more effective than a clear 2D presentation; we judge the objective, the additional demands and evidence of use.',
  r: [
    'We choose VR if the objective requires its spatial possibilities and testing confirms its usability. We separate success in the VR environment from transfer to the target device.'
  ],
  pr: 'A pupil clicks correctly in VR but cannot carry out the procedure on an ordinary device. We check which cues are tied only to VR and prepare practice and evidence on the target device.',
  past: '“VR will certainly improve learning.”',
  rel: ['prenos', 'nacelo-vecpredstavnosti'],
  vir: 'P05, chapter 8'
},
{
  id: 'generativna-dejavnost', p: 'p05', s: 'E', t: 'Generative activity',
  d: 'An activity in which the pupil transforms the content meaningfully: predicts, explains, summarises, draws a relationship or applies a procedure in a new situation.',
  r: [
    'The activity is guided, accessible and directly connected with the objective. It must be feasible with the pupil’s mode of communication; a long written answer is not the only route to demanding thinking.',
    'Before the task we show the objective and the criteria; feedback says what the choice shows, which relationship is still not right, and offers a feasible next step (P07).'
  ],
  pr: 'The question “What will you check if the icon is already on but there is still no sound?” requires connecting a state with an action.',
  past: 'Counting repetition of the same click as generative work.',
  rel: ['odvecna-bistvena-generativna', 'icap', 'klik-razumevanje'],
  vir: 'P05, chapter 9'
},
{
  id: 'klik-razumevanje', p: 'p05', s: 'F', t: 'A click does not reveal the thinking',
  d: 'The same click can mean guessing, recognising a memorised position or a reasoned decision; so we place the question in context and, if needed, ask for a reason, a prediction or application to a new case.',
  r: [
    'Even a multiple-choice task can require analysis if the options are plausible and the decision rests on an important condition. Difficulty does not depend only on the type of answer.',
    'Transfer tests understanding beyond the familiar display: we change the position of the buttons, the way of display or a functional condition, while keeping the essential problem.'
  ],
  pr: 'Twelve correct clicks show success in a familiar task, but they are not sufficient evidence of transfer. We add a case with a different layout.',
  past: 'Counting the number of clicks, time and how much the material is liked as evidence of understanding.',
  rel: ['prenos', 'icap', 'dokaz-ucenja'],
  vir: 'P05, chapter 9'
},
{
  id: 'snemalna-knjiga', p: 'p05', s: 'F', t: 'Shooting script',
  d: 'A segment-by-segment plan of a video: for each segment we write what the pupil sees and hears, which label helps, what they do, which principle justifies the solution and how we check the effect.',
  r: [
    'We add access without sound, control of pace and checking on a different device. Peer review looks for connections between the objective, the design, the response and the evidence, not just for the names of principles.',
    'Luka’s draft has six barriers: a dancing mascot with music; a long paragraph read out by the voice; a legend far from the buttons; speech three seconds after the action; the unexplained term “output device”; 40 seconds without a pause or a task.'
  ],
  pr: 'The redesigned shooting script: before the start, three concepts (volume, muted, speaker); then three segments, each with one step, a picture and a short label that carry the instruction even without sound, and Next and Repeat buttons.',
  past: 'Counting an aesthetic improvement as evidence of accessibility or learning.',
  rel: ['segmentiranje', 'zgodboris', 'koherenca'],
  vir: 'P05, chapters 1 and 9 (P05, pp. 2 and 27)'
}
);
