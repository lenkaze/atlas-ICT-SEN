/* Chapters (lectures) and concept groups.
   Concepts are added by p01.js … p10.js; learning paths and case studies by poti.js.
   The group letter (A, B, …) is part of the concept code, e.g. P06-E1. */
window.ATLAS = {
  poglavja: [
    {
      id: 'p01', oznaka: 'P01', naslov: 'ICT: function, access and the learning objective',
      opis: 'The introductory lecture separates three questions: what the technology does with data, whether the pupil can perceive and operate it, and what the pupil shows with it about their knowledge. Professional frameworks get a first, very short introduction.',
      cilji: ['Explain the basic functions of ICT.', 'Distinguish technical function, access and learning achievement.', 'Justify an adaptation of operation that preserves the learning objective.', 'Recognise the purpose of the DigComp, DigCompEdu and TPACK frameworks.'],
      vodic: { datoteka: 'gradiva/P01_interaktivno_gradivo.html', naslov: 'P01 · interactive material (in Slovenian)' },
      skupine: [
        { id: 'A', naslov: 'What ICT is', opis: 'What belongs to information and communication technologies and why we think of ICT as a system of devices, programs, networks, data and people.' },
        { id: 'B', naslov: 'From input to output', opis: 'The input–processing–output model with storage: the steps by which a pupil’s action becomes a response of the device, and where the path can break.' },
        { id: 'C', naslov: 'Three levels of judgement', opis: 'We separate what the technology does, whether the pupil can use it and what the pupil shows with regard to the learning objective; a decision about technology is a professional one.' },
        { id: 'D', naslov: 'Access in a learning task', opis: 'We check access along the whole learning path, from the instruction to the feedback, including a simple test without a mouse.' },
        { id: 'E', naslov: 'Professional frameworks', opis: 'Frameworks and questions that help us plan an ICT activity on solid grounds rather than out of enthusiasm for a tool.' }
      ]
    },
    {
      id: 'p02', oznaka: 'P02', naslov: 'ICT and how digital technology works',
      opis: 'We follow the path of data from an action to a perceivable result. Along the way we separate intention, detected event and program response, file and format, working memory and storage, and the procedure of the “digital path detective”.',
      cilji: ['Describe the path of an action through input, processing, output, storage and network.', 'Separate an observation from an explanation and formulate two testable hypotheses.', 'Plan one controlled test and interpret the result with caution.', 'Explain the difference between renaming and converting, and between text and an image of text.'],
      vodic: { datoteka: 'gradiva/P02_vodic.html', naslov: 'P02 · interactive guide (in Slovenian)' },
      skupine: [
        { id: 'A', naslov: 'From data to meaning', opis: 'Data become information only in context; a digital record is an agreed way of writing data down with bits.' },
        { id: 'B', naslov: 'Following one action', opis: 'We follow one action, such as a press or a touch, through the hardware, the operating system and the application to the program response.' },
        { id: 'C', naslov: 'Files and formats', opis: 'What a format tells us, why renaming the extension is not converting, and why an image of text is not text.' },
        { id: 'D', naslov: 'Storage, cloud and network', opis: 'Where data are during work and after saving, what happens in the cloud and how we check that a submission really succeeded.' },
        { id: 'E', naslov: 'Digital path detective', opis: 'A procedure for finding a barrier: from a testable hypothesis through a controlled test to a cautious interpretation of the result.' },
        { id: 'F', naslov: 'Going deeper A1–A4', opis: 'Optional extensions on bits and bytes, character encoding, raster and vector images, and transfer speed.' }
      ]
    },
    {
      id: 'p03', oznaka: 'P03', naslov: 'Digital competence and lesson planning',
      opis: 'From the question “Does the device work?” to the question “What does the pupil understand and decide?”. The lecture links DigComp 3.0, DigCompEdu and TPACK with planning the objective, the pupil’s action, access and evidence.',
      cilji: ['Distinguish the pupil’s digital competence, the teacher’s pedagogical work and the interplay of content, pedagogy and technology.', 'Tell access apart from content support and plan the fading of support.', 'Align the objective, the pupil’s action, access and evidence of learning in a planning map.'],
      vodic: { datoteka: 'gradiva/P03_razsirjeni_vodic.html', naslov: 'P03 · extended guide (in Slovenian)' },
      skupine: [
        { id: 'A', naslov: 'Digital competence', opis: 'What it means to be digitally competent and how to describe an achievement precisely: with the action, the circumstances and the support.' },
        { id: 'B', naslov: 'Three frameworks', opis: 'DigComp 3.0 for citizens, DigCompEdu for educators and TPACK for lesson planning; we choose the framework according to what we are judging.' },
        { id: 'C', naslov: 'Roles of technology and support', opis: 'Technology can be content, a tool or a means of access; we separate access from content support and plan the fading of support.' },
        { id: 'D', naslov: 'From objective to evidence', opis: 'From the learning objective through the pupil’s action to evidence of learning; the planning map connects all the links.' }
      ]
    },
    {
      id: 'p04', oznaka: 'P04', naslov: 'Digital resources, copyright and open licences',
      opis: 'From the question “Where can I find a picture?” to a justified decision “What may I do with it and under which conditions?”. The common thread is Luka’s picture list with items A–F, which differ in origin and in conditions.',
      cilji: ['Distinguish an idea, a work of authorship, the author, the rights holder and a copy.', 'For a specific use of a resource, find the legal basis and state the conditions that decide.', 'Compare use in the classroom, in a secure electronic environment and on the public web.', 'Distinguish an accessible format, a content adaptation and a collection of separate works.', 'Read a licence, compose a TASL attribution and document origin and changes.'],
      vodic: { datoteka: 'gradiva/P04_razsirjeni_vodic.html', naslov: 'P04 · extended guide (in Slovenian)' },
      skupine: [
        { id: 'A', naslov: 'Work and author', opis: 'When a creation is a work of authorship, who the author is and why an idea by itself is not protected.' },
        { id: 'B', naslov: 'Rights and copies', opis: 'Moral and economic rights, how long they last, and the difference between the author, the rights holder and the owner of a copy.' },
        { id: 'C', naslov: 'Routes to permitted use', opis: 'First we describe what we will do with the resource, then we choose a route: public domain, a licence, permission or a statutory exception.' },
        { id: 'D', naslov: 'Classroom, e-classroom and public web', opis: 'What the law allows in face-to-face teaching and in electronic teaching in a secure environment, but not on the public web.' },
        { id: 'E', naslov: 'Accessible format', opis: 'The exception for the benefit of persons with disabilities and the difference between a non-content adjustment and a content adaptation.' },
        { id: 'F', naslov: 'Creative Commons licences', opis: 'The BY, SA, NC and ND conditions, CC0, and choosing a licence for one’s own material and for adaptations.' },
        { id: 'G', naslov: 'Finding, attributing and recording', opis: 'How to find and check a resource, attribute it with TASL and keep a record of the resources used.' }
      ]
    },
    {
      id: 'p05', oznaka: 'P05', naslov: 'How we learn from words, pictures and sound',
      opis: 'The cognitive theory of multimedia learning explains why the same content, presented differently, places different demands on the pupil. With Luka’s video and its six barriers we meet Mayer’s principles and their limits for pupils with special educational needs.',
      cilji: ['Use CTML to explain selecting, organising and integrating verbal and pictorial information.', 'Distinguish types of cognitive processing and adapt support to prior knowledge and functional access.', 'Choose a Mayer principle for a specific barrier and explain the limits of its use.', 'Redesign a multimedia explanation while preserving the objective, accessibility and the pupil’s control.', 'Plan a generative task, feedback and evidence of transfer.'],
      vodic: { datoteka: 'gradiva/P05_razsirjeni_vodic.html', naslov: 'P05 · extended guide (in Slovenian)' },
      skupine: [
        { id: 'A', naslov: 'Theory of multimedia learning', opis: 'How we learn from words and pictures: two channels, limited capacity and active processing in working memory.' },
        { id: 'B', naslov: 'Processing and load', opis: 'Extraneous, essential and generative processing; why a rating of effort alone is not evidence of learning and why learning styles are not a good starting point.' },
        { id: 'C', naslov: 'Reducing extraneous processing', opis: 'Principles that remove what is unnecessary: coherence, signalling, redundancy, and spatial and temporal contiguity.' },
        { id: 'D', naslov: 'Managing essential processing', opis: 'How to divide and prepare demanding content: segmenting, pre-training and modality.' },
        { id: 'E', naslov: 'Fostering generative processing', opis: 'Principles that encourage sense-making: pictures with words, personalisation, voice, embodiment and the learner’s own activity.' },
        { id: 'F', naslov: 'From click to evidence', opis: 'A click does not yet show understanding; a storyboard links the scene, its purpose and the evidence.' }
      ]
    },
    {
      id: 'p06', oznaka: 'P06', naslov: 'Accessible and inclusive learning materials',
      opis: 'In an online task Luka scores 0 out of 3, yet on paper he answers correctly by pointing. The lecture separates designing for variability (UDL), accessibility of materials (WCAG) and individual support, and links barrier, criterion, fix and evidence.',
      cilji: ['Distinguish UDL, accessibility of materials and individual support, and explain how they connect.', 'Link a barrier to a WCAG criterion or a UDL principle and propose a sensible fix.', 'Judge whether an adaptation preserves the learning objective and does not give away the answer.', 'Plan a technical check, a manual test and a test with the pupil, and state the limits of the findings.'],
      vodic: { datoteka: 'gradiva/P06_razsirjeni_vodic.html', naslov: 'P06 · extended guide (in Slovenian)' },
      gradiva: [
        { datoteka: 'gradiva/P06_razsirjeni_vodic.html', naslov: 'P06 · extended guide (in Slovenian)' },
        { datoteka: 'gradiva/P06_laboratorij_dostopno_e_gradivo.html', naslov: 'Accessible e-material · learning lab (in Slovenian)' }
      ],
      skupine: [
        { id: 'A', naslov: 'Barrier and result', opis: 'What the result of an online task actually measures and why we understand a barrier as a relationship between the pupil, the task and the material.' },
        { id: 'B', naslov: 'UDL, accessibility and individual support', opis: 'Three different but connected approaches: designing for variability, accessible material and support for an individual pupil.' },
        { id: 'C', naslov: 'WCAG 2.2', opis: 'The structure of the guidelines, the four principles (perceivable, operable, understandable, robust) and levels A, AA and AAA.' },
        { id: 'D', naslov: 'Structure and text alternatives', opis: 'Meaningful headings, names of controls and text alternatives that describe the purpose and do not give away the answer.' },
        { id: 'E', naslov: 'Contrast and colour', opis: 'Contrast of text and graphical objects, and information that does not depend on colour alone.' },
        { id: 'F', naslov: 'Operating the task', opis: 'Keyboard, visible focus, an alternative to dragging, a large enough target and adjustable time.' },
        { id: 'G', naslov: 'Checking accessibility', opis: 'Automated checker, manual and user testing, and evidence that the fix really helped.' },
        { id: 'H', naslov: 'Going deeper: zoom, documents, law', opis: 'Optional extensions on zoom and reflow, text spacing, the CSS pixel, accessible documents and legislation.' }
      ]
    },
    {
      id: 'p07', oznaka: 'P07', naslov: 'Digital interactivity and feedback',
      opis: 'After three choices Luka gets a point. Can he explain what the crossed-out speaker means? The lecture breaks a responsive task down into event, state, rule and response, introduces ICAP and shows how feedback guides the next step.',
      cilji: ['Describe the event, state, rule and response in a specific task.', 'Judge what the pupil is doing cognitively and what their product tells us about it.', 'Separate usage data from evidence of understanding and state the limits of inference.', 'Design an accessible response to an error with a reason and a next step.', 'Plan levels of hints, a retry and a new example for checking application.'],
      vodic: { datoteka: 'gradiva/P07_razsirjeni_vodic.html', naslov: 'P07 · extended guide (in Slovenian)' },
      skupine: [
        { id: 'A', naslov: 'How a responsive task works', opis: 'Event, state, rule and response: what the app detects, what it remembers and how it responds; the rules are pedagogical decisions.' },
        { id: 'B', naslov: 'Cognitive engagement', opis: 'The ICAP framework distinguishes passive, active, constructive and interactive activity; we adapt the mode of expression and keep the cognitive goal.' },
        { id: 'C', naslov: 'Usage data', opis: 'What an entry in a usage log really tells us and what we cannot read from it.' },
        { id: 'D', naslov: 'Feedback', opis: 'From a system confirmation to learning feedback: where am I going, how am I doing and where to next, in an accessible form.' },
        { id: 'E', naslov: 'Hint, retry and transfer', opis: 'Graduated hints, a retry as new evidence, and checking transfer to a new example.' }
      ]
    },
    {
      id: 'p08', oznaka: 'P08', naslov: 'Accessible audio, video and animation',
      opis: 'The caption [beep] tells Maja that a sound was heard. Tim, however, still does not know which button to press if the video only shows it. The lecture separates barriers by channel, alternatives by purpose, and access from learning.',
      cilji: ['Choose between video, animation and an image sequence according to the learning objective.', 'Distinguish captions, a transcript, a descriptive transcript and audio description.', 'Justify, for a specific example, what an accessible alternative must include.', 'Recognise loss of information during capture, editing, export or playback.', 'Prepare a storyboard and a test record that separate the plan from the observation and access from learning.'],
      vodic: { datoteka: 'gradiva/P08_razsirjeni_vodic.html', naslov: 'P08 · extended guide (in Slovenian)' },
      skupine: [
        { id: 'A', naslov: 'Channel and meaning', opis: 'What happens to information if the pupil cannot perceive one channel (sound or picture), and how to offer it through several routes.' },
        { id: 'B', naslov: 'Capture and recording', opis: 'How to capture clear speech and what sample rate and bit depth mean.' },
        { id: 'C', naslov: 'Explaining over time', opis: 'Video modelling, video prompting, and choosing between animation and an image sequence.' },
        { id: 'D', naslov: 'Text and audio alternatives', opis: 'Captions, transcript, audio description, descriptive transcript and WebVTT: which information each alternative replaces.' },
        { id: 'E', naslov: 'File and player', opis: 'Container and codec, burned-in and closed captions, compression, and the player as part of accessibility.' },
        { id: 'F', naslov: 'Testing and storyboard', opis: 'Testing where the video will be used, and a video plan that includes the alternatives already in the storyboard.' }
      ]
    },
    {
      id: 'p09', oznaka: 'P09', naslov: 'Assistive technology',
      opis: 'How can a pupil read the instruction, carry out an experiment and tell the group what they observed on their own? Assistive technology as a device, a system and a service: access to instructions, communication with AAC, TTS, STT and OCR conversions, switch access and counting highlights, decision-making with SETT and interpreting Luka’s data.',
      cilji: ['Explain assistive technology as a device, a system and a service.', 'Separate access support from a content hint with regard to the learning objective.', 'In a chosen step, recognise the barrier and find the link in the access chain that causes it.', 'Compare selection and scanning methods and calculate the path to the target.', 'Use the SETT framework to plan a trial and draw a limited conclusion from the data.'],
      vodic: { datoteka: 'gradiva/P09_razsirjeni_vodic.html', naslov: 'P09 · extended guide (in Slovenian)' },
      gradiva: [
        { datoteka: 'gradiva/P09_razsirjeni_vodic.html', naslov: 'P09 · extended guide (in Slovenian)' },
        { datoteka: 'gradiva/P09_dostopna_vaja.html', naslov: 'P09 · accessible exercise (in Slovenian)' },
        { datoteka: 'gradiva/P09_podporna_tehnologija_v_praksi.html', naslov: 'Assistive technology in practice · story app (in Slovenian)' },
        { datoteka: 'gradiva/P09_simulator_stikala.html', naslov: 'Switch simulator and materials for stations (in Slovenian)' },
        { datoteka: 'gradiva/P09_studijska_literatura.html', naslov: 'Study literature: assistive technology (in Slovenian)' }
      ],
      skupine: [
        { id: 'A', naslov: 'The role of support', opis: 'Assistive technology as a device, a system and a service; support provides access, while the cognitive step of the learning objective remains the pupil’s.' },
        { id: 'B', naslov: 'Access to instructions', opis: 'Magnifier, screen reader, braille display and remote microphone: how the pupil finds, hears or feels the instruction and uses it in the task.' },
        { id: 'C', naslov: 'Participation and communication', opis: 'From an intended movement to input, and communication with AAC, in which the pupil composes, corrects and initiates the message.' },
        { id: 'D', naslov: 'Conversions and meaning', opis: 'TTS, STT and OCR: whether data, relationships and order survived the conversion and how the pupil finds and corrects an error.' },
        { id: 'E', naslov: 'From press to selection', opis: 'The path from a press to a selection: press and release events, settings that accept or ignore a press, and direct selection and scanning.' },
        { id: 'F', naslov: 'Counting highlights', opis: 'How many highlights are needed to reach the target in linear and row-column scanning, and when the user sets the pace.' },
        { id: 'G', naslov: 'Decisions with SETT', opis: 'Student, environments, tasks and tools: a shared, testable decision about support, and attention to training, usability and transitions.' },
        { id: 'H', naslov: 'Luka’s data', opis: 'How to calculate the share of independent correct selections from the opportunities carried out, and how far the conclusion reaches.' }
      ]
    },
    {
      id: 'p10', oznaka: 'P10', naslov: 'Artificial intelligence in education',
      opis: 'Lectures P10–P11. How does a language model produce an answer, and how do we judge whether it helped the pupil gain knowledge? The first part explains how AI works, learning from data, text generation, sources, bias and authorship; the second covers prompts and privacy, judging adaptations, learning with GenAI and testing an accessible app with a pupil.',
      cilji: ['Explain an AI system, machine learning and three types of learning, and recognise overfitting.', 'Describe how a language model generates text with tokens and probabilities, and explain hallucination and bias.', 'Compose a prompt with five components and no unnecessary personal data, and check whether a draft preserves the meaning.', 'Distinguish success with GenAI assistance from independent knowledge and plan learning with effective strategies.', 'Design an accessible mini app and test it with a pupil.'],
      vodic: { datoteka: 'gradiva/P10_P11_razsirjeni_vodic.html', naslov: 'P10–P11 · extended guide (in Slovenian)' },
      gradiva: [
        { datoteka: 'gradiva/P10_P11_razsirjeni_vodic.html', naslov: 'P10–P11 · extended guide (in Slovenian)' },
        { datoteka: 'gradiva/P10_P11_dostopna_vaja.html', naslov: 'P10–P11 · exam practice (in Slovenian)' }
      ],
      skupine: [
        { id: 'A', naslov: 'What AI is and how it decides', opis: 'The definition of an AI system, AI literacy, natural language processing, and judging decisions by goal and expected outcome.' },
        { id: 'B', naslov: 'Learning from data', opis: 'Supervised, unsupervised and reinforcement learning, the neuron and the weight, generalisation, and the difference between training and inference.' },
        { id: 'C', naslov: 'How text is generated', opis: 'From token to sentence: vector, self-attention in the transformer, probabilities, sampling, temperature and the context window.' },
        { id: 'D', naslov: 'Sources and bias', opis: 'Hallucination, incomplete answers and bias; retrieval before generation and checking what a source really supports.' },
        { id: 'E', naslov: 'Authorship and accountability', opis: 'What a detector tells us, how a watermark works and how to describe permitted use of GenAI transparently.' },
        { id: 'F', naslov: 'Prompt and adaptation', opis: 'Five components of a prompt, an example, protecting personal data and checking whether a shorter text still means the same.' },
        { id: 'G', naslov: 'Learning with GenAI', opis: 'Success with assistance is not independent knowledge; self-testing, spaced and interleaved practice, and Socratic guidance.' },
        { id: 'H', naslov: 'An app for pupils with SEN', opis: 'From a barrier and a sketch to a prompt for a prototype, and testing content, operation and knowledge with the pupil.' }
      ]
    }
  ],
  pojmi: [],
  poti: [],
  primeri: []
};
