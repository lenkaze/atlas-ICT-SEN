/* P02 · ICT and how digital technology works */
window.ATLAS.pojmi.push(
{
  id: 'stiri-sestavine-ikt', p: 'p02', s: 'A', t: 'Four components of ICT',
  d: 'To understand how ICT works we connect devices, programs, data and connections; the device by itself does not yet explain what the user can do with it.',
  r: [
    'A tablet is part of a system. A task can be carried out because all the components, programs and apps are connected. We need information about the program, the settings, the content and the way of connecting.',
    'We separate observation from explanation. We do not draw conclusions about a user’s abilities from their appearance or from a single error.'
  ],
  pr: 'The same tablet can play a communication message, display a learning task or store a timetable. For each activity we ask: what does the user want to achieve, which data go in, what does the program do and which result must be perceivable?',
  past: 'Taking a system error as evidence of the user’s inability.',
  rel: ['sistem-ikt', 'podatek-informacija', 'strojna-programska-oprema'],
  vir: 'P02, module “What makes up ICT?”, pp. 2–5'
},
{
  id: 'podatek-informacija', p: 'p02', s: 'A', t: 'Data and information',
  d: 'Data are a record that can be stored or processed; information arises when we attach meaning to data in a context.',
  r: [
    'The record “B” tells us which option was selected. Without the question and the meaning of option B we cannot judge what the pupil understands.',
    'Response time or the number of presses are not in themselves an explanation of success either. They acquire meaning only in connection with the task, the logging rules and the circumstances (see P07).'
  ],
  pr: 'The log shows 95 seconds and three attempts. These are data; explaining why it happened requires further observation.',
  past: 'Reading a number from the app as direct information about knowledge.',
  rel: ['podatek-o-uporabi', 'digitalni-zapis'],
  vir: 'P02, module “What makes up ICT?”'
},
{
  id: 'digitalni-zapis', p: 'p02', s: 'A', t: 'Digital encoding',
  d: 'A digital system uses discrete values; in a computer data are encoded with bits, and their meaning is determined by the rules by which the program interprets the encoding.',
  r: [
    'The same encoding can mean a number, a character, a colour or part of a sound. The meaning is not evident from the zeros and ones themselves, but from an agreed representation.',
    'In more detail: [bit and byte](#/concept/bit-bajt), [character encoding](#/concept/kodiranje-znakov), [raster and vector images](#/concept/rastrsko-vektorsko), [audio sampling](#/concept/vzorcenje-zvoka).'
  ],
  pr: 'The sequence 01000001 is the number 65, and in the ASCII code table the letter A.',
  past: 'Thinking that bits are in themselves text, an image or a sound.',
  rel: ['bit-bajt', 'podatek-informacija', 'datoteka-format'],
  vir: 'P02, module “What makes up ICT?”; appendix A1'
},
{
  id: 'strojna-programska-oprema', p: 'p02', s: 'B', t: 'Hardware and software',
  d: 'Hardware is the physical parts (camera, processor, working memory, storage, screen, speaker); software is the instructions according to which the system operates.',
  r: [
    'We describe the path of an action with actions and data, not just with device names. The app, the operating system and the hardware work together.',
    'We include storage and the network when the example really uses them.'
  ],
  pr: 'The switch passes on a press. The program interprets it as confirming the highlighted symbol and finds the message “I want a drink”. The speaker plays it. Writing the choice to a log is additional storage that the program must support and carry out.',
  past: 'Blaming every problem on “the device” without checking the program and the settings.',
  rel: ['os-aplikacija', 'vloga-naprave', 'sistem-ikt'],
  vir: 'P02, module “Following one action”, pp. 6–9'
},
{
  id: 'os-aplikacija', p: 'p02', s: 'B', t: 'Operating system, app and setting',
  d: 'The operating system manages the device and the apps; an app carries out a specific task; a setting can belong to the app or to the system and changes their behaviour.',
  r: [
    'The same problem can have a cause at different levels: in the system sound setting, in the app setting or in the selected output device.',
    'In assistive technology (P09), settings such as ignore repeat or scan speed are part of the support itself.'
  ],
  pr: 'The app plays the message, but the operating system has the sound muted. Everything looks correct in the app, yet there is no sound.',
  past: 'Checking only the app and overlooking the system settings.',
  rel: ['strojna-programska-oprema', 'nastavitve-stikala'],
  vir: 'P02, module “Following one action”'
},
{
  id: 'vloga-naprave', p: 'p02', s: 'B', t: 'The role of a device in an action',
  d: 'We determine the role of a device (input, output, both) according to the action, not according to the name of the device.',
  r: [
    'A touch screen displays the result and receives touch, so it takes part as output and as input. A microphone captures sound, while displaying the recognised words is another part of the path.',
    'The path is not always the same straight chain: the program may read a symbol or a sound from storage during processing; saving is not necessarily the last action.'
  ],
  pr: 'In dictation the microphone is input, speech recognition is processing (on a remote service if needed), and the text on screen is output.',
  past: 'Sorting devices into “input” and “output” without taking the activity into account.',
  rel: ['vhod', 'izhod', 'veriga-dostopa'],
  vir: 'P02, module “Following one action”'
},
{
  id: 'namera-dogodek-odziv', p: 'p02', s: 'B', t: 'Intention, detected event and program response',
  d: 'Three levels we separate when the system interprets an action differently: what the user intended, what the system detected and how the program handled the event.',
  r: [
    'The user intends to select one symbol, but the log records two presses within 0.28 seconds. The observation is two detected events; the hypothesis is why they occurred. Input is the first place to check; then we check how the program handles the events.',
    'A larger switch alone does not change the rule that counts every signal as a new selection. The [ignore repeat](#/concept/nastavitve-stikala) setting can filter quickly repeated events, but there is no single threshold that suits everyone.'
  ],
  pr: 'With Luka, the selection moves and the symbol is confirmed, but there is no sound. This supports the conclusion that input detection and at least part of the processing worked, but it does not confirm that the whole system is flawless.',
  past: 'Interpreting a system error as evidence of the user’s inability.',
  rel: ['nastavitve-stikala', 'vhodna-naprava-dogodek', 'dogodek-stanje-pravilo'],
  vir: 'P02, module “When the system interprets an action differently”',
  poskus: 'ponovitev'
},
{
  id: 'datoteka-format', p: 'p02', s: 'C', t: 'File, format and extension',
  d: 'A file is a named unit of stored data; a format defines the rules of encoding; an extension (e.g. .jpg, .pdf) is only a label of the format in the name.',
  r: [
    'The name and the actual internal structure are not the same thing. Some programs recognise a format by its content, so opening a file successfully does not prove that we converted it.',
    'For video we further distinguish container and codec (P08).'
  ],
  pr: 'A teacher renames a photo from .jpg to .pdf and the file does not open properly. The content is still a JPEG image; the extension wrongly suggests a PDF.',
  past: 'Thinking that changing the extension changes the format.',
  rel: ['pretvorba-preimenovanje', 'vsebnik-kodek'],
  vir: 'P02, module “A file has a name, data have an encoding”, pp. 12, 25'
},
{
  id: 'pretvorba-preimenovanje', p: 'p02', s: 'C', t: 'Converting and renaming',
  d: 'Renaming changes only the file name; converting (exporting) requires a program that reads the original format and writes the data into another.',
  r: [
    'Even a correctly created PDF does not necessarily contain recognised, meaningfully structured text. If we put only a photo of a page into it, the page remains mainly an image.',
    'We therefore carry out two separate checks: first the format and whether the file opens, then the usability of the content (selecting, searching, reading aloud).'
  ],
  pr: 'Sara uses a screen reader to open a worksheet that is a photo of a page in a PDF. The file opens, but she cannot find the headings and tasks.',
  past: 'Equating a file that technically opens with accessible content.',
  rel: ['datoteka-format', 'besedilo-slika-besedila', 'dostopni-dokumenti'],
  vir: 'P02, module “A file has a name, data have an encoding”'
},
{
  id: 'besedilo-slika-besedila', p: 'p02', s: 'C', t: 'Text or an image of text',
  d: 'Two instructions can look the same on screen, yet one is encoded as characters and the other as a grid of pixels in which the characters still have to be recognised.',
  r: [
    'With text, the program has access to the characters: it allows searching, selecting, copying and reading aloud. In an image of text the letters are part of the image. [OCR](#/concept/ocr) can suggest text from it, but it can make mistakes.',
    'Copying the text is a first check, not full proof of accessibility: we also check the reading order, the headings and the relationships between parts of the instruction.'
  ],
  pr: 'The original says “Subtract 15”, OCR suggests “Subtract 75”. Reading aloud pronounces the new text without hesitation, but conveys the wrong instruction.',
  past: 'Taking the same appearance to mean the same content for the program and for assistive technology.',
  rel: ['ocr', 'bralnik-zaslona', 'pretvorba-preimenovanje'],
  vir: 'P02, module “The same appearance does not mean the same content”, pp. 13–14'
},
{
  id: 'ram-shramba', p: 'p02', s: 'D', t: 'Working memory and storage', aka: ['RAM'],
  d: 'Working memory (RAM) supports the current work of open programs and is emptied when the device is switched off; storage, such as a disk, keeps saved files after switching off.',
  r: [
    'In practical work we ask whether a change stayed only in the current working state or was written to storage.',
    'A program may support autosave, but we do not assume it. We check the save status indicator, the name and the location of the file.'
  ],
  pr: 'On a practice copy we add a symbol, check the save status, close the file and open the same file again. The test shows whether the change was kept under these conditions.',
  past: '“It is open, so it is saved.”',
  rel: ['shranjevanje', 'razlicica-datoteke', 'obdelava'],
  vir: 'P02, module “Open does not necessarily mean saved”, pp. 15–16'
},
{
  id: 'razlicica-datoteke', p: 'p02', s: 'D', t: 'File version and identity',
  d: 'The name, location and version of a file belong to the description of a problem, because even a successfully saved change is not visible if we later open a different copy.',
  r: [
    'If the symbol is missing after reopening, at least two hypotheses make sense: the change was not saved, or we are looking at a different file or version.',
    'Before overwriting old copies we look for the newer one. Saving the wrong copy too quickly would make it harder to find out what happened.'
  ],
  pr: 'A pupil completed a document at home, but the changes are not there at school. We open the intended file in the cloud service’s web interface and check the time of the last change and the version history.',
  past: 'Declaring a missing change lost before checking other copies.',
  rel: ['ram-shramba', 'lokalno-oblak', 'detektiv-poti'],
  vir: 'P02, module “Open does not necessarily mean saved”; case 6'
},
{
  id: 'lokalno-oblak', p: 'p02', s: 'D', t: 'Local operation and cloud service',
  d: 'In local operation our own device carries out the task; in a cloud service remote servers take part; one app can have both.',
  r: [
    'We ask three separate questions: where are the data, where does processing take place and what works offline? A visible document is not yet proof that it is available without the internet.',
    'The test should imitate the intended use. The result applies to the functions and content tested; it is not a guarantee for every situation.'
  ],
  pr: 'Before a trip without internet we switch the connection off, select the needed messages in the communication app and check whether it plays them. We also check the power supply and prepare a backup with the user.',
  past: 'Treating the opening of an app’s start screen as a test of offline operation.',
  rel: ['ikt-internet', 'wifi-internet-splet'],
  vir: 'P02, module “Where is the task actually done?”, pp. 17, 19'
},
{
  id: 'wifi-internet-splet', p: 'p02', s: 'D', t: 'Wi-Fi, the internet and the web',
  d: 'Wi-Fi provides a wireless connection between a device and a local network; the internet connects many networks; the web is one of the services on the internet.',
  r: [
    'The Wi-Fi icon does not guarantee that the device can reach the online classroom or the video server. The problem may lie on the way to the service, in its processing or in displaying the response.',
    'For an interpretable test we change only one thing: we keep the same device, the same video and the same account, and change only the network connection.'
  ],
  pr: 'A video plays at home but not at school. The difference between the two settings directs the check to the network, but does not exclude other differences.',
  past: 'Treating the connection icon as proof that the chosen service can be reached.',
  rel: ['lokalno-oblak', 'potrditev-oddaje', 'nadzorovan-preizkus'],
  vir: 'P02, module “Wi-Fi is not the whole internet”, pp. 18, 20, 30'
},
{
  id: 'potrditev-oddaje', p: 'p02', s: 'D', t: 'Status confirmation after submission',
  d: 'System feedback (e.g. “Processing …”, “Submitted”) that lets the user understand whether the request arrived and what state it is in.',
  r: [
    'If the screen does not change after pressing “Submit”, we do not yet know whether the request did not arrive, is still being processed or succeeded without visible confirmation. Pressing repeatedly on an unchanged screen is not in itself evidence of carelessness.',
    'When checking, we first establish whether the submission was recorded and we do not create unnecessary repeats. In P07 we separate a system confirmation from learning feedback.'
  ],
  pr: 'In a test task we press only once, observe the state for 15 seconds and compare what the user sees with the submission record on the teacher’s side. Fifteen seconds is the observation interval of this exercise, not a general limit.',
  past: 'Explaining three presses of “Submit” as impatience.',
  rel: ['izhod', 'sistemska-potrditev', 'statusno-sporocilo'],
  vir: 'P02, case 3 “Submit without a response”'
},
{
  id: 'detektiv-poti', p: 'p02', s: 'E', t: 'Digital path detective',
  d: 'A procedure for finding a barrier: observation → path of the data → two hypotheses → one controlled test → cautious interpretation.',
  r: [
    'We start by describing the observation: what the user did, what happened and which result was missing. Then we draw the path of the data (path map) and mark the station we will check first. The station with the barrier is a starting direction, not a final label of the cause.',
    'There are three roles in the group: the observer separates facts from explanation, the cartographer links the stations, and the tester checks that the plan changes only one thing. An answer is not assessed by the station chosen, but by its justification.'
  ],
  pr: 'A pupil dictates an answer, but the screen also shows words she did not say. The path: speech → microphone (input) → speech recognition (processing) → network if needed → text (output).',
  past: 'Treating the test as a competition in guessing the cause quickly.',
  rel: ['preverljiva-domneva', 'nadzorovan-preizkus', 'previdna-razlaga', 'veriga-dostopa'],
  vir: 'P02, module “Become a digital path detective”, pp. 24–26; worksheet “Path map”'
},
{
  id: 'preverljiva-domneva', p: 'p02', s: 'E', t: 'Testable hypothesis',
  d: 'A hypothesis that predicts a concrete check of a specific part of the path; “it doesn’t work” is not a hypothesis.',
  r: [
    'We formulate two different hypotheses about different parts of the path, which we can link to the observation and to a test. “The wrong recognition language is selected” and “the microphone picks up too much noise” are hypotheses about processing and input.'
  ],
  pr: 'With an on-screen keyboard controlled by head movements: “the lighting makes stable tracking difficult” (input) and “the sensitivity or dwell setting does not support intentional selection” (processing).',
  past: 'Attributing the cause to the pupil’s speech or skill before checking the system.',
  rel: ['detektiv-poti', 'nadzorovan-preizkus'],
  vir: 'P02, module “Become a digital path detective”'
},
{
  id: 'nadzorovan-preizkus', p: 'p02', s: 'E', t: 'Controlled test',
  d: 'A test in which we state in advance what we change, what we keep the same and what we observe, and what an improvement or an unchanged result would mean.',
  r: [
    'During the test we keep comparable conditions and change one thing. We do not change the device and the connection at the same time, because then we cannot attribute the result to either change.',
    'The aim of the test is information that reduces uncertainty.'
  ],
  pr: 'With dictation in the wrong language we change only the recognition language to Slovenian; we keep the same sentence, room, microphone and position; we compare the recognised text with what was said.',
  past: 'Changing several things at once and attributing the improvement to one of them.',
  rel: ['preverljiva-domneva', 'previdna-razlaga', 'omejen-sklep'],
  vir: 'P02, module “Become a digital path detective”; solutions to the detective cases'
},
{
  id: 'previdna-razlaga', p: 'p02', s: 'E', t: 'Cautious interpretation of the result',
  d: 'The result of a test supports or weakens a hypothesis, but does not necessarily prove a single cause; in the report we use “supports”, “weakens” and “we direct the next check to …”.',
  r: [
    'If the result improves, we support the hypothesis, but we do not exclude the simultaneous influence of other factors. If it does not improve, the hypothesis is not necessarily ruled out: the change may not have been effective enough, or several barriers may be acting at once.',
    'We need the same caution with usage data (P07), when trialling assistive technology (P09) and with claims about AI (P10).'
  ],
  pr: 'After switching networks the video loads. The result supports an effect of the network path, but does not yet distinguish between access restrictions and network load.',
  past: 'Concluding from one improvement that the cause has definitely been found.',
  rel: ['nadzorovan-preizkus', 'omejen-sklep', 'podatek-o-uporabi'],
  vir: 'P02, module “Become a digital path detective”'
},
{
  id: 'bit-bajt', p: 'p02', s: 'F', t: 'Bit and byte', globlje: true, poskus: 'biti',
  d: 'A bit has the value 0 or 1; a byte consists of eight bits. The meaning of a sequence of bits is set by the encoding convention.',
  r: [
    'In a four-digit binary number the positions from the right have weights 1, 2, 4 and 8. The record 1001 as a number means 8 + 1 = 9. For a different meaning of the same sequence we need a different encoding convention.',
    'In audio, bit depth tells us how many levels one sample can have: n bits allow 2ⁿ levels (P08).'
  ],
  pr: 'The eight bits 01000001 are the unsigned number 65, and in the ASCII code table the letter A.',
  past: 'Thinking that the meaning is written in the bits themselves.',
  rel: ['digitalni-zapis', 'kodiranje-znakov', 'vzorcenje-zvoka'],
  vir: 'P02, appendix A1, p. 27'
},
{
  id: 'kodiranje-znakov', p: 'p02', s: 'F', t: 'Character encoding and typeface', globlje: true,
  d: 'Encoding determines how a character is stored, the typeface determines how it looks.',
  r: [
    'The Slovenian letter š can be shown in different typefaces without changing its meaning. To check letters with diacritics we search for and copy a word and compare the result.',
    'Changing the appearance of letters is not the same as correcting a wrong encoding.'
  ],
  pr: 'An odd character appears in the text instead of “š”. Changing the typeface does not fix this if the character is wrongly encoded.',
  past: 'Trying to fix wrongly encoded letters with diacritics by changing the typeface.',
  rel: ['bit-bajt', 'berljivost-pisave'],
  vir: 'P02, appendix A2, p. 28'
},
{
  id: 'rastrsko-vektorsko', p: 'p02', s: 'F', t: 'Raster and vector images', globlje: true,
  d: 'A raster image is a grid of pixels (e.g. a photo); a vector encoding describes shapes and lines.',
  r: [
    'A simple vector diagram keeps its geometric sharpness when enlarged; in an enlarged raster image the limits of the grid become more noticeable.',
    'Format or sharpness alone do not guarantee that an illustration is understandable and accessible; we also need a text alternative and clear relationships.'
  ],
  pr: 'A diagram of the path of sound saved as SVG stays sharp at 400% zoom; a photo of the same diagram becomes grainy.',
  past: 'Considering a sharp vector image to be automatically accessible.',
  rel: ['besedilna-alternativa', 'povecava-preoblikovanje'],
  vir: 'P02, appendix A3, p. 29'
},
{
  id: 'zmogljivost-zakasnitev', p: 'p02', s: 'F', t: 'Bandwidth and latency', globlje: true,
  d: 'Bandwidth describes how much data can be transferred in a given time; latency describes the time delay along the path.',
  r: [
    'The user’s wait for a response can also include processing in the app or on the server. From the feeling “it is slow” we therefore do not determine which station is the cause.',
    'For video, the amount of data matters; for a short answer submission, latency, processing or the absence of a confirmation may dominate.'
  ],
  pr: 'A video loads slowly (amount of data), while submitting a short answer takes time because of processing on the server.',
  past: 'Blaming every wait on the network.',
  rel: ['wifi-internet-splet', 'potrditev-oddaje', 'stiskanje-locljivost'],
  vir: 'P02, appendix A4, p. 30'
}
);
