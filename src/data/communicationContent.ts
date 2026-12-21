import type { CommConditionId } from '../types/clinical';

export interface StimulusItem {
  id: string;
  word: string;
  semanticCue: string;
  phonemicCue: string;
  svgKind: 'cup' | 'watch' | 'glasses' | 'key' | 'toothbrush' | 'pen';
}

export const NAMING_STIMULUS_ITEMS: StimulusItem[] = [
  { id: 'cup', word: 'Cup / Mug', semanticCue: 'You drink tea or water out of it', phonemicCue: 'Starts with "Kuh..."', svgKind: 'cup' },
  { id: 'glasses', word: 'Glasses', semanticCue: 'You wear them on your face to help you read or see', phonemicCue: 'Starts with "Gl..."', svgKind: 'glasses' },
  { id: 'watch', word: 'Watch / Clock', semanticCue: 'You wear it on your wrist to tell the time', phonemicCue: 'Starts with "Woh..."', svgKind: 'watch' },
  { id: 'key', word: 'Key', semanticCue: 'You use it to unlock a door or car', phonemicCue: 'Starts with "Kee..."', svgKind: 'key' },
  { id: 'toothbrush', word: 'Toothbrush', semanticCue: 'You put toothpaste on it to clean your teeth', phonemicCue: 'Starts with "Too..."', svgKind: 'toothbrush' },
  { id: 'pen', word: 'Pen / Pencil', semanticCue: 'You hold it in your hand to write on paper', phonemicCue: 'Starts with "Peh..."', svgKind: 'pen' },
];

export const COMM_SCREEN_TASKS = {
  yesNoQuestions: [
    'Is your name [Patient Correct Name]? (Target: YES)',
    'Are we inside a supermarket right now? (Target: NO)',
    'Are we in a hospital today? (Target: YES)',
    'Are the lights in this room turned off right now? (Check environment)',
  ],
  auditoryCommands: [
    '1-Step: "Close your eyes" / "Look toward the window" / "Give me a thumbs up"',
    '2-Step: "Point to the ceiling, and then touch your nose"',
    'Complex / Comparative: "Before you point to the door, touch your chin" / "Do you put your shoes on before your socks?"',
  ],
  automaticAndRepetition: [
    'Automatic Speech: Count from 1 to 10; say the days of the week (Monday, Tuesday...)',
    'Sentence Completion: "Youstir your tea with a..." / "Grass is green and the sky is..."',
    'Repetition: "Cup" → "Hospital bed" → "No ifs, ands, or buts" → "The nurse brought a warm blanket"',
  ],
  readingAndWriting: [
    'Single-Word Reading Match: Show written word "CUP" or "KEY" and ask patient to point to matching picture card.',
    'Written Command (No verbal cue!): Show card reading "CLOSE YOUR EYES" — ask patient to do what it says.',
    'Writing Quick Check: Write first name, write today’s day/town, or write 1 short phrase about how they feel.',
  ],
  motorSpeechTasks: [
    'Sustained Phonation: Take a deep breath and hold "Ahhh" clearly for 5–10 seconds (loudness, steadiness, wet/breathy/strained voice).',
    'Alternating Motion Rate (AMR): Repeat "puh-puh-puh", "tuh-tuh-tuh", "kuh-kuh-kuh" smoothly for 5 seconds each.',
    'Sequential Motion Rate (SMR): Repeat "puh-tuh-kuh, puh-tuh-kuh" (note articulatory groping/sequencing shifts = Apraxia vs. consistent slurring = Dysarthria).',
    'Increasing Word Length: "Thick" → "Thicker" → "Thickening" | "Hospital" | "Ambulance" | "Refrigerator".',
  ],
};

export interface CommEducationHandoutData {
  id: CommConditionId;
  title: string;
  subtitle: string;
  keyReassurance: string;
  whatIsIt: string;
  commonCauses: string;
  whatYouMightNotice: string[];
  whatHelpsRecovery: string[];
}

export const COMM_EDUCATION_DATA: Record<CommConditionId, CommEducationHandoutData> = {
  aphasia: {
    id: 'aphasia',
    title: 'Understanding Aphasia',
    subtitle: 'Information for Patients, Whānau, and Ward Staff',
    keyReassurance: 'Aphasia is a language difficulty — NOT a loss of intelligence. The person still knows who they are, thinks clearly, and has opinions and decisions to share.',
    whatIsIt:
      'Aphasia happens when injury to the language networks of the brain (most often on the left side) makes it harder to find spoken words, put sentences together, understand fast conversation, read, or write.',
    commonCauses: 'Most commonly caused by a stroke, traumatic brain injury (TBI), brain tumour, brain surgery, or neurological infection.',
    whatYouMightNotice: [
      'Knowing the exact thought in your head, but the word feels "stuck on the tip of the tongue" (word-finding difficulty).',
      'Saying a related word by accident (e.g., "fork" instead of "spoon" or "yes" when meaning "no").',
      'Finding fast group conversations or noisy hospital rooms exhausting to follow.',
      'Difficulty reading messages on a phone, menus, or hospital forms, or spelling words on paper.',
    ],
    whatHelpsRecovery: [
      'Early Speech-Language Therapy and using every helpful communication channel (writing key words, pointing, gesture, pictures).',
      'Lots of patience and calm, unhurried 1-on-1 conversations with whānau and hospital staff.',
      'Brain recovery happens rapidly in the first weeks and months — fatigue makes word-finding harder, so short rested chats work best.',
      'Community connection through AphasiaNZ (0508 APHASIA) and ongoing rehabilitation.',
    ],
  },
  apraxia: {
    id: 'apraxia',
    title: 'Understanding Apraxia of Speech',
    subtitle: 'Information for Patients, Whānau, and Ward Staff',
    keyReassurance: 'In Apraxia of Speech, the mouth muscles themselves are NOT paralysed — the difficulty is in the brain’s "movement message" coordinating the lips, tongue, and voice on demand.',
    whatIsIt:
      'Apraxia of Speech (also called Verbal Apraxia) is a motor-planning speech condition. Your brain knows the exact words you want to say, but sending the precise timing instructions to your lips, jaw, and tongue gets disrupted — a bit like knowing a tune by heart, yet your fingers keep hitting the neighboring piano key.',
    commonCauses: 'Usually caused by a stroke or brain injury affecting speech-planning areas of the brain; it often occurs alongside aphasia.',
    whatYouMightNotice: [
      'Visible effort or "groping" of the lips and tongue while trying to start a word.',
      'Automatic greetings ("Hello!", "Thank you", swearing, or counting) may pop out effortlessly, yet repeating that exact same word on request feels impossible.',
      'Longer words ("ambulance", "medication") are much harder than short words, and errors change from one try to the next.',
      'Understanding of other people is often much stronger than spoken speech (unless aphasia is also present).',
    ],
    whatHelpsRecovery: [
      'Targeted motor-speech practice with a Speech-Language Therapist to retrain smooth sound patterns.',
      'Slowing down, watching the speaker’s mouth, or saying familiar phrases gently in unison ("choral speech").',
      'Keeping a low-tech communication board, alphabet board, or notepad handy so urgent needs never rely on speech alone.',
      'Taking pressure off: frustration tightens speech coordination, whereas calm pauses help words flow.',
    ],
  },
  dysarthria: {
    id: 'dysarthria',
    title: 'Understanding Dysarthria',
    subtitle: 'Information for Patients, Whānau, and Ward Staff',
    keyReassurance: 'Dysarthria affects the strength, speed, or coordination of the speech muscles — it does NOT mean the person cannot understand you or think clearly.',
    whatIsIt:
      'Clear speech uses over 100 muscles across your lungs (breath support), voice box, soft palate, tongue, jaw, and lips. Dysarthria occurs when weakness, stiffness, slowness, or reduced coordination in those muscles makes speech sound slurred, quiet, breathy, strained, or slower than usual.',
    commonCauses: 'Stroke, traumatic brain injury, Parkinson’s disease, Motor Neurone Disease (MND), Multiple Sclerosis, Guillain-Barré, or general critical illness weakness.',
    whatYouMightNotice: [
      'Speech sounding slurred, mumbled, quiet, nasal, or hoarse — especially later in the day when tired.',
      'Running out of breath mid-sentence or speaking in short bursts.',
      'One side of the lips/face feeling droopy, or saliva feeling harder to control.',
      'Words, spelling, reading, and understanding remain completely intact unless another condition is present.',
    ],
    whatHelpsRecovery: [
      'Sitting upright for better breath support and wearing dentures (if normally worn) when speaking.',
      'Using "CLEAR & SLOW" pacing: take a breath first, pause between key words, and exaggerate consonant sounds.',
      'Reducing ward background noise (TV, hallway chatter) and facing your listener directly.',
      'Using an alphabet board (pointing to the first letter of each word as you speak) — this immediately boosts listener understanding!',
    ],
  },
};

export const PARTNER_COMMUNICATION_STRATEGIES: string[] = [
  'Reduce background noise first — mute the bedside TV/radio and speak one person at a time.',
  'Face the person at eye level with good lighting, and check glasses and hearing aids are on.',
  'Speak at a natural adult tone, slow your pace slightly, and keep one clear idea per sentence.',
  'Write down KEY WORDS in large bold print as you talk (Supported Conversation / SCA™) so topics stay anchored on paper.',
  'Give extra time (wait 10+ seconds) — resist finishing their sentences unless they ask for help.',
  'Use clear Yes / No questions or written choices ("Pain or Toilet?") when open questions are too hard.',
  'Encourage ALL ways of communicating: pointing, gestures, drawing, first-letter alphabet pointing, or the bedside picture board.',
  'Always double-check you understood ("So you would like your family called after lunch — is that right?") and be honest if you missed it.',
  'For slurred speech (Dysarthria): prompt "Take a breath, slow down, one word at a time" or point to the first letter of the word.',
  'Plan important medical discussions earlier in the day when fatigue is lowest, and include whānau as wished.',
];

export interface BedsideNeedItem {
  id: string;
  label: string;
  teReo: string;
  spokenPhrase: string;
  categoryColor: string;
  iconName:
    | 'pain'
    | 'toilet'
    | 'thirsty'
    | 'temperature'
    | 'position'
    | 'suction'
    | 'glasses'
    | 'nurse'
    | 'whanau'
    | 'rest'
    | 'doctor'
    | 'thanks';
}

export const BEDSIDE_NEEDS_TILES: BedsideNeedItem[] = [
  { id: 'pain', label: 'I am in Pain', teReo: 'Kei te mamae au', spokenPhrase: 'I am in pain.', categoryColor: '#DC2626', iconName: 'pain' },
  { id: 'toilet', label: 'Need the Toilet', teReo: 'Wharepaku', spokenPhrase: 'I need the toilet.', categoryColor: '#00738A', iconName: 'toilet' },
  { id: 'thirsty', label: 'Dry Mouth / Drink', teReo: 'Hiainu / Waha maroke', spokenPhrase: 'My mouth is dry.', categoryColor: '#2563EB', iconName: 'thirsty' },
  { id: 'suction', label: 'Clear Throat / Suction', teReo: 'Whakawātea korokoro', spokenPhrase: 'I need help clearing my throat.', categoryColor: '#7C3AED', iconName: 'suction' },
  { id: 'position', label: 'Change Position', teReo: 'Huri tūnga', spokenPhrase: 'Please help me change my position.', categoryColor: '#D97706', iconName: 'position' },
  { id: 'temperature', label: 'Too Cold / Too Hot', teReo: 'Makariri / Wera', spokenPhrase: 'I am uncomfortable with the temperature.', categoryColor: '#0284C7', iconName: 'temperature' },
  { id: 'nurse', label: 'Call My Nurse', teReo: 'Karanga tapuhi', spokenPhrase: 'Please call my nurse.', categoryColor: '#001C5A', iconName: 'nurse' },
  { id: 'glasses', label: 'Glasses / Hearing Aid', teReo: 'Mōhiti / Pūrere rongo', spokenPhrase: 'I need my glasses or hearing aid.', categoryColor: '#4F46E5', iconName: 'glasses' },
  { id: 'whanau', label: 'Call My Whānau', teReo: 'Whakapā ki te whānau', spokenPhrase: 'I would like to contact my whānau.', categoryColor: '#0D7A58', iconName: 'whanau' },
  { id: 'doctor', label: 'Question for Doctor', teReo: 'Pātai ki te tākuta', spokenPhrase: 'I have a question about my care.', categoryColor: '#0F766E', iconName: 'doctor' },
  { id: 'rest', label: 'Tired / Need Rest', teReo: 'Kei te ngenge au', spokenPhrase: 'I am tired and need to rest now.', categoryColor: '#475569', iconName: 'rest' },
  { id: 'thanks', label: 'Thank You', teReo: 'Ngā mihi / Kia ora', spokenPhrase: 'Thank you.', categoryColor: '#15803D', iconName: 'thanks' },
];

export const APHASIA_NZ_REGIONS: string[] = [
  'Northland / Te Tai Tokerau',
  'Auckland / Tāmaki Makaurau (Waitematā / Te Toka Tumai / Counties Manukau)',
  'Waikato',
  'Bay of Plenty / Tauranga / Rotorua / Lakes',
  'Tairāwhiti / Hawke’s Bay',
  'Taranaki / Whanganui / MidCentral (Manawatū)',
  'Greater Wellington / Hutt Valley / Wairarapa',
  'Nelson Marlborough / Te Tauihu',
  'Canterbury / Waitaha & West Coast',
  'Southern (Otago / Southland)',
];
