/* P10 (P10–P11) · Artificial intelligence in education */
window.ATLAS.pojmi.push(
{
  id: 'sistem-ui', p: 'p10', s: 'A', t: 'Artificial intelligence system', aka: ['AI', 'UI', 'OECD definition'],
  d: 'A machine-based system that, for explicit or implicit objectives, infers from the input it receives how to generate outputs such as predictions, recommendations, decisions or new content (OECD definition).',
  r: [
    'AI systems differ in their level of autonomy and adaptiveness after deployment. The key word is **infers**: a program with a fixed rule “if you press the button, play the sound” is not an AI system in this sense.',
    'Machine learning is the basis of most modern AI systems, not only of generative AI. Generative AI, natural language processing and large language models are subsets of the broader field.'
  ],
  pr: 'On a communication board a pupil selects “I want”. The first version plays a recording and opens a page prepared by the teacher (a fixed rule). The second uses the sequence of previous choices (input) and learned patterns to estimate possible continuations (inference) and puts “water” at the top of the list (output). The pupil must still be able to say “I want a rest” or start another message.',
  past: 'Calling every digital tool AI.',
  rel: ['racionalni-agent', 'strojno-ucenje', 'nlp', 'gui', 'pismenost-ui'],
  vir: 'P10–P11, extended guide, chapter 1 (PDF, pp. 3–10, 12–14, 73)',
  lit: [{ t: 'OECD: Explanatory memorandum on the updated OECD definition of an AI system (2024)', u: 'https://www.oecd.org/en/publications/explanatory-memorandum-on-the-updated-oecd-definition-of-an-ai-system_623da898-en.html' }]
},
{
  id: 'nlp', p: 'p10', s: 'A', t: 'Natural language processing', aka: ['NLP'],
  d: 'A field of tasks related to human language, such as classifying messages, translating and generating a summary.',
  r: [
    'The term NLP says **what** we are dealing with, while the term [deep learning](#/concept/globoko-ucenje) says **which method** we can use. A large language model is a case where the two meet.',
    'When judging everyday devices, questions about perceiving, learning and deciding are a good starting point; if we have no description of how something works, we explain which information we are missing.'
  ],
  pr: 'A program sorts parents’ messages by topic (an absence note, a question about the activity day). Before using it we check how often the classification matches the content of the message.',
  past: 'Understanding NLP and deep learning as the same thing.',
  rel: ['sistem-ui', 'globoko-ucenje', 'llm'],
  vir: 'P10–P11, extended guide, chapter 1 (PDF, pp. 3–10)'
},
{
  id: 'pismenost-ui', p: 'p10', s: 'A', t: 'AI literacy',
  d: 'Knowledge and skills with which a user understands how AI systems work and where they go wrong, uses them responsibly and judges their outputs.',
  r: [
    'Since 2 February 2025, Article 4 of the EU Artificial Intelligence Act has required providers and deployers of AI systems to take measures to ensure a sufficient level of AI literacy of their staff.',
    'For a special and rehabilitation educator, literacy also means: separating success with assistance from independent knowledge, protecting pupils’ personal data and checking whether a draft preserves the meaning.'
  ],
  pr: 'Six actions with an instructional video with automatic captions: I recognise the function (automatic speech transcription), evaluate the output (quantity and unit), explain the learning (variety of speech examples), direct the use (correct key terms before showing it), judge suitability (is a checked transcript available?) and examine the effect (could the pupil follow the text and the experiment at the same time?).',
  past: 'Equating AI literacy with knowing how to write prompts.',
  rel: ['sistem-ui', 'izmisljanje', 'osebni-podatki-poziv'],
  vir: 'P10, part 1, introduction'
},
{
  id: 'stirje-pristopi-ui', p: 'p10', s: 'A', t: 'Four approaches to AI', aka: ['Russell and Norvig', 'Turing test'],
  d: 'Russell and Norvig classify approaches by whether we observe acting or thinking and whether the measure is human performance or rationality: acting humanly, thinking humanly, thinking rationally and acting rationally.',
  r: [
    '**Acting humanly**: does the system respond in conversation like a human (the Turing test belongs here). **Thinking humanly**: does the procedure match how people solve the task. **Thinking rationally**: does the conclusion follow logically from the statements. **Acting rationally**: which feasible option promises the best outcome given the data.',
    'Even if we cannot tell an answer from a human one, we do not learn by which procedure it was produced; a human and a chatbot can describe a route through locked doors equally convincingly. A conclusion can be logically valid even though the map used is no longer accurate, so we also check the starting data.'
  ],
  pr: 'A chatbot politely describes the way to the library to a pupil. We judge the same conversation by four criteria: resemblance to a human, match with how humans find a route, logical validity of the conclusion and the expected time on passable routes.',
  past: 'Counting a convincing, human-like answer as proof of a good decision.',
  rel: ['racionalni-agent', 'sistem-ui', 'izmisljanje'],
  vir: 'P10–P11, extended guide, chapter 2 (PDF, pp. 11–14)'
},
{
  id: 'racionalni-agent', p: 'p10', s: 'A', t: 'Rational agent',
  d: 'An agent that chooses the action with the best expected outcome given the goal and the available data (Russell and Norvig).',
  r: [
    'An agent perceives its circumstances and acts on them. The word **expected** matters: the agent may know the usual waiting time for the lift, but cannot know when the lift will arrive today. We separate a poor choice given known data from an unfavourable outcome due to a new circumstance.',
    'The quality of a decision depends on how the goal is defined. A learning app that suggests tasks in which the pupil confirms an answer fastest may keep offering examples they already know; if the goal is applying a new rule, the measure is different, and we also involve the pupil in the decision.'
  ],
  pr: 'A pupil in a wheelchair needs the fastest route without stairs. Route A takes 3 minutes via the stairs, B 5 minutes by lift, C 7 minutes via the ramp. First we exclude A. Today there are another 3 minutes of waiting at the lift: B takes 8 minutes, so we choose C. With one minute of waiting, B would be shorter.',
  past: 'Understanding rationality as imitating human thinking.',
  rel: ['stirje-pristopi-ui', 'sistem-ui', 'spodbujevano'],
  vir: 'P10–P11, extended guide, chapter 2 (PDF, pp. 11–14, 38, 73); Russell and Norvig (2021)'
},
{
  id: 'strojno-ucenje', p: 'p10', s: 'B', t: 'Machine learning', aka: ['ML'],
  d: 'The part of AI in which a model is obtained from examples and applies the recognised patterns to new data, instead of a programmer writing the rules.',
  r: [
    'If a model recognises all the recordings in the training set, we do not yet know how it will work in another classroom; to test it we need **new examples** it did not see during training.',
    'We recognise the type of learning by the information the system receives during training: [supervised](#/concept/nadzorovano), [unsupervised](#/concept/nenadzorovano) or [reinforcement](#/concept/spodbujevano) learning.'
  ],
  pr: 'In Teachable Machine we train a model to distinguish two gestures. A test with a different background shows whether it has learned the gesture or the background.',
  past: 'Counting success on the training examples as proof that it works in new circumstances.',
  rel: ['globoko-ucenje', 'ucni-podatki', 'posplosevanje', 'ucenje-inferenca', 'nadzorovano'],
  vir: 'P10–P11, extended guide, chapters 1 and 3 (PDF, pp. 3–10, 15–21)'
},
{
  id: 'globoko-ucenje', p: 'p10', s: 'B', t: 'Deep learning', aka: ['DL'],
  d: 'A type of machine learning that uses neural networks with several layers.',
  r: [
    'The concepts are nested: machine learning is part of AI, deep learning is a type of machine learning. In a multilayer network the output of one layer of [neurons](#/concept/umetni-nevron) is the input of the next. Large language models are an example of the use of deep learning.'
  ],
  pr: 'A model that distinguishes an open palm from a raised thumb in a photo can be a multilayer neural network; we check what it has learned with new photos.',
  past: 'Calling every AI system or every program that learns deep learning.',
  rel: ['strojno-ucenje', 'umetni-nevron', 'llm', 'nlp'],
  vir: 'P10–P11, extended guide, chapter 1 (PDF, pp. 3–10)'
},
{
  id: 'nadzorovano', p: 'p10', s: 'B', t: 'Supervised learning',
  d: 'The model learns from examples for which the correct answer (label) is already given; it compares its prediction with the label and adjusts the weights.',
  r: [
    'The model predicts a label, and the training procedure takes into account the deviation from the correct one. The goal is to label a new example correctly.',
    '“Supervised” does not mean that someone sits at the computer during training: what decides is whether we have **given target answers** for the training examples.'
  ],
  pr: 'Each training photo has the label “open palm” or “raised thumb”; in a collection of audio recordings, each one is marked as containing speech or music.',
  past: '“The learning is supervised because the teacher watches how the program sorts the pictures.”',
  rel: ['strojno-ucenje', 'nenadzorovano', 'spodbujevano', 'ucni-podatki', 'sokratov-mentor'],
  vir: 'P10–P11, extended guide, chapters 3 and 10 (PDF, pp. 15–21, 54–58)'
},
{
  id: 'nenadzorovano', p: 'p10', s: 'B', t: 'Unsupervised learning',
  d: 'The model itself finds groups or patterns in unlabelled data; the groups are not defined in advance.',
  r: [
    'A human has to explain the meaning of the groups found: the model tells us which examples are similar, not why this matters for the task.'
  ],
  pr: 'A program receives unlabelled photos of gestures and groups them. Only a review shows whether what connects them is the gesture, the brightness of the background or something else.',
  past: 'Counting the groups found as categories known in advance.',
  rel: ['nadzorovano', 'spodbujevano', 'strojno-ucenje'],
  vir: 'P10–P11, extended guide, chapter 3 (PDF, pp. 15–21)'
},
{
  id: 'spodbujevano', p: 'p10', s: 'B', t: 'Reinforcement learning', aka: ['RL'],
  d: 'An agent tries out actions and receives rewards according to their consequences; the learning information comes from the reward for an action.',
  r: [
    'Unlike supervised learning, the agent does not get the correct answer for each example, but feedback on the success of a sequence of actions.'
  ],
  pr: 'In a simulation an agent moves an object or waits, depending on the gesture shown. For a successfully completed series of moves it receives a reward and adjusts its strategy by trial and error to achieve the greatest total reward in the long run; nobody shows it the correct move at each step.',
  past: 'Confusing a reward with a correct label.',
  rel: ['nadzorovano', 'nenadzorovano', 'racionalni-agent'],
  vir: 'P10–P11, extended guide, chapter 3 (PDF, pp. 15–21)'
},
{
  id: 'ucni-podatki', p: 'p10', s: 'B', t: 'Training data',
  d: 'The examples from which a model learns; their variety, the quality of the labels and their similarity to the circumstances of use affect performance and bias.',
  r: [
    'If all the photos of the palm have a light wall and all the photos of the thumb a dark one, the background predicts the label as well as the position of the fingers; even several hundred almost identical photos do not fix this. When collecting data we ensure correct labels, varied circumstances and a suitable representation of both gestures.',
    'In planning we also consider the costs of collecting and processing data, computing capacity, and the consumption of energy and of water for cooling where such cooling is used. We cannot reliably determine the composition of the training data from a set of outputs.'
  ],
  pr: 'A model recognises gestures only in front of a white wall. We check it on new recordings with different backgrounds, of the kind we expect in lessons.',
  past: 'Judging the quality of a model by the number of gestures in the training set.',
  rel: ['strojno-ucenje', 'posplosevanje', 'pretirano-prilagajanje', 'pristranskost'],
  vir: 'P10–P11, extended guide, chapter 3 (PDF, pp. 15–21)'
},
{
  id: 'posplosevanje', p: 'p10', s: 'B', t: 'Generalisation', aka: ['Generalization'],
  d: 'The ability of a model to apply learned patterns to new examples it did not see during training.',
  r: [
    'For testing we set aside new examples that represent the expected circumstances of use: another background, another person, another classroom. We do not use frames from the same video from which we took the training images – neighbouring frames are almost identical and bring little that is new.',
    'We change one circumstance at a time: we show both gestures in front of both backgrounds at the same distance and lighting, then we also check the effect of distance.'
  ],
  pr: 'We test a model for musical instruments with new recordings of the same instruments by other performers, because it is precisely the performer that will change in lessons. We keep the test recordings separate from the training ones.',
  past: 'Using frames from the same recording for testing as for training.',
  rel: ['pretirano-prilagajanje', 'ucni-podatki', 'strojno-ucenje'],
  vir: 'P10–P11, extended guide, chapter 3 (PDF, pp. 15–21, 69)'
},
{
  id: 'pretirano-prilagajanje', p: 'p10', s: 'B', t: 'Overfitting',
  d: 'An error in which a model adapts too closely to the training examples and therefore generalises poorly to new examples.',
  r: [
    'Overfitting is a property of the trained model, not of the data. It is signalled by very good performance in training and a worse result on new examples of the same kind. Before concluding, we also check whether the recording conditions have changed and whether there is an error in the labels.'
  ],
  pr: 'A handwriting model scores 99 out of 100 on the training samples, but considerably less on samples from new writers. We check for overfitting and for the variety of handwriting in the training set.',
  past: 'Giving the result on the training examples as the expected success with new writers.',
  rel: ['posplosevanje', 'strojno-ucenje', 'ucni-podatki'],
  vir: 'P10–P11, extended guide, chapter 3 (PDF, pp. 15–21, 69)'
},
{
  id: 'umetni-nevron', p: 'p10', s: 'B', t: 'Artificial neuron and weight', aka: ['Neuron', 'Weight', 'Weighted sum'], poskus: 'nevron',
  d: 'A computational unit of a neural network: it multiplies each numerical input by its weight, adds up the contributions and converts the sum by a chosen rule into an output, which can be the input to the next layer.',
  r: [
    'The **weight** determines how much and in which direction an input contributes to the sum. In supervised learning the procedure adjusts the weights on the basis of prediction errors, in order to reduce the error on the training examples.',
    'The complete form is output = activation(w · x + b): besides the weights (w) and inputs (x) there is also a bias (b) and an activation function. The calculation below illustrates only the adding up of contributions.'
  ],
  pr: 'Both inputs have the value 1, the weights are 0.8 and −0.3: 1 × 0.8 + 1 × (−0.3) = 0.5. If the second input were 0, the sum would be 0.8. The value 0.5 does not mean a 50% probability of the correct gesture.',
  past: 'Equating an artificial neuron with a biological neuron.',
  rel: ['globoko-ucenje', 'strojno-ucenje', 'ucenje-inferenca'],
  vir: 'P10–P11, extended guide, chapter 3 (PDF, pp. 15–21, 70)'
},
{
  id: 'gui', p: 'p10', s: 'C', t: 'Generative artificial intelligence', aka: ['GenAI', 'Generative AI', 'GUI'],
  d: 'AI that creates new content, such as text, images, sound or code, on the basis of patterns in the training data and the given context.',
  r: [
    'A fluent, convincing answer is not proof of accuracy. In the work of a special and rehabilitation educator GenAI can help with drafts (adapted text, questions, feedback, a mini app), but the teacher checks the meaning, accessibility and fit with the objective.'
  ],
  pr: 'GenAI prepares a draft exercise “Where do we have PE today?”; the teacher checks whether the simplification keeps the condition “if it rains”.',
  past: 'Using a GenAI draft without checking it.',
  rel: ['llm', 'izmisljanje', 'preverjanje-osnutka', 'ui-avtorstvo'],
  vir: 'P10–P11, extended guide, chapter 4 (PDF, pp. 23–28)'
},
{
  id: 'llm', p: 'p10', s: 'C', t: 'Large language model', aka: ['LLM'],
  d: 'A neural network trained on large collections of language data; when generating text, at each step it predicts possible next tokens given the context.',
  r: [
    'Five steps: it splits the text into [tokens](#/concept/zeton), assigns each a [vector](#/concept/vektor), connects information in the sequence with [self-attention](#/concept/samopozornost) in the layers of a [transformer](#/concept/transformer), calculates the [probabilities of continuations](#/concept/verjetnost-naslednjega) and chooses a continuation by sampling; then it repeats the procedure with the extended text.',
    'The model predicts the next **token**, not word, and it **processes** the prompt rather than “understanding” it in the human sense. A chatbot is an application in which the model is one of the components (alongside, for example, search and rules).'
  ],
  pr: 'In the sentence “The kitten sits on …” several continuations fit well; to find out where the kitten really is, we need evidence.',
  past: 'Counting the fluency of an answer as proof that the model knows what is true.',
  rel: ['transformer', 'zeton', 'verjetnost-naslednjega', 'kontekstno-okno', 'izmisljanje', 'nlp'],
  vir: 'P10–P11, extended guide, chapter 4 (PDF, pp. 23–28, 70)'
},
{
  id: 'transformer', p: 'p10', s: 'C', t: 'Transformer',
  d: 'A neural network architecture in which layers with self-attention connect information from different positions in a sequence of tokens and then transform it further.',
  r: [
    'Self-attention is **one of the mechanisms** in the layers of a transformer, not a synonym for it. In other parts of the layer the network further transforms the combined information.',
    'The architecture was described by Vaswani and colleagues (2017). Most modern large language models are based on it.'
  ],
  pr: 'In “The kitten sits on”, when processing the last token, a layer connects information from “kitten” and “sits”, and a further part of the layer transforms it for the prediction.',
  past: '“Self-attention and the transformer are the same thing.”',
  rel: ['samopozornost', 'llm', 'vektor'],
  vir: 'P10–P11, extended guide, chapter 4 (PDF, pp. 23–28, 70)',
  lit: [{ t: 'Vaswani et al. (2017): Attention Is All You Need', u: 'https://arxiv.org/abs/1706.03762' }]
},
{
  id: 'zeton', p: 'p10', s: 'C', t: 'Token',
  d: 'The basic unit into which a language model splits text; it can be a word, part of a word or a punctuation mark.',
  r: [
    'The split depends on the tokeniser used. Four words do not necessarily mean four tokens; each token gets its own numerical ID.'
  ],
  pr: 'In a simplified example, “The kitten sits on” is split into five tokens: “The”, “ kit”, “ten”, “ sits” and “ on” (some with a leading space). The lecture uses the Slovenian sentence “Mačka sedi na” in the same way.',
  past: 'Thinking that the model predicts whole words.',
  rel: ['llm', 'vektor', 'kontekstno-okno'],
  vir: 'P10–P11 exercise, “How does a language model produce an answer?”'
},
{
  id: 'vektor', p: 'p10', s: 'C', t: 'Token vector', aka: ['Embedding'],
  d: 'An ordered list of numbers that the model assigns to a token’s ID and with which it can calculate.',
  r: [
    'A higher ID does not mean a more important token; the ID only makes it possible to select the corresponding vector. The connections between tokens in a specific sentence also depend on the context.'
  ],
  pr: 'The token “ on” has the same ID in “The kitten sits on” and “The teacher writes on”, but in processing it is connected with different information.',
  past: 'Interpreting a token’s number as its meaning or importance.',
  rel: ['zeton', 'samopozornost'],
  vir: 'P10–P11 exercise, step 2'
},
{
  id: 'samopozornost', p: 'p10', s: 'C', t: 'Self-attention', aka: ['Multi-head self-attention'],
  d: 'A mechanism in the layers of a transformer that, when processing a token, weights the information from the available tokens in the sequence differently; several heads mean several such calculations in the same step, whose results are combined.',
  r: [
    'For the token “ on”, “kitten” and “sits” also influence the continuation. That is why the continuation changes if we change the context, even though the last token is the same.',
    'The word “attention” here means a computational procedure; we do not infer from it a human-like conscious focusing.'
  ],
  pr: 'If we replace “The kitten sits” with “The teacher writes”, the final “ on” stays the same, but the information the model connects with it changes, and with it the probabilities of continuations.',
  past: 'Expecting the instruction “take the first message into account” to reliably recover information outside the context window.',
  rel: ['transformer', 'vektor', 'verjetnost-naslednjega', 'kontekstno-okno'],
  vir: 'P10–P11, extended guide, chapter 4 (PDF, pp. 23–28)'
},
{
  id: 'verjetnost-naslednjega', p: 'p10', s: 'C', t: 'Next-token probability and sampling', poskus: 'zeton',
  d: 'For every possible next token the model calculates a probability in the given context; in sampling it chooses one and repeats the procedure with the extended context.',
  r: [
    'The number expresses the probability of a continuation of the text, not the probability that something is true. With sampling several outcomes are possible, so the same prompt can give different answers. Choosing a token does not by itself change the learned weights.'
  ],
  pr: 'Made-up values from the lecture: “carpet” 45%, “chair” 20%, “tree” 12%, other 23%. A classmate gets “carpet”, you get “chair”: both outcomes are possible with sampling.',
  past: '“45% means that the kitten is really on the carpet with that probability.”',
  rel: ['temperatura', 'llm', 'izmisljanje'],
  vir: 'P10–P11 exercise, steps 4 and 5'
},
{
  id: 'temperatura', p: 'p10', s: 'C', t: 'Temperature', poskus: 'zeton',
  d: 'A setting with which, before sampling, we change how pronounced the differences between token probabilities are; at a lower value the most probable continuations stand out more.',
  r: [
    'A lower temperature gives more predictable answers, a higher one more varied answers. Temperature does not fix missing context or a wrong source.'
  ],
  pr: 'If the instruction from the start of a long conversation is already outside the context window, lowering the temperature and repeating the same request does not help; we restate the request and add an example of the wanted form.',
  past: 'Treating temperature as an “accuracy” setting.',
  rel: ['verjetnost-naslednjega', 'kontekstno-okno'],
  vir: 'P10–P11 exercise, concept links'
},
{
  id: 'kontekstno-okno', p: 'p10', s: 'C', t: 'Context window',
  d: 'The limited number of tokens that a model can take into account at the same time during processing.',
  r: [
    'The context includes the instructions, the available parts of the conversation, excerpts from attachments and the text already generated. If an early instruction is no longer among the data for the current answer, the model cannot take it into account directly; we restate the key conditions for a new task.',
    'Because tokens do not correspond to individual letters, we always check a request such as “words of at most five letters”; likewise the number of cards and their order.'
  ],
  pr: 'With a new text we restate the request “Write each instruction on its own line” and attach an example.',
  past: 'Relying on the model to remember everything from the start of the conversation.',
  rel: ['zeton', 'ucenje-inferenca', 'zgled-v-pozivu'],
  vir: 'P10–P11 exercise, quiz “An instruction from the start of the conversation”'
},
{
  id: 'ucenje-inferenca', p: 'p10', s: 'B', t: 'Training a model and using a model', aka: ['Inference'],
  d: 'In training, the weights change on the basis of the error; in use (inference) the model processes the added context with its existing weights.',
  r: [
    'A chatbot’s different answer after your explanation does not by itself prove that the weights changed: the explanation has become part of the context.'
  ],
  pr: 'When we use a trained model on a new image, it calculates a prediction with the weights it has already learned (inference). When you explain a misunderstood term to a chatbot in conversation, the context changes but the weights stay the same.',
  past: '“The chatbot learned from my correction.”',
  rel: ['strojno-ucenje', 'umetni-nevron', 'kontekstno-okno', 'rag'],
  vir: 'P10–P11, extended guide, chapter 3 (PDF, pp. 15–21)'
},
{
  id: 'rag', p: 'p10', s: 'D', t: 'Retrieval before generation', aka: ['RAG', 'Retrieval-augmented generation'],
  d: 'For a question, the application finds relevant passages in selected sources and includes them in the context; the model then generates an answer with them (retrieval-augmented generation).',
  r: [
    'Four steps: the question becomes a search query; a search engine finds passages in the selected sources; the application adds them to the question; the model composes the answer and may show references with it. We look for an error step by step: if the passage found is only about boiling, we check the query and the choice of source; if the passage correctly states evaporation at room temperature but the answer claims that water evaporates only when boiling, we correct the explanation.',
    'RAG can improve grounding, but it does not guarantee a match: the model can extend the passage or contradict it. The passage found does not update the model’s weights.'
  ],
  pr: 'The sheet-of-paper test: we cover the answer, write down the most important claim from the passage found ourselves and compare. We mark negations and expressions such as “only”, “always” or “on condition that” separately.',
  past: 'Counting a reference to a source as proof that the claim comes from the source.',
  rel: ['izmisljanje', 'sklep-iz-raziskave', 'kontekstno-okno', 'ucenje-inferenca'],
  vir: 'P10–P11, extended guide, chapter 5 (PDF, pp. 29–30, 71, 74)',
  lit: [{ t: 'Lewis et al. (2020): Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks', u: 'https://arxiv.org/abs/2005.11401' }]
},
{
  id: 'izmisljanje', p: 'p10', s: 'D', t: 'Hallucination', aka: ['Confabulation', 'Fabrication'],
  d: 'The model composes a factually wrong or invented answer and presents it as fact, for example a convincing citation of an article that does not exist.',
  r: [
    'Hallucination arises from the way text is generated: the model chooses probable continuations; it does not check facts. When a model cites a study, we first check that the source exists, then whether the data support the specific conclusion and its scope.',
    'A well-known example is the US court case Mata v. Avianca (2023), in which a filing cited six fabricated court decisions.'
  ],
  pr: 'The model cites an article and attributes to it a conclusion about all pupils. We open the cited passage and check the sample, the task and the measured outcome.',
  past: '“Two answers from the model state the same conclusion, so we have two independent confirmations.”',
  rel: ['nepopoln-odgovor', 'pristranskost', 'verjetnost-naslednjega', 'rag', 'sklep-iz-raziskave'],
  vir: 'P10–P11, extended guide, chapter 5 (PDF, pp. 29–30, 71)'
},
{
  id: 'nepopoln-odgovor', p: 'p10', s: 'D', t: 'Incomplete answer',
  d: 'An answer that contains only correct sentences but omits information that changes the decision.',
  r: [
    'Hallucination, an incomplete answer and bias are three different problems and require three different fixes. With an incomplete answer we restore the omitted condition; stylistic smoothing does not remove the error.'
  ],
  pr: 'A summary of instructions for an experiment describes mixing the substance, but omits the condition of when the pupil may add it. The teacher restores exactly this condition.',
  past: 'Counting an answer without a wrong sentence as complete.',
  rel: ['izmisljanje', 'pristranskost', 'preverjanje-osnutka'],
  vir: 'P10–P11, extended guide, chapter 5 (PDF, pp. 29–30)'
},
{
  id: 'pristranskost', p: 'p10', s: 'D', t: 'Bias',
  d: 'A systematic pattern that can cause unbalanced depiction or treatment of people and reinforce stereotypes.',
  r: [
    'We look for bias in a pattern that repeats across a set of otherwise possible depictions. If in all the illustrations of group work pupils who use a wheelchair are only observers, a limited idea of their roles is reinforced. We review who asks the questions, leads the experiment and reports, add depictions and check the whole set.',
    'A possible source is imbalances in the training data, but we cannot determine the exact cause from the images alone; we also review the wording of the prompt and our own selection of images.'
  ],
  pr: 'In all the GenAI images for a conversation about occupations, care work is done only by women and engineering only by men. The set reinforces a stereotype; we prepare varied depictions in both occupations.',
  past: 'Concluding from eight images that the training data contain no example of a certain group.',
  rel: ['ucni-podatki', 'izmisljanje', 'nepopoln-odgovor', 'gui'],
  vir: 'P10–P11, extended guide, chapter 5 (PDF, pp. 29–30, 71)'
},
{
  id: 'sklep-iz-raziskave', p: 'p10', s: 'D', t: 'From an article to a decision', aka: ['Participants, comparison, outcome'],
  d: 'Before we derive a recommendation for working with a pupil from a summary of a study, we check the participants, the comparison and the measured outcome, and the scope of the claim.',
  r: [
    'The summary “Listening to text improves independent reading for all pupils” goes beyond an invented study in which pupils with reading difficulties answered more questions about the content correctly while listening than when reading a comparable text on their own, and later reading without support was not measured. The summary widens the group and changes the outcome.',
    'We pay attention to words that set the scope: “all”, “some”, “only”, “always”, “on condition that”. In science, listening can be a sensible route to the data without any conclusion about progress in reading.'
  ],
  pr: 'Passage found: “Some birds fly away in autumn.” The model’s summary: “All birds fly away in autumn.” The reference exists, but the word “all” goes beyond the claim in the passage.',
  past: 'Counting the existence of a reference as proof that the source supports the summary.',
  rel: ['rag', 'izmisljanje', 'uspeh-ob-pomoci', 'previdna-razlaga'],
  vir: 'P10–P11, extended guide, chapter 5 (PDF, pp. 29–30, 71, 74)'
},
{
  id: 'detektorji-ui', p: 'p10', s: 'E', t: 'AI text detectors',
  d: 'Tools that, on the basis of selected features, estimate whether a text resembles examples they attribute to AI; the result is not proof of authorship or of a violation.',
  r: [
    'Before interpreting a percentage we need to know what the indicator means: whether the tool scores the whole text, marks passages or shows the share of text with a certain label. “90% AI” is not 90% of the sentences and not a 90% probability of a violation. A **false positive** marks a human text as AI-generated, a **false negative** leaves an AI text unmarked.',
    'Research results depend on the task, the language and the generator. Van Vlasselaer et al. (2026): four tools classified all 40 human student texts correctly; with mixed texts the task was harder (Pangram, by a strict criterion, 37 of 40). Vičič (2026), Slovenian news texts: the same method reached 97% accuracy on ChatGPT variants and 64% on DeepSeek variants. Such shares describe the method on collections, not the probability that an individual pupil used AI.',
    'We proceed step by step: we return to the objective and the agreement on permitted help, look at the process (drafts, sources) and allow an accessible defence, orally, in writing or with the agreed communication support. A pupil who uses agreed word prediction may be wrongly flagged.'
  ],
  pr: 'A detector flags a pupil’s essay as probably AI-generated. With the pupil we review the drafts and the permitted help and, in an accessible form, ask them to explain how they developed the idea.',
  past: 'Confirming a violation because another similar tool also suggests it.',
  rel: ['vodni-zig', 'opis-uporabe-gui', 'oznacevanje-vsebin', 'ui-avtorstvo'],
  vir: 'P10–P11, extended guide, chapter 6 (PDF, pp. 32–40, 72, 74)',
  lit: [{ t: 'Weber-Wulff et al. (2023): Testing of detection tools for AI-generated text', u: 'https://link.springer.com/article/10.1007/s40979-023-00146-z' }, { t: 'Van Vlasselaer et al. (2026): Who wrote this?', u: 'https://doi.org/10.1007/s40979-026-00226-w' }, { t: 'Vičič (2026): AI text detection for under-resourced languages (PDF)', u: 'https://ceur-ws.org/Vol-4323/invited2.pdf' }]
},
{
  id: 'vodni-zig', p: 'p10', s: 'E', t: 'Text watermark', aka: ['Statistical watermark'],
  d: 'In one marking method, while writing, the generator determines a group of tokens for the next step and slightly increases their chance of being chosen; a tool that knows the procedure checks whether these tokens appear more often than expected.',
  r: [
    'A watermark is a **statistical pattern** in the sequence, not a single characteristic word or a signature. The group of tokens can change with the context. If the method was not used, we cannot expect the pattern.',
    'Even a detected signal of origin does not explain which help was agreed, who checked the claims and what the student understands.'
  ],
  pr: 'For each position in the text, the checking tool determines the expected group of tokens again and counts how often they occur; a deviation from what is expected is a signal, not proof of a violation.',
  past: 'Inferring a watermark from one unusual word.',
  rel: ['oznacevanje-vsebin', 'detektorji-ui', 'zeton', 'verjetnost-naslednjega'],
  vir: 'P10–P11, extended guide, chapter 6 (PDF, pp. 32–40)',
  lit: [{ t: 'Kirchenbauer et al. (2023): A Watermark for Large Language Models', u: 'https://proceedings.mlr.press/v202/kirchenbauer23a.html' }]
},
{
  id: 'oznacevanje-vsebin', p: 'p10', s: 'E', t: 'Marking synthetic content', aka: ['AI Act', 'Machine-readable marking'],
  d: 'Machine-readable marking of AI-generated content (e.g. a watermark), which Article 50 of the EU Artificial Intelligence Act provides for providers of certain systems.',
  r: [
    'A watermark is part of transparency, not a check of authorship of student work: the absence of a detected watermark does not mean that a text was not produced with AI, and a detector’s score is not a detected watermark. The details of implementation by individual providers change, so we check them at the time of use.'
  ],
  pr: 'An image created with a tool that embeds an invisible watermark can be recognised as synthetic; a photo of the same scene taken with a phone cannot.',
  past: 'Treating a detector result as a detected watermark.',
  rel: ['vodni-zig', 'detektorji-ui', 'ui-avtorstvo'],
  vir: 'P10–P11, extended guide, chapter 6 (PDF, pp. 32–40)'
},
{
  id: 'opis-uporabe-gui', p: 'p10', s: 'E', t: 'Transparent description of GenAI use', aka: ['AI use statement'],
  d: 'A short note with an assignment that says what the tool was used for and what the author chose, added, checked and rejected.',
  r: [
    'Example: “I used a chatbot for three suggestions for the structure of the assignment. I chose the second one and added a comparison of the limitations of the two studies. I checked the data in the original sources. I rejected the first suggestion because it equated success with support with independent knowledge.” A description is useful when it matches the actual course of work and the course guidelines.',
    'Before using it in school we check the terms of service, age limits, the institution’s rules and permissions for materials; we do not enter protected data into a public tool. If students have different access to a paid service, we offer everyone the same output prepared in advance.'
  ],
  pr: 'The agreement allows language editing. The tool changes “can help” to “definitely helps”. In the drafts the student shows whether they noticed the change and why they accepted or rejected it; a change in meaning is worth correcting even if a detector does not flag it.',
  past: 'Concealing the use of GenAI or describing it in general terms (“I used AI to help me”).',
  rel: ['detektorji-ui', 'ui-avtorstvo', 'uspeh-ob-pomoci'],
  vir: 'P10–P11, extended guide, chapter 6 (PDF, pp. 32–40, 72, 74)',
  lit: [{ t: 'UL PEF (2025): Guidelines for the ethical use of generative AI in the teaching process (PDF, in Slovenian)', u: 'https://www.pef.uni-lj.si/wp-content/uploads/2025/11/Smernice-za-eticno-uporabo-generativne-umetne-inteligence-v-pedagoskem-procesu.pdf' }]
},
{
  id: 'pet-sestavin-poziva', p: 'p10', s: 'F', t: 'Five components of a prompt',
  d: 'We build a prompt from a role, a task, a context, an example, and a format with constraints.',
  r: [
    'With the request “Simplify the instructions for PE”, the model has to choose for itself what to shorten and may leave out exactly the exception for which we set the task. A five-part prompt: **role** (“Act as a teacher’s assistant preparing reading material.”), **task** (“Rewrite the class agreement and prepare two questions …”), **context** (“The pupils know the words rain, playground and gym. They follow short sentences and one piece of information per line more easily.”), **example** (“It’s raining today. Where do we have PE?”) and **format and limits** (“Describe both weather options. Keep the rule about when we may leave. Put the answers in a separate part for the teacher.”).',
    'The role steers the style, but it does not give the tool knowledge of the class agreement, the pupils or the curriculum: we attach the original agreement. From the finding “the reader follows one piece of information per line more easily” we derive a requirement for the text; such a requirement cannot be reliably derived from a name or a diagnosis.'
  ],
  pr: 'Role: “You are a maths teacher.” Task: “Create an exercise for choosing the larger of two numbers up to 20.” Context: “The pupil reads numbers and operates the keyboard.” Example: “With 8 and 12 the correct choice is 12; if 8 is chosen, ask which number comes later when counting.” Format: “One HTML page in Slovenian, buttons at least 44 × 44 px, contrast at least 4.5:1, visible focus, no dragging and no time limit.”',
  past: 'The prompt “Make an exercise for a pupil with SEN” without an objective, context or format.',
  rel: ['zgled-v-pozivu', 'osebni-podatki-poziv', 'preverjanje-osnutka', 'dostopna-aplikacija'],
  vir: 'P10–P11, extended guide, chapter 7 (PDF, pp. 42–49, 64, 74)'
},
{
  id: 'zgled-v-pozivu', p: 'p10', s: 'F', t: 'Example in a prompt', aka: ['Few-shot prompting'],
  d: 'A prompting strategy in which we show a finished example of the wanted form and ask for a new product following the same pattern.',
  r: [
    'We choose the strategy according to the problem in the previous response: if the format is inconsistent, we show another pair of original and adapted sentences; if conditions get lost, the model should first list each rule separately, we compare the list with the original and only then ask for the rewrite; if we are deciding between two solutions, we ask for both and compare which one requires the wanted cognitive action from the pupil.',
    'After composing the prompt we remove the example as a test and compare: is it still clear from the prompt how long and how demanding the sentences should be?'
  ],
  pr: 'Vocabulary cards have a different format every time. For three words we show a finished card and ask for a card for a new word following the same pattern.',
  past: 'Merely repeating the same request when the format is inconsistent.',
  rel: ['pet-sestavin-poziva', 'kontekstno-okno'],
  vir: 'P10, part 2, prompting strategies'
},
{
  id: 'osebni-podatki-poziv', p: 'p10', s: 'F', t: 'Personal data in a prompt',
  d: 'We enter into a prompt only the data the task really needs and prefer to describe a fictional situation; data about health and special needs are special categories of personal data.',
  r: [
    'Personal data are any information relating to an identifiable person (GDPR, Article 4); processing should be limited to what is necessary (the data minimisation principle, Article 5); data concerning health are a special category (Article 9). Even a combination of seemingly neutral data (a school, a rare event) can identify a person.',
    'We do not enter a pupil’s name, grades, health data, photo or parts of the individualised programme into a public chatbot; even after replacing the name with an initial, the combination of school, class and an exceptional event could identify them. Settings for chat history or memory are a separate question: we are equally careful in a temporary chat.',
    'We check the privacy settings and terms of the tool and the institution’s rules; for users’ age, the terms of the tools and the Slovenian Personal Data Protection Act (ZVOP-2) apply.'
  ],
  pr: 'Instead of “Luka Novak, 6b, X Primary School, with autism” we write: “A fictional pupil reads short sentences, knows symbols and selects with the keyboard.”',
  past: 'Replacing the name with an initial and adding the whole assessment report.',
  rel: ['pet-sestavin-poziva', 'upodobljena-oseba', 'pismenost-ui'],
  vir: 'P10–P11, extended guide, chapter 7 (PDF, pp. 42–49)'
},
{
  id: 'preverjanje-osnutka', p: 'p10', s: 'F', t: 'Checking a GenAI draft', poskus: 'dogovor', aka: ['Does the shorter text still mean the same?'],
  d: 'Before use we check whether the draft preserves the meaning, the conditions and the learning objective, whether the answer key is correct, and whether the responses and the interface are accessible.',
  r: [
    'In simplification a condition or the scope of a claim is often lost. The original agreement: “On days when it is not raining we have PE on the playground, when it rains we have it in the gym. Whatever the weather, we may leave the classroom only when the teacher gives the signal.” It contains two decisions: the weather determines the place, the signal determines leaving.',
    'A draft with an error: “If it rains, go to the gym. If the sun is shining, go to the playground. The teacher will give you a signal.” In sun and in rain both versions would lead to the same choice; **a cloudy day without rain reveals the most**, because the draft has no instruction for it, and the imperative “go” can be understood as leaving at once. We test all four combinations of weather and signal, and cases with negation, quantity or the words “some” and “all”.'
  ],
  pr: 'The corrected version: “If it rains, we have PE in the gym. If it is not raining, we have PE on the playground. Wait in the classroom for the teacher’s signal. Only then may you leave.” For the case “It is cloudy. It is not raining.” we ask the pupil where they have PE, then whether they may leave if there has been no signal yet; with pictures we check what the symbol means to them.',
  past: 'Checking only the grammar and the appearance of the draft.',
  rel: ['nepopoln-odgovor', 'pet-sestavin-poziva', 'izmisljanje', 'preizkus-aplikacije'],
  vir: 'P10–P11, extended guide, chapter 8 (PDF, pp. 50–52, 64)'
},
{
  id: 'ucne-strategije', p: 'p10', s: 'G', t: 'Effective learning strategies', aka: ['Dunlosky', 'Elaborative interrogation', 'Self-explanation'],
  d: 'A research review (Dunlosky et al., 2013) rates practice testing (retrieval from memory) and distributed practice as having high utility, and interleaved practice as having moderate utility.',
  r: [
    '[Practice testing](#/concept/samotestiranje): I answer without notes, then check. [Distributed practice](#/concept/razporejanje-vadbe): I divide learning into several sessions. [Interleaved practice](#/concept/prepletanje-vadbe): I alternate different types of tasks. **Elaborative interrogation**: I ask myself why a piece of information is decisive. **Self-explanation**: I explain how I arrived at my choice and which option I rejected.',
    'I note whether I found the solution myself, after a question, or only after seeing an example; I start the next study session with the concept where the help was greatest. A chatbot can prepare new questions, but when judging solutions I rely on checked course material.',
    'GenAI can support these strategies: it asks a question, waits for my own answer, only then gives a hint and later a new example.'
  ],
  pr: 'A week before the exam. Monday: without notes I describe the three types of machine learning with examples, check and write down one unclear point. Wednesday: I interleave tasks (machine learning, an error in an adapted instruction) and ask myself for each why the information is decisive. Friday: I explain my choice, solve a new example without hints and check uncertainties against the lecture.',
  past: 'Counting rereading notes several times as practice testing.',
  rel: ['samotestiranje', 'razporejanje-vadbe', 'prepletanje-vadbe', 'sokratov-mentor', 'uspeh-ob-pomoci'],
  vir: 'P10–P11, extended guide, chapter 9 (PDF, pp. 53–56, 72, 74); Dunlosky et al. (2013)',
  lit: [{ t: 'Dunlosky et al. (2013): Improving Students’ Learning With Effective Learning Techniques', u: 'https://pubmed.ncbi.nlm.nih.gov/26173288/' }]
},
{
  id: 'samotestiranje', p: 'p10', s: 'G', t: 'Practice testing', aka: ['Retrieval practice', 'Self-testing'],
  d: 'We try to retrieve the answer from memory before checking the solution.',
  r: [
    'Dunlosky et al. (2013) rate practice testing among the techniques of high utility. Reading the solution before one’s own attempt is not retrieval; after checking and correcting we put the task aside, and the next attempt shows what we can retrieve after a break.'
  ],
  pr: 'First, without notes, I describe three types of machine learning and add examples, then I open the guide and check.',
  past: 'Counting rereading notes as practice testing.',
  rel: ['ucne-strategije', 'razporejanje-vadbe', 'uspeh-ob-pomoci'],
  vir: 'P10–P11, extended guide, chapter 9 (PDF, pp. 53–56)'
},
{
  id: 'razporejanje-vadbe', p: 'p10', s: 'G', t: 'Distributed practice', aka: ['Spaced practice', 'Spacing'],
  d: 'We divide learning into several sessions separated in time, instead of compressing it into one.',
  r: [
    'Dunlosky et al. (2013) also rate distributed practice among the techniques of high utility. A break between sessions allows us to check, at the next attempt, what we can retrieve without a recent review.'
  ],
  pr: 'I explain the difference between training and inference today and retrieve it again without notes a few days later.',
  past: 'Compressing all revision into one evening before the exam.',
  rel: ['ucne-strategije', 'samotestiranje', 'prepletanje-vadbe'],
  vir: 'P10–P11, extended guide, chapter 9 (PDF, pp. 53–56)'
},
{
  id: 'prepletanje-vadbe', p: 'p10', s: 'G', t: 'Interleaved practice', aka: ['Interleaving'],
  d: 'In the same practice session we alternate different types of tasks, so that each time we have to recognise for ourselves what the task requires.',
  r: [
    'Dunlosky et al. (2013) rate interleaved practice among the techniques of moderate utility. It is useful to combine it with elaborative interrogation: for each example we ask why a particular piece of information is decisive.'
  ],
  pr: 'After an example of machine learning I look for the error in an adapted instruction, then I solve an example of another type of machine learning.',
  past: 'Practising only one type of task in a row and attributing the success to understanding.',
  rel: ['ucne-strategije', 'samotestiranje', 'razporejanje-vadbe'],
  vir: 'P10–P11, extended guide, chapter 9 (PDF, pp. 53–56)'
},
{
  id: 'uspeh-ob-pomoci', p: 'p10', s: 'G', t: 'Success with assistance is not independent knowledge',
  d: 'A better result during practice with GenAI does not necessarily carry over to an independent test; success with assistance does not yet confirm better learning.',
  r: [
    'Bastani et al. (2025, PNAS) followed almost a thousand secondary school students in maths: the control group practised without GenAI, a second group with an ordinary chatbot (GPT Base), and a third with a version designed to guide with hints (GPT Tutor). **During practice** the GPT Base group performed 48% better than the control group, and GPT Tutor 127% better. **On the independent test** without assistance, the GPT Base group performed 17% worse than the control group; for GPT Tutor the difference was not statistically significant.',
    'The figures 48 and 17 are relative differences from the control group in each measurement; adding them up does not give “a 65 percentage-point drop in knowledge”, and 127% describes the size of the advantage in practice, not a share of correct solutions. Tutoring design mitigated the problem, but the data do not confirm that GPT Tutor outperformed the control group on the test; nor can we predict the effect for every pupil or subject.',
    'In practice the pupil should first try on their own; if they get stuck, they get one hint, enough time and the chance to correct. Later we check a new example without content help, while keeping access.'
  ],
  pr: 'After a guided exercise we prepare a new example without content hints and keep the pupil’s usual way of access, for example the keyboard.',
  past: '“GPT Tutor gave the students 127% more knowledge.”',
  rel: ['ucne-strategije', 'sokratov-mentor', 'dostop-vsebinska-pomoc', 'dokaz-ucenja'],
  vir: 'P10–P11, extended guide, chapter 9 (PDF, pp. 53–56, 72, 74)',
  lit: [{ t: 'Bastani et al. (2025): Generative AI without guardrails can harm learning', u: 'https://doi.org/10.1073/pnas.2422633122' }]
},
{
  id: 'sokratov-mentor', p: 'p10', s: 'G', t: 'Socratic tutor', aka: ['Socratic guidance', 'Socratic questioning'],
  d: 'A prompt with which GenAI acts as a tutor who does not give the solution, but asks questions, waits for one’s own answer and offers one hint at a time.',
  r: [
    'The next question depends on our answer. In the example from the guide, the first question reveals a misconception (“supervised means the teacher is at the computer”), the second directs attention to the labels, the third puts the original criterion to the test (the teacher stays, the labels disappear), the fourth asks for self-explanation, and the last checks transfer to audio recordings.',
    'If the tutor offers the solution too early, we stop it: “Give me a different example and this time wait until I explain my choice.” We check the tutor’s summary against the course material and underline what we really explained ourselves.'
  ],
  pr: '“Guide me in distinguishing the types of machine learning with one question at a time. Wait for my answer. If it is imprecise, pick one part of my explanation and use a further question to steer me towards the missing information. Let me try again before giving the solution. Finally, give me a different example without hints.”',
  past: 'Using GenAI so that it does for us the cognitive work we want to practise.',
  rel: ['ucne-strategije', 'uspeh-ob-pomoci', 'stopnjevanje-namigov', 'nadzorovano'],
  vir: 'P10–P11, extended guide, chapter 10 (PDF, pp. 54–58, 74)'
},
{
  id: 'dostopna-aplikacija', p: 'p10', s: 'H', t: 'An accessible mini app for pupils with SEN',
  d: 'An app that we create with a GenAI prompt and accessibility criteria set in advance, and test with the pupil.',
  r: [
    'The path leads from the barrier to a sketch: the pupil knows the words playground and gym, selects between buttons with the keyboard, and finds dragging a picture difficult. On paper the teacher sketches the screen: the rules about the weather, today’s weather and the question, two equal options, a response that stays visible, and a continuation that the pupil triggers.',
    'Criteria in the prompt for the prototype: buttons at least 44 × 44 CSS pixels (the WCAG 2.5.8 baseline is 24 × 24; we chose a larger target), text contrast at least 4.5:1, a clear focus outline, Tab and Enter or the space bar, listening to the instruction on request, no flashing, dragging or time limits. We measure the whole active area of the button, not just the symbol; a single measurement does not confirm the accessibility of the whole app.',
    'We judge the measured properties against the criteria: a larger area does not make up for too little contrast. Once the criteria are met, a test of selection and correction with the pupil’s way of operating follows.'
  ],
  pr: '“Prepare a case with rain and a case without rain. With the sentence ‘It is cloudy. It is not raining.’ the correct choice is the playground. If the pupil chooses the gym, ask ‘What does it say about the rain?’ and allow a correction. With a correct choice, explain the connection between the weather and the place. Let the pupil decide when to continue.”',
  past: 'Confirming usability with a screenshot.',
  rel: ['pet-sestavin-poziva', 'preizkus-aplikacije', 'velikost-cilja', 'kontrast-besedila'],
  vir: 'P10–P11, extended guide, chapter 11 (PDF, pp. 59–64, 74)',
  lit: [{ t: 'W3C: Understanding SC 2.5.8 Target Size (Minimum)', u: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html' }, { t: 'W3C: Understanding SC 1.4.3 Contrast (Minimum)', u: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html' }]
},
{
  id: 'preizkus-aplikacije', p: 'p10', s: 'H', t: 'Testing the app and checking knowledge',
  d: 'With an app we separate a functional test (answer key, sequence, accessibility) from checking the pupil’s independent knowledge, and we define a fix and a retest.',
  r: [
    'Three consecutive checks: **content** (both choices for each weather; the key, the hint and the explanation keep the same agreement; when listening, “not” is clearly audible), **operation** (without a mouse we find both buttons, the focus outline shows the position, correction, response and continuation are reachable; with a switch we test the pupil’s actual setting) and **testing with the pupil** (meaning of the symbols, the first choice, help, correction, effort, a new example for an independent decision).',
    'We change one thing and repeat the test: if the hint after an error disappears too quickly, we ask “Keep the same case and hint until the pupil corrects the choice or continues on their own” and repeat the wrong choice with the same case.'
  ],
  pr: 'An appropriate test: after an error the pupil reads the hint, corrects the choice for the same case and continues on her own. Three correct answers in a row do not show whether the hint and the correction can be reached.',
  past: 'Counting the fact that the app works as proof that the pupil has learned.',
  rel: ['dostopna-aplikacija', 'preverjanje-osnutka', 'dokaz-ucenja', 'funkcija-dostop-dosezek'],
  vir: 'P10–P11, extended guide, chapter 11 (PDF, pp. 59–64, 74)'
}
);
