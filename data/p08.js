/* P08 · Accessible audio, video and animation */
window.ATLAS.pojmi.push(
{
  id: 'preizkus-brez-kanala', p: 'p08', s: 'A', t: 'Test without a channel',
  d: 'An analytical tool: we review a recording without sound and then the audio track without the picture, and note which information is missing.',
  r: [
    'We start planning video accessibility with the meaning of the information. We ask: what must the pupil find out or do, which information makes that possible, and how will they get it?',
    'The test reveals one-sided communication, but it does not replace the pupil’s experience and user testing. Turning off the sound, for example, does not tell us whether Luka can pause playback in time with his switch.'
  ],
  pr: 'In the opening experiment a bell is accompanied by the caption “[bell]”, while the instruction for the next step is only written on screen. Without sound, the viewer gets the information about the bell; without the picture, they hear the bell but do not get the instruction.',
  past: 'Blaming the problem on poor recording quality, although important information was not planned for a second route.',
  rel: ['dve-poti', 'modalnost', 'zgodboris'],
  vir: 'P08, chapter 1'
},
{
  id: 'dve-poti', p: 'p08', s: 'A', t: 'The same information by several routes',
  d: 'A working guideline that every important piece of information should have at least two accessible routes; we choose the measure according to the specific barrier and keep the same learning objective.',
  r: [
    'The guideline helps us look for missing alternatives. In judging, we focus on the important meaning and the user’s needs, not on mechanically duplicating every detail. Two routes are not in themselves a guarantee that the material reaches all pupils.',
    'A SEN group label does not determine all needs. Captions are not sufficient language support for every deaf pupil either: we check comprehension of written Slovenian and a possible need for sign language.'
  ],
  pr: 'Maja needs a written record of speech and important sounds. Tim, a description of essential visual information. Luka, a reachable pause and replay. Ana, readable captions and controls when zoomed.',
  past: 'Counting the number of formats as a measure of quality.',
  rel: ['preizkus-brez-kanala', 'udl', 'podnapisi', 'zvocni-opis'],
  vir: 'P08, chapters 1 and 10'
},
{
  id: 'zajem-govora', p: 'p08', s: 'B', t: 'Capturing speech',
  d: 'We record speech in a quiet room with as little echo as possible, place the microphone close to the speaker and make a short test recording before the full recording.',
  r: [
    'A digital recording comes about in several steps (capture, editing, encoding, saving, decoding, playback), and at each one we can lose information. Music under speech makes it harder to distinguish words; just raising the volume does not improve the ratio between speech and noise that has already been recorded.',
    'Clean-up tools can reduce some disturbances, but we cannot restore original information from lost parts. Criterion 1.4.7 (AAA), for prerecorded audio-only content, requires that there is no background, that it can be turned off, or that it is at least 20 dB quieter than the speech; this is not a general AA requirement for every video.'
  ],
  pr: 'Clear speech also makes it easier to review automatic captions, but it is no guarantee that the automatic transcript will be correct.',
  past: 'Counting on editing always to fix a poor capture.',
  rel: ['vzorcenje-zvoka', 'samodejni-podnapisi', 'vhod'],
  vir: 'P08, chapter 2'
},
{
  id: 'vzorcenje-zvoka', p: 'p08', s: 'B', t: 'Sample rate and bit depth', poskus: 'zvok',
  d: 'The sample rate tells us how many times per second the signal is measured (Hz); the bit depth, how many levels a single sample has (n bits allow 2ⁿ levels).',
  r: [
    'Eight bits allow 256 levels, sixteen bits 65,536. For ideal reconstruction of a suitably band-limited signal, the sample rate must exceed twice the highest frequency to be preserved.',
    'CD audio uses 44.1 kHz and 16 bits: uncompressed stereo requires 44,100 × 16 × 2 = 1,411,200 bits per second. A higher setting does not remove echo and does not fix unintelligible speech.'
  ],
  pr: 'For image data: 1920 × 1080 pixels × 24 bits × 25 frames per second is about 1.24 Gbit/s of raw data. That is why we use codecs.',
  past: 'Counting a higher sample rate as a solution to a poor capture.',
  rel: ['bit-bajt', 'zajem-govora', 'vsebnik-kodek'],
  vir: 'P08, chapters 2 and 7'
},
{
  id: 'videomodeliranje', p: 'p08', s: 'C', t: 'Video modelling', aka: ['Video modeling', 'Video self-modelling'],
  d: 'The pupil watches a recording of a model performing the target skill and then performs it themselves; the model can be a peer, an adult or the pupil themselves (self-modelling).',
  r: [
    'The camera view can be brought closer to the pupil’s point of view. Reviews list video modelling among evidence-based practices for children, adolescents and young adults with autism; this does not mean a guaranteed effect for every pupil or for all pupils with SEN.',
    'We check the effect for the specific objective and pupil.'
  ],
  pr: 'The recording shows, from a first-person camera view, how a peer checks the volume on a tablet; then the pupil carries out the same procedure on their own tablet.',
  past: 'Understanding an evidence-based practice as a guarantee of success with every pupil.',
  rel: ['video-poziv', 'animacija-staticna'],
  vir: 'P08, chapter 3; AFIRM, NCAEP'
},
{
  id: 'video-poziv', p: 'p08', s: 'C', t: 'Video prompting',
  d: 'The recording shows one step, followed by a pause for the pupil to perform it, then a continuation adapted to the user.',
  r: [
    'The pause allows reflection or performance; a click on Next alone is not evidence of learning. The controls must be reachable with the pupil’s way of operating.'
  ],
  pr: 'For Luka the steps are volume, mute and audio output; after each he can carry out the step and choose “Next” or “Repeat”.',
  past: 'Counting a video that runs without pauses as video prompting.',
  rel: ['videomodeliranje', 'segmentiranje', 'predvajalnik'],
  vir: 'P08, chapter 3'
},
{
  id: 'animacija-staticna', p: 'p08', s: 'C', t: 'Animation or an image sequence',
  d: 'A video or animation helps show a change, but the information passes as it plays; an image sequence helps when the pupil has to compare steps and go back.',
  r: [
    'In a meta-analysis of 26 studies with 76 comparisons, Höffler and Leutner (2007) found a mean advantage for animations of d = 0.37, and d = 1.06 in the subgroup of procedural-motor knowledge. These are averages, not percentages of improvement or a guarantee for an individual, and they do not prove the same advantage for all pupils with SEN.',
    'The decision is not “video is always better”, but “which display best supports this objective and way of use”, together with control over the pace.'
  ],
  pr: 'For tying shoelaces a short recording of the movement is useful; for comparing five steps of assembling a model, a clear image sequence may be better.',
  past: '“Animation is always better than a static picture.”',
  rel: ['videomodeliranje', 'gibanje-utripanje', 'segmentiranje'],
  vir: 'P08, chapter 3; Höffler and Leutner (2007)'
},
{
  id: 'podnapisi', p: 'p08', s: 'D', t: 'Captions for accessibility', aka: ['Captions', 'Captions (Prerecorded)', '1.2.2'],
  d: 'A time-synchronised text of speech and important non-speech sounds, with speaker identification where needed (WCAG 1.2.2, A for prerecorded synchronised media).',
  r: [
    'Not every irrelevant background sound needs describing, but important ones do: in a video instruction, a beep can be evidence that the device responded. A translation of the dialogue only (subtitles) usually leaves out part of this information; we judge the content, not the label “subtitles”.',
    'Short meaningful lines and enough time to read make following easier. The recommendation of up to two lines is a design starting point, not a WCAG requirement. Closed captions allow a choice; we do not remove them because of an oversimplified reading of the redundancy principle.'
  ],
  pr: '“Teacher: Look at the speaker at the bottom right. Don’t press yet.” Then, at the actual sound, “[beep]”, then “Now press the volume button.”',
  past: 'Equating a translation of the dialogue with captions for accessibility.',
  rel: ['samodejni-podnapisi', 'prepis', 'webvtt', 'redundanca'],
  vir: 'P08, chapter 5',
  lit: [{ t: 'W3C WAI: Captions/Subtitles', u: 'https://www.w3.org/WAI/media/av/captions/' }]
},
{
  id: 'samodejni-podnapisi', p: 'p08', s: 'D', t: 'Automatic captions',
  d: 'An automatic transcript of speech is a draft for review: we check content accuracy, negations, important sounds, speakers and timing.',
  r: [
    'An overall accuracy percentage does not tell us whether the content is fit for use: a single omitted negation reverses an instruction. When learning new terms, an error in a key term can change the meaning or make recognition harder.',
    'Without the recording we do not give invented time codes; we synchronise the timings with the actual recording.'
  ],
  pr: 'An illustrative transcript with a stated accuracy of 95% omits “Don’t” from the sentence “Don’t press yet” and does not contain the beep.',
  past: 'Counting a high percentage of recognised words as proof of a correct instruction.',
  rel: ['podnapisi', 'wer', 'stt'],
  vir: 'P08, chapter 5'
},
{
  id: 'prepis', p: 'p08', s: 'D', t: 'Transcript',
  d: 'The complete text of speech and important sounds, readable independently of the recording’s timeline.',
  r: [
    'A transcript allows reading at one’s own pace and skimming. By itself it does not replace the required synchronised captions. If pressing an unnamed button is important, a transcript of the dialogue is not enough: we need a description of the visible action.'
  ],
  pr: 'The pupil reads the transcript of a podcast on the water cycle before listening and marks the new terms.',
  past: 'Offering a transcript instead of captions for a video.',
  rel: ['opisni-prepis', 'podnapisi'],
  vir: 'P08, chapter 4'
},
{
  id: 'zvocni-opis', p: 'p08', s: 'D', t: 'Audio description', aka: ['Integrated description', 'Audio Description (Prerecorded)', '1.2.3', '1.2.5'],
  d: 'Important visual information, delivered as speech, that the main soundtrack does not yet convey; it can be integrated into the main narration.',
  r: [
    'A description can include actions, important objects, positions, changes, expressions and on-screen text; the selection depends on the objective. A good description is not defined by the number of details, but by its usefulness for understanding. A description must not cover important speech; if there are not enough pauses, we adapt the production.',
    'For instructional videos we often plan **integrated description** already in the script: the speaker names what they show and matches the word to the action. If the information is already spoken, we do not duplicate it. For prerecorded video with sound, WCAG requires at level A audio description or a media alternative (1.2.3), and at level AA audio description (1.2.5).'
  ],
  pr: '“Press here” becomes “Press the volume button on the right edge of the tablet”. Tim gets the object and the position without looking at the finger.',
  past: '“A video in which a person talks needs no description” is true only if there is no important visual information.',
  rel: ['opisni-prepis', 'besedilna-alternativa', 'casovna-bliznja'],
  vir: 'P08, chapters 4 and 6',
  lit: [{ t: 'W3C WAI: Description of Visual Information', u: 'https://www.w3.org/WAI/media/av/description/' }]
},
{
  id: 'opisni-prepis', p: 'p08', s: 'D', t: 'Descriptive transcript',
  d: 'A text that combines speech, important sounds and important visual events into a self-contained, structured whole.',
  r: [
    'A descriptive transcript is not a copy of the captions: it also includes which button is pressed, what changes and which label appears. The user reads it at their own pace or with assistive technology, such as a braille display.',
    'For an ordinary prerecorded video with sound it can meet the media alternative route of 1.2.3, but it does not replace audio description at level AA (1.2.5). The narrow exception for media that is a clearly labelled alternative to text already provided is checked separately.'
  ],
  pr: 'The instruction for the second step is only in the picture: we include it in the main narration and in the descriptive transcript, then check whether the procedure is understandable without looking at the screen.',
  past: 'Counting a descriptive transcript as meeting the AA requirement for audio description.',
  rel: ['prepis', 'zvocni-opis', 'podnapisi'],
  vir: 'P08, chapter 4'
},
{
  id: 'webvtt', p: 'p08', s: 'D', t: 'WebVTT', aka: ['.vtt'],
  d: 'A text format for time-coded captions, descriptions, chapters and other tracks.',
  r: [
    'On the web a .vtt file is loaded as a separate track; the kind “captions” marks captions with audio information. The existence of the file does not yet guarantee that the published player loads it and displays it correctly.',
    'Overlaps may be technically allowed; good timing is not automatically proof of readability.'
  ],
  pr: 'Reference record from the exercise: first caption 0.5–2.5 s; “[beep]” 3.1–3.9 s; “Don’t press yet.” 4.4–7.0 s.',
  past: 'Uploading a .vtt to the editor and not checking the published video.',
  rel: ['podnapisi', 'vzgani-podnapisi', 'predvajalnik'],
  vir: 'P08, chapter 5'
},
{
  id: 'vsebnik-kodek', p: 'p08', s: 'E', t: 'Container and codec', aka: ['MP4', 'H.264'],
  d: 'A container (e.g. MP4) organises the media tracks and timing data; a codec determines how the sound or picture is encoded and decoded.',
  r: [
    'H.264 is an example of a video codec, AAC of an audio codec. The extension does not tell everything: the player and the device must support the combination actually used. Compression can be lossy or lossless.'
  ],
  pr: 'An .mp4 file plays on one computer but not on another, because the second does not support the codec used.',
  past: 'Inferring all the codecs in a file from its extension.',
  rel: ['datoteka-format', 'stiskanje-locljivost', 'aac-aak'],
  vir: 'P08, chapter 7'
},
{
  id: 'vzgani-podnapisi', p: 'p08', s: 'E', t: 'Burned-in and closed captions', aka: ['Open captions', 'Closed captions'],
  d: 'Burned-in (open) captions are part of the video picture; a closed caption text track is separate, and the player can display, adjust or turn it off.',
  r: [
    'Burned-in captions are enlarged together with the picture, but they cannot be turned off or adjusted separately, and a screen reader usually does not receive them as text. Support for a closed track depends on the player, so we check the specific implementation.'
  ],
  pr: 'When zoomed, Ana needs larger captions; she cannot enlarge burned-in captions independently of the picture.',
  past: 'Counting burned-in text as an independent text track.',
  rel: ['webvtt', 'podnapisi', 'predvajalnik'],
  vir: 'P08, chapter 7'
},
{
  id: 'stiskanje-locljivost', p: 'p08', s: 'E', t: 'Compression, resolution and framing',
  d: 'Compression reduces the amount of data (lossy compression does not keep all details); resolution describes spatial detail, frames per second temporal density, and framing the space given to the important object.',
  r: [
    'The important question is not only how many megabytes we save, but whether what the task requires can still be made out: a small label, the position of a finger or a brief movement. We compare the export with the original on the target screen.',
    'Higher resolution does not fix a badly chosen shot. For a fast movement, suitable capture, slow motion and a pause help; for slow transfer we look for a smaller file while keeping the meaning.'
  ],
  pr: 'After export with heavy compression, the label “Mute” on the tablet screen can no longer be read.',
  past: 'Judging video quality only by resolution.',
  rel: ['vsebnik-kodek', 'zmogljivost-zakasnitev'],
  vir: 'P08, chapter 7'
},
{
  id: 'aac-aak', p: 'p08', s: 'E', t: 'AAC: codec or communication?',
  d: 'In a media file, AAC means Advanced Audio Coding (an audio codec); in the communication professions, AAC means augmentative and alternative communication (in Slovenian AAK, NDK or PINK).',
  r: [
    'In professional writing we explain the abbreviation at its first use, so that a sound encoding technology is not confused with communication support.'
  ],
  pr: '“The video is encoded with H.264 and AAC” is about encoding, not about communication support.',
  past: 'Using the abbreviation without explanation in a text for parents or colleagues.',
  rel: ['vsebnik-kodek', 'aak'],
  vir: 'P08, chapter 7 and Concepts'
},
{
  id: 'predvajalnik', p: 'p08', s: 'E', t: 'The player as part of accessibility',
  d: 'An alternative must be available where the pupil uses the recording; we therefore treat the player as part of the material.',
  r: [
    'Captions that stayed in the editor do not help in the published video. With switch scanning, reaching a button can take time: we place the pause where it can be reached quickly, or choose an implementation with a shortcut or an automatic pause after each step. “Pause is the first control” is a practical suggestion for Luka’s case, not the text of a criterion.',
    'For Ana we zoom the display and check whether the button disappears outside the reachable area, whether the captions are cut off and whether she can still continue.'
  ],
  pr: 'With the keyboard we test play, pause, replay and the next segment; turning on captions must not shift the timing.',
  past: 'Testing the video in the editor instead of in the published player.',
  rel: ['segmentiranje', 'video-poziv', 'preizkus-mesto-uporabe', 'gibanje-utripanje'],
  vir: 'P08, chapter 8'
},
{
  id: 'gibanje-utripanje', p: 'p08', s: 'E', t: 'Motion, flashing and autoplaying sound',
  aka: ['Three Flashes or Below Threshold', 'Audio Control', 'Pause, Stop, Hide', '2.3.1', '1.4.2', '2.2.2', '2.3.3'],
  d: 'Motion should serve the explanation; WCAG limits flashes (2.3.1), requires control of autoplaying sound (1.4.2) and the ability to stop motion, blinking and scrolling (2.2.2).',
  r: [
    'Under 2.3.1 (A), at most three flashes in any one-second period are allowed, or flashing below the general and red thresholds; “at most three” is not a complete description of the criterion. Under 1.4.2 (A), autoplaying sound longer than three seconds needs a pause or stop, or independent volume control.',
    'Under 2.2.2 (A), motion, blinking and scrolling that starts automatically, lasts more than five seconds and is presented alongside other content needs a way to pause, stop or hide it (except for essential motion); for auto-updating content the five-second threshold does not apply. Criterion 2.3.3 (AAA) allows non-essential animation triggered by interaction to be turned off.'
  ],
  pr: 'Instead of three flashing arrows we use a steady outline around the button and at the same time say: “The crossed-out speaker, to the right of the volume.”',
  past: 'Inferring from a numerical threshold that any animation is safe.',
  rel: ['poudarjanje', 'predvajalnik', 'animacija-staticna'],
  vir: 'P08, chapter 8'
},
{
  id: 'preizkus-mesto-uporabe', p: 'p08', s: 'F', t: 'Testing where it will be used',
  d: 'We check the published version in the actual environment, on the pupil’s device, separately for access (they reach the information and the controls) and for learning (they understand and apply it).',
  r: [
    'We record the device, the player, the version, the date, the way of access, the action checked, the observation, the help given and what remains unchecked. Successfully turning on captions is not proof of understanding the instruction; a correct step after help is not automatically proof of independent performance.',
    'The observation directs the fix: if the captions do not appear, we review the publication and the track; if they appear but the instruction remains unclear, the next task is a content or language adaptation.'
  ],
  pr: '“On the school computer we will open the published video in the online classroom and check whether the user can turn on captions, pause the recording and replay the second part with the keyboard. The tablet will be checked separately.” This is a plan until the test has been carried out.',
  past: 'Copying the illustrations of successful tests from the lecture into the log as actual results.',
  rel: ['predvajalnik', 'dokaz-popravka', 'dokaz-ucenja'],
  vir: 'P08, chapter 9'
},
{
  id: 'zgodboris', p: 'p08', s: 'F', t: 'Storyboard with alternatives',
  d: 'A shot-by-shot plan of a video that records, for each step, what the pupil sees and hears, what is in the caption, which visual information has to be described, the pause and the pupil’s action.',
  r: [
    'On paper we notice whether an instruction exists in only one channel, or whether the speech and the picture describe different steps. If the “Audio description” column stays empty because the information is already in the speech, we write “already included in the speech”.',
    'Two checks of meaning and one of delivery: speech and description only (is everything clear without the picture?), picture and captions (is everything clear without sound?), then a test of the pause, the alternatives and continuing in the final player.'
  ],
  pr: 'Shot 1 – volume. Picture: the button on the right edge of the tablet. Speech: “Press the volume button on the right edge.” Caption: the same, and “[beep]” at the actual sound. Description: already in the speech. Pause: the pupil carries out the step, then “Next” or “Repeat”.',
  past: 'Automatically adding a sound description to every shot, or inventing a beep that is not in the recording.',
  rel: ['snemalna-knjiga', 'preizkus-brez-kanala', 'dve-poti'],
  vir: 'P08, chapter 10'
}
);
