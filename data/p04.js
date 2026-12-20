/* P04 · Digital resources, copyright and open licences
   Legal content refers to Slovenian law: ZASP = Copyright and Related Rights Act. */
window.ATLAS.pojmi.push(
{
  id: 'avtorsko-delo', p: 'p04', s: 'A', t: 'Work of authorship',
  d: 'Under the Slovenian Copyright and Related Rights Act (ZASP), an individual intellectual creation in the field of literature, science or art, expressed in any manner.',
  r: [
    'The conditions are not points for automatically scoring quality; they help us recognise whether we are dealing with a person’s concrete creative expression. Beauty, a school grade or the usefulness of a product do not by themselves decide protection.',
    'The file type does not determine authorship: a text, a speech recording, a photo, a piece of music or a drawing can all be ways of expression. With a photo we judge creative decisions, such as the choice of scene, moment, framing and light. Posting on a social network does not erase authorship.'
  ],
  pr: 'Even a simple drawing by a pupil can be a work of authorship.',
  past: 'Thinking that only work that is “artistically good enough” is protected.',
  rel: ['ideja-izraz', 'avtor', 'nevarovane-stvaritve'],
  vir: 'P04, chapter 2',
  lit: [{ t: 'GOV.SI: Copyright and related rights, with access to ZASP (in Slovenian)', u: 'https://www.gov.si/teme/avtorska-in-sorodne-pravice/' }]
},
{
  id: 'ideja-izraz', p: 'p04', s: 'A', t: 'Idea and concrete expression',
  d: 'An idea, concept or procedure as such is not protected by copyright; for a specific photo, drawing or text, however, we check the conditions for a work of authorship.',
  r: [
    'We may use an idea, but we do not treat someone else’s expression as our own. A teacher can photograph and describe a procedure herself and needs no rights in someone else’s photo. If she traces, recolours or creates a new image from someone else’s photo, the question of rights must also cover the original work.'
  ],
  pr: 'The idea “check the volume, mute and speaker” is not the same as a particular photo of this procedure.',
  past: 'Concluding that a picture is free because its subject is an everyday one.',
  rel: ['avtorsko-delo', 'zbirka-predelava'],
  vir: 'P04, chapter 2 (P04, p. 6)'
},
{
  id: 'avtor', p: 'p04', s: 'A', t: 'Author',
  d: 'The natural person who created a work of authorship; a pupil can also be an author.',
  r: [
    'Age or legal capacity is not a condition for authorship to arise. A school may hold certain rights of use, but it is not automatically the author of a pupil’s drawing.',
    'For permission to use a child’s work, the institution arranges the procedure with the legal representative and gives due consideration to the child. This is separate from publishing the child’s photo, name or other personal data.'
  ],
  pr: 'The teacher photographs Luka’s drawing. Taking the photo does not transfer authorship to the teacher; the photo credit must not erase the attribution of the author of the depicted work.',
  past: 'Attributing authorship to whoever prepared the file for publication.',
  rel: ['avtorsko-delo', 'avtor-imetnik-primerek', 'upodobljena-oseba'],
  vir: 'P04, chapter 2'
},
{
  id: 'ui-avtorstvo', p: 'p04', s: 'A', t: 'AI and authorship',
  d: 'An AI system is not a natural person and is therefore not an author within the meaning of ZASP; this does not mean that every AI output is free of protected elements or free to use.',
  r: [
    'We separate two questions: whether the output itself is a work of authorship, and whether its use could infringe the rights of others. We check the actual human creative contribution, any use of other people’s works and the terms of the tool.',
    'A short prompt alone does not prove authorship of the whole output. Documenting the tool, the date and the way the output was produced explains the process; it does not replace an assessment of rights.'
  ],
  pr: 'For item D on Luka’s list (a speaker created with AI) we separate the permission to use the tool from the assessment of authorship and other rights, and we disclose the use of AI.',
  past: 'Taking “created with AI” as a general permission.',
  rel: ['avtor', 'gui', 'evidenca-virov'],
  vir: 'P04, chapter 2'
},
{
  id: 'nevarovane-stvaritve', p: 'p04', s: 'A', t: 'Unprotected creations',
  d: 'Article 9 of ZASP lists ideas, principles and discoveries, official texts, and folk literary and artistic creations among unprotected creations.',
  r: [
    'Exceptions require a precise object of assessment. A recording of a performance of a folk song is not the same as the song itself: an arrangement, a performance and a recording may involve additional rights.',
    'Even with a public domain text we check the translation, illustrations and other contributions in the specific edition.'
  ],
  pr: 'A folk song is free, but a choir’s recording of its performance is not necessarily free.',
  past: 'Extending the unprotected status of a work to all the components of a specific edition.',
  rel: ['avtorsko-delo', 'trajanje-varstva', 'stiri-poti'],
  vir: 'P04, chapter 2'
},
{
  id: 'avtor-imetnik-primerek', p: 'p04', s: 'B', t: 'Author, rights holder and copy',
  d: 'The author created the work, the rights holder may permit use within the scope of their rights, and the owner of a copy has a specific book, copy or file.',
  r: [
    'The answers to “Who created the work?”, “Who may permit its use?” and “Who has the file?” are not necessarily the same. Possessing a copy does not automatically transfer rights of use.',
    'We translate a technical possibility into a description of an action: an “export” button tells us that the program allows export, not what we may do with the exported file. With licensed software we check the terms for printing, exporting, publishing and sharing.'
  ],
  pr: 'The school has a licence for a symbol program. Permission to display symbols on the board while teaching and permission to further distribute the symbol set are different questions.',
  past: 'Taking “I have the file” or “we bought the program” as the right to allow anyone to use it.',
  rel: ['avtor', 'materialne-pravice', 'dovoljenje'],
  vir: 'P04, chapter 3'
},
{
  id: 'moralne-pravice', p: 'p04', s: 'B', t: 'Moral rights',
  d: 'Rights that protect the author’s personal bond with the work: first publication, recognition of authorship, respect for the work and the right of withdrawal under statutory conditions.',
  r: [
    'In teaching, recognition of authorship is the easiest to identify: we present a pupil’s drawing as their work.',
    'The fact that moral rights cannot be transferred does not mean that they all last indefinitely; their duration is governed by the rules of ZASP.'
  ],
  pr: 'In an exhibition of pupils’ work we write under each drawing who created it, in line with the agreed way of presentation.',
  past: 'Confusing non-transferability with unlimited duration.',
  rel: ['materialne-pravice', 'avtor'],
  vir: 'P04, chapter 3'
},
{
  id: 'materialne-pravice', p: 'p04', s: 'B', t: 'Economic rights',
  aka: ['Reproduction', 'Adaptation', 'Making available to the public'],
  d: 'Rights that relate to the ways a work is used: reproduction (making copies), adaptation (altering the expression of the work), communication and making available to the public.',
  r: [
    'For a specific project what matters is which of these acts the permission or licence covers. The right arises when the work is created: the © symbol is not a condition of protection, and a missing licence label does not mean permission.',
    'Not every technical change is automatically an adaptation; under CC 4.0, technical modifications needed to use the work in another medium or format are not in themselves an adaptation within the meaning of the licence.'
  ],
  pr: 'Permission to print a small number of worksheets does not mean permission to publish the editable file or to sell an adapted version.',
  past: 'Concluding that use is permitted because someone else’s file carries no warning.',
  rel: ['moralne-pravice', 'zbirka-predelava', 'najprej-dejanje'],
  vir: 'P04, chapter 3'
},
{
  id: 'trajanje-varstva', p: 'p04', s: 'B', t: 'Term of protection',
  d: 'ZASP sets the general term of copyright as the author’s lifetime plus 70 years after death, unless the law provides otherwise.',
  r: [
    'For specific works, special rules and the calculation of the term may matter. Even when the underlying work is in the public domain, we check new contributions in the edition and other rights.',
    'The term of protection is not the same as the time we have access to a file.'
  ],
  pr: 'The year an old picture was made is not enough to draw a conclusion about the file we found: we also check the terms of the online collection we download it from and new contributions in the edition, such as a translation or an accompanying text.',
  past: 'Concluding automatically from the age of a work that every version of it is free.',
  rel: ['nevarovane-stvaritve', 'cc0-pdm'],
  vir: 'P04, chapter 3'
},
{
  id: 'upodobljena-oseba', p: 'p04', s: 'B', t: 'Rights of the person depicted and privacy',
  d: 'Cleared copyright in a photo does not clear the rights of the person depicted; publishing a child’s image and personal data is assessed separately.',
  r: [
    'A CC licence on a photo cannot replace an appropriate legal basis for publishing a pupil. The institution checks the legal basis, scope and purpose of processing personal data and its own procedures.',
    'A photo without a face is not necessarily anonymous: we check names on the screen, identifying labels, reflections and other details by which a person could be recognised.'
  ],
  pr: 'Item B on Luka’s list is the teacher’s photo of the tablet with Luka. The child’s image may not be needed to explain the tablet; a sensible solution is a new photo of the device without recognisable people.',
  past: 'Assuming that stating that Luka is a pupil with special needs is a sufficient basis for publication.',
  rel: ['avtor', 'osebni-podatki-poziv', 'evidenca-virov'],
  vir: 'P04, chapters 3 and 9'
},
{
  id: 'najprej-dejanje', p: 'p04', s: 'C', t: 'Action first, then the source',
  d: 'Before assessing permission we describe the planned action and audience precisely, because downloading, copying, modifying, showing in class and posting online are different acts.',
  r: [
    '“Use” is too vague. A more useful description is: “I want to show this illustration unchanged in class as an illustration of the content being taught.” With one source we may lawfully carry out one act, while another needs an additional basis.',
    'It matters who has access: the pupils present in the classroom, the entitled participants in teaching in a secure learning environment, or everyone on a public page. Information about the source and the permission play different roles: for each conclusion we write “I may because …” and “when using it I must …”.',
    'Legal compliance must preserve the learning function: a replacement symbol must still communicate “mute” to Luka.'
  ],
  pr: 'The teacher has permission to use a photo in class, and later wants to publish the list on an association’s public page. We do not extend the permission automatically; we read which acts, audience and duration it covers.',
  past: '“It is for education” does not yet say which act is permitted and under which conditions.',
  rel: ['stiri-poti', 'evidenca-virov', 'materialne-pravice'],
  vir: 'P04, chapter 1'
},
{
  id: 'stiri-poti', p: 'p04', s: 'C', t: 'Four routes to permitted use',
  d: 'We justify use on one of four routes: the work is not protected, the rights holder permits the use, it is allowed under the conditions of a statutory exception, or a licence covers it.',
  r: [
    'We start with the object and the act; we do not look for the widest possible permission, but for a basis for what we actually need. In all cases we distinguish displaying, copying, adapting and publishing.',
    'An exception and a licence each apply under their own conditions; we do not mix the conditions. The answer “it depends” is incomplete unless we say which piece of information the decision depends on.'
  ],
  pr: 'Appropriate bases: our own illustration of the procedure without someone else’s expression; the holder’s explicit permission for exactly this publication; a checked licence whose conditions we meet; a quotation that meets the statutory conditions. Not appropriate: removing a watermark “so that it doesn’t distract the pupils”.',
  past: 'Looking for a general “school permission” instead of a basis for the specific act.',
  rel: ['dovoljenje', 'zakonska-izjema', 'licence-cc', 'nevarovane-stvaritve'],
  vir: 'P04, chapter 4 (P04, p. 14)'
},
{
  id: 'dovoljenje', p: 'p04', s: 'C', t: 'Permission from the rights holder',
  d: 'Explicit consent from a person who can decide on the necessary rights, for a specific work, acts, audience, adaptations and attribution conditions.',
  r: [
    'For material that will be shared publicly it is not enough to ask “May I use the picture?”. We explain that we want to include it in material published online, whether we will modify it and whether others will use the material too. This way we do not have to guess the scope of the agreement later.'
  ],
  pr: 'The consent of a colleague who tried the list out in class is not permission from the rights holder to publish the pictures in the list.',
  past: 'Extending a permission to acts or an audience it does not mention.',
  rel: ['stiri-poti', 'avtor-imetnik-primerek'],
  vir: 'P04, chapter 4'
},
{
  id: 'zakonska-izjema', p: 'p04', s: 'C', t: 'Statutory exception',
  d: 'A possibility of use laid down by law for specific purposes, acts and conditions; it is not a general permission for every educational purpose.',
  r: [
    'The general limits in Article 46 of ZASP point to a scope that corresponds to the purpose, to fair practice, and to respect for the normal exploitation of the work and the legitimate interests of the author.',
    'Individual exceptions are relevant for schools: [face-to-face teaching](#/concept/neposredno-poucevanje) (Article 49), [electronic teaching](#/concept/elektronsko-poucevanje) (Article 47b), [use for the benefit of persons with disabilities](#/concept/dostopni-format) (Articles 48a–48c) and [quotation](#/concept/citat) (Article 51). For the same pupil and work the routes can differ.'
  ],
  pr: 'An illustration from a picture book can be a suitable illustration in class, but this does not permit publishing the same file publicly.',
  past: 'When teaching pupils with special needs, replacing the conditions of the exceptions with a general exception for educational purposes.',
  rel: ['neposredno-poucevanje', 'elektronsko-poucevanje', 'dostopni-format', 'citat'],
  vir: 'P04, chapter 4'
},
{
  id: 'citat', p: 'p04', s: 'C', t: 'Quotation',
  d: 'Purposeful inclusion of parts of published works for illustration, comparison or reference, to a suitable extent and with the source and author indicated (Article 51 of ZASP).',
  r: [
    'Citing a source is not the same as a quotation. In a seminar paper we analyse a short excerpt, compare it or engage with it in an argument. A picture added only as decoration does not become a quotation because we write the author’s name under it.',
    'The key question: what exactly does this inclusion contribute to the explanation, and why do we need precisely this extent?'
  ],
  pr: 'Material included only on the basis of quotation cannot be relicensed under CC. We set a licence for our own contribution and clearly mark the exception.',
  past: 'Declaring a decorative picture with the author’s name a quotation.',
  rel: ['zakonska-izjema', 'tasl'],
  vir: 'P04, chapter 4'
},
{
  id: 'neposredno-poucevanje', p: 'p04', s: 'D', t: 'Use in face-to-face teaching',
  d: 'Under Article 49 of ZASP, communicating published works for illustration in face-to-face teaching, including assessment, is permitted under the stated conditions.',
  r: [
    'The use must not be for commercial advantage, an educational institution must be responsible for it, and we indicate the source and author if they appear on the work. The exception does not include making the work available to the public in such a way that anyone can access it at a time of their choosing.',
    'The key word is **illustration**: the link with the learning objective must be evident.'
  ],
  pr: 'Playing part of a piece of music so that pupils can recognise the musical feature being taught is an illustration. Playing music just to relax is not the same use, even though it takes place on school premises.',
  past: 'Taking school premises as a sufficient basis for any playback or display.',
  rel: ['zakonska-izjema', 'elektronsko-poucevanje', 'najprej-dejanje'],
  vir: 'P04, chapter 5'
},
{
  id: 'elektronsko-poucevanje', p: 'p04', s: 'D', t: 'Electronic teaching and a secure electronic environment',
  aka: ['Article 47b ZASP', '15% limit'],
  d: 'Under Article 47b of ZASP, certain uses of published works for illustration in teaching are permitted, under conditions, on the institution’s premises or in a secure electronic environment accessible only to enrolled pupils and teaching staff.',
  r: [
    'A password alone is not enough: the content, audience, purpose and extent must also fit. General groups of parents or of all employees are not automatically included in this circle.',
    'The extent is as a rule limited to up to 15% of a work; photos, illustrations and very short works may, under conditions, be used in full. The 15% limit is part of the conditions, not a permission in itself: several consecutive 15% copies can replace a purchase. For textbooks, workbooks and sheet music editions we check the priority of suitable licences that are easily available on the market.',
    'The article also provides for fair remuneration, arranged at the level set by law; a teacher does not settle it with a tick box in the online classroom.'
  ],
  pr: 'The plan “I will put 12% of the workbook in Moodle; pupils, parents and all staff have access” overlooks the circle of entitled persons and an easily available licence on the market.',
  past: '“The online classroom has a password and the copy is smaller than 15%, so it is allowed.”',
  rel: ['neposredno-poucevanje', 'zakonska-izjema'],
  vir: 'P04, chapter 5'
},
{
  id: 'dostopni-format', p: 'p04', s: 'E', t: 'Use for the benefit of persons with disabilities', aka: ['Accessible format', 'Article 48a ZASP'],
  d: 'Under Article 48a of ZASP, it is permitted, under statutory conditions, to reproduce published works, including necessary non-content adjustments, and to distribute them and make them available in specified ways for the benefit of persons with disabilities.',
  r: [
    'The use must be directly related to the disability, limited to the extent the disability requires, and not for commercial advantage. It is not a general permission for any change to any material we use with pupils with special needs.',
    'Articles 48b and 48c regulate the beneficiaries, the works and copies in accessible formats, and the rules for authorised entities for certain print disabilities. A teacher does not have to infer all the legal consequences from a diagnosis; they check whether the specific person, work and act fall under the provisions and follow institutional procedures.'
  ],
  pr: 'A faithful audio recording of the same text is assessed as a change of access under this exception; rewriting it in easy-to-read language involves a content adaptation, for which we need another basis.',
  past: 'Understanding accessibility to mean that all changes are legally equal or that the conditions for sharing are automatically met.',
  rel: ['nevsebinska-vsebinska', 'zakonska-izjema', 'pogoj-nd'],
  vir: 'P04, chapter 6'
},
{
  id: 'nevsebinska-vsebinska', p: 'p04', s: 'E', t: 'Non-content adjustment and content adaptation',
  aka: ['Easy-to-read'],
  d: 'A non-content adjustment changes access, not the message (enlargement, structure for a screen reader, braille, a faithful audio recording); a content adaptation changes the expressed content.',
  r: [
    'Easy-to-read usually requires content decisions: we rephrase sentences, select less information, replace expressions. For such an adaptation and its sharing we need permission or a licence that allows it; the learning benefit alone does not extend Article 48a.',
    'In a conversion we check the integrity of meaning, the order and accuracy: a poor automatic conversion can omit text or replace characters. We first describe what stays the same in the material and what we change.'
  ],
  pr: 'The original “A Story of a Forest Adventure” with a detailed illustration and the adapted version “In the Forest” with three short sentences: the second is a content adaptation, not just a change of format.',
  past: 'Counting every change made for accessibility as a technical adjustment.',
  rel: ['dostopni-format', 'pogoj-nd', 'zbirka-predelava'],
  vir: 'P04, chapter 6 (P04, p. 16)'
},
{
  id: 'licence-cc', p: 'p04', s: 'F', t: 'Creative Commons licences', aka: ['CC'], poskus: 'licence',
  d: 'Six core licences made up of the BY, SA, NC and ND conditions; all of them require attribution.',
  r: [
    'The licences are: CC BY, CC BY-SA, CC BY-NC, CC BY-NC-SA, CC BY-ND and CC BY-NC-ND. When checking, we record the full label with the version (e.g. CC BY-NC-SA 4.0) and a link to the licence. The words “Creative Commons” without these details do not tell us whether we may share an adaptation or use it commercially.',
    'A licence is a predefined permission with conditions. It can only be granted by someone who holds the rights to do so, and it does not automatically settle the rights of a person depicted or of other works in the frame.'
  ],
  pr: 'The lectures of this course are marked CC BY-NC-SA; since no version is stated on the title page, we do not add one afterwards.',
  past: 'Copying only the CC symbol without a link and the origin.',
  rel: ['pogoj-by', 'pogoj-sa', 'pogoj-nc', 'pogoj-nd', 'cc0-pdm', 'izbira-licence'],
  vir: 'P04, chapter 7 (P04, p. 21)',
  lit: [{ t: 'Creative Commons: about the licences', u: 'https://creativecommons.org/licenses/' }]
},
{
  id: 'pogoj-by', p: 'p04', s: 'F', t: 'BY condition', aka: ['Attribution'],
  d: 'The attribution condition: we give the required information about the author, source and licence and indicate changes.',
  r: [
    'The attribution must not suggest that the original author endorses our product or our claims. In an adaptation we clearly separate the authorship of the original from our own contribution. In practice [TASL](#/concept/tasl) helps.'
  ],
  pr: '“Volume”, Sergio Palao, ARASAAC, CC BY-NC-SA 4.0; changes: cropped.',
  past: 'Stating only the name of the collection or “pictures from the internet”.',
  rel: ['licence-cc', 'tasl'],
  vir: 'P04, chapter 7'
},
{
  id: 'pogoj-sa', p: 'p04', s: 'F', t: 'SA condition', aka: ['ShareAlike'],
  d: 'If we make an adaptation of the work and share it, we use the same licence or a compatible licence permitted by the licence.',
  r: [
    'For compatibility we check the rules of the licence and its version; similar names are not enough. SA applies to a shared adaptation and does not automatically extend to every collection in which the work appears.',
    'Adding a stricter restriction is not a general rule of compatibility: CC BY-SA and CC BY-NC-SA are not interchangeable for a combined adaptation.'
  ],
  pr: 'A creatively adapted ARASAAC pictogram (CC BY-NC-SA 4.0) in a publicly shared list keeps these conditions; the list therefore cannot be published entirely under CC BY.',
  past: '“I will choose the strictest licence” as a solution to incompatible conditions.',
  rel: ['licence-cc', 'zbirka-predelava'],
  vir: 'P04, chapter 7'
},
{
  id: 'pogoj-nc', p: 'p04', s: 'F', t: 'NC condition', aka: ['NonCommercial'],
  d: 'A restriction to non-commercial use; we judge whether the use is primarily intended for commercial advantage or monetary compensation.',
  r: [
    'The type of organisation does not decide everything: a non-profit institution can also plan a use that needs assessment, and free access to a page does not tell us everything about how the material is used. In an unclear case we seek clarification from the holder, permission, or a source without the restriction.'
  ],
  pr: 'If we decide to sell the material, we check all items marked NC and the collections’ contracts again; earlier non-commercial sharing is not proof of permission to sell.',
  past: 'Basing the conclusion only on the word “school”.',
  rel: ['licence-cc', 'licence-zbirk'],
  vir: 'P04, chapter 7'
},
{
  id: 'pogoj-nd', p: 'p04', s: 'F', t: 'ND condition', aka: ['NoDerivatives'],
  d: 'A restriction on sharing adaptations: licences with ND do not permit sharing an adapted work on this basis.',
  r: [
    'Under CC 4.0, making an adaptation for one’s own use is a different question from sharing it, and a technical format conversion is not automatically an adaptation. A translation or a content adaptation of a text are typical cases where the restriction applies.',
    'For minor visual changes we decide by the actual change and the applicable law, not by the name of the tool.'
  ],
  pr: 'A text under CC BY-ND 4.0 cannot be rewritten in easy-to-read language and shared; we use another source or obtain permission.',
  past: 'Thinking that ND also prohibits a technical conversion into an accessible format.',
  rel: ['licence-cc', 'nevsebinska-vsebinska', 'oiv'],
  vir: 'P04, chapter 7'
},
{
  id: 'cc0-pdm', p: 'p04', s: 'F', t: 'CC0 and the Public Domain Mark', aka: ['Public Domain Mark', 'CC0'],
  d: 'CC0 is a tool by which a holder waives their rights as far as the law allows (with a fallback licence); the Public Domain Mark labels a work free of known copyright restrictions but grants no rights.',
  r: [
    'In both cases other rights may remain, such as privacy or trade marks. Even when attribution is not a condition, a trail to the origin is useful for checking and for professional honesty.'
  ],
  pr: 'A CC0 photo shows a recognisable person; that person’s rights are assessed separately.',
  past: 'Understanding CC0 or PDM as removing all other rights.',
  rel: ['licence-cc', 'upodobljena-oseba', 'trajanje-varstva'],
  vir: 'P04, chapter 7'
},
{
  id: 'zbirka-predelava', p: 'p04', s: 'F', t: 'Collection and adaptation',
  d: 'In a collection, separate unchanged works keep their own conditions; in an adaptation we change a work creatively and, when sharing, respect its conditions, including SA.',
  r: [
    'The boundary is not set by the technical file: a single PDF can contain a collection of separate works, while merging them into a new illustration can amount to an adaptation. For a minor change, such as an added border, we do not claim that every border creates an adaptation.',
    'We review composite material in layers: the components, then the relationship between them.'
  ],
  pr: 'Plan B (an online collection of separate unchanged works with clear credits and licences; our own explanations under CC BY) is clearer than an editable file with creatively merged CC BY-SA and CC BY-NC-SA images.',
  past: 'Confusing a collection with an adaptation or the other way round.',
  rel: ['pogoj-sa', 'izbira-licence', 'materialne-pravice'],
  vir: 'P04, chapters 7 and 9 (P04, p. 36)'
},
{
  id: 'izbira-licence', p: 'p04', s: 'F', t: 'Choosing a licence for your own material',
  d: 'A decision about permissions: whether we allow adaptations and commercial use and under which conditions adaptations should be shared, but only within the scope of our own rights.',
  r: [
    'First we check the included items. With our own label we cannot allow others more than we are allowed ourselves. In mixed material we state clearly which part our licence covers and which parts have their own conditions.',
    'The statement “Except where otherwise noted …” with a clear record of the exceptions is useful, but it does not legalise including something for which we have no permission.'
  ],
  pr: 'For item E (the teacher’s text) we check who may license the text; for F (a symbol from a licensed program) we check the program’s terms or replace the symbol.',
  past: 'Assuming that the statement “everything under CC BY” changes the rights in other people’s items.',
  rel: ['licence-cc', 'zbirka-predelava', 'evidenca-virov'],
  vir: 'P04, chapters 7 and 9'
},
{
  id: 'iskanje-vira', p: 'p04', s: 'G', t: 'Finding and checking a source',
  d: 'A search engine is a starting point, not a record: we check the author, title, licence with version and restrictions on the page of the specific source.',
  r: [
    'A search result may point to a copy, a preview or a page that is not the origin of the work. A usage rights filter helps narrow the choice. We do not fill in missing information by guesswork: we note what is missing, look for the origin or choose another source.'
  ],
  pr: 'A mute icon from a search engine (item C) has unknown conditions. We find the origin or choose another symbol and check whether it still communicates the same action.',
  past: 'Concluding, when the author or licence is unknown, that attribution is not needed or that use is free.',
  rel: ['tasl', 'licence-zbirk', 'evidenca-virov'],
  vir: 'P04, chapter 8'
},
{
  id: 'tasl', p: 'p04', s: 'G', t: 'TASL attribution', poskus: 'tasl',
  d: 'A pattern for a traceable attribution: T title, A author, S source with a link, L licence with a link; we add a description of changes.',
  r: [
    'We give the title and other details when they are available; we do not invent missing ones. In printed material we provide a readable form of the links, in electronic material descriptive link texts.',
    'A good place for the attribution is next to the work or in a clearly linked record. A complete attribution does not replace permission, a licence or another legal basis.'
  ],
  pr: 'A nicely formatted attribution without a trail to the original work and without a link to the licence does not replace missing evidence.',
  past: 'Thinking that a good attribution cures an incompatible licence.',
  rel: ['pogoj-by', 'evidenca-virov', 'iskanje-vira'],
  vir: 'P04, chapter 8 (P04, p. 28)'
},
{
  id: 'oiv', p: 'p04', s: 'G', t: 'Open educational resources', aka: ['OER', 'Free, editable, open'],
  d: 'Learning, teaching or research material in the public domain or under an open licence that permits access, reuse, adaptation and redistribution (UNESCO).',
  r: [
    'Free, editable and open are not synonyms. Free describes the price of access, editable the technical possibility of change, open the rights of reuse, adaptation and redistribution. ND restrictions do not fully permit these possibilities.'
  ],
  pr: 'A file can be freely accessible and fully editable and still have no permission for publicly sharing adaptations.',
  past: 'Counting a free download as an open licence.',
  rel: ['licence-cc', 'pogoj-nd', 'licence-zbirk'],
  vir: 'P04, chapter 8'
},
{
  id: 'licence-zbirk', p: 'p04', s: 'G', t: 'Collections’ own licences',
  aka: ['ARASAAC', 'Pixabay', 'Pexels', 'Unsplash'],
  d: 'Image collections have their own terms of use; ARASAAC links to CC BY-NC-SA 4.0, while Pixabay, Pexels and Unsplash have their own licences that are not Creative Commons.',
  r: [
    'For ARASAAC, the lecture uses pictograms by the author Sergio Palao and names the Government of Aragon as the holder. In the record we write the exact link to the selected pictogram and the checked licence.',
    'Free use in other collections can include restrictions on further distribution of standalone files, selling unchanged copies or showing people and brands. A source that remains under its own licence is clearly marked and not included under our own CC label.'
  ],
  pr: 'Writing “images: Pixabay” under the whole product is not enough; we state the specific image and its conditions.',
  past: 'Automatically labelling a free collection as Creative Commons.',
  rel: ['iskanje-vira', 'pogoj-nc', 'oiv'],
  vir: 'P04, chapter 8',
  lit: [{ t: 'ARASAAC: terms of use', u: 'https://arasaac.org/terms-of-use' }]
},
{
  id: 'evidenca-virov', p: 'p04', s: 'G', t: 'Record of sources',
  d: 'A record for each item of the material: origin or missing information, planned act, legal basis, restrictions, required replacement or permission, date checked.',
  r: [
    'We prepare the record while the material is being made, not just before publication, because the label on the finished product cannot retrospectively create rights in its items. When the material or the way of publication changes, we do not have to search for the origin again.',
    'A correction should be actionable: instead of “rights are not cleared” we write which item has no basis, which act is problematic and how we will replace it. Then we check whether the replacement preserves the learning objective, comprehensibility and accessibility.'
  ],
  pr: 'Luka’s list A–F: A an ARASAAC pictogram, B the teacher’s photo of the tablet with Luka, C an icon from a search engine with unknown conditions, D a speaker made with AI, E the teacher’s text, F a symbol from a licensed program. Each item has its own origin, conditions and decision.',
  past: 'Counting a non-commercial permission as proof that we may sell the material.',
  rel: ['najprej-dejanje', 'tasl', 'izbira-licence', 'upodobljena-oseba'],
  vir: 'P04, chapters 1 and 9; final task “Record of sources and sharing plan”'
}
);
