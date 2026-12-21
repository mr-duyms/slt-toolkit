export interface ScreeningCheckItem {
  id: string;
  label: string;
  detail: string;
  isRedFlag?: boolean;
}

export interface ScreeningCategory {
  id: string;
  title: string;
  guidelineSource: string;
  items: ScreeningCheckItem[];
}

export const PRE_ROOM_SCREENING_CATEGORIES: ScreeningCategory[] = [
  {
    id: 'medical-readiness',
    title: '1. Medical File & Physiological Readiness',
    guidelineSource: 'NZSTA Acute Dysphagia & Stroke Pathway Pre-Checks',
    items: [
      {
        id: 'diagnosis-reviewed',
        label: 'Admitting diagnosis, imaging (CT/MRI/CXR), and onset timeline reviewed',
        detail: 'Note lesion site/laterality (stroke/TBI), new chest infiltrates, post-op head & neck/cardiothoracic history, or progressive neuro baseline.',
      },
      {
        id: 'alertness-gcs',
        label: 'Alertness & GCS checked (must sustain alertness for safe oral trials)',
        detail: 'Check nursing notes for fluctuating delirium, sedation, fatigue windows, or recent seizures.',
      },
      {
        id: 'resp-stability',
        label: 'Respiratory status & airway reviewed (SpO2, RR, O2 flow, extubation/trach status)',
        detail: 'Note nasal prongs vs. High-Flow Nasal Prongs (HFNP >30–40 L/min increases aspiration risk), time post-extubation, or tracheostomy cuff/valve status.',
      },
      {
        id: 'positioning-ok',
        label: 'Positioning restrictions checked (can sit ≥60–90° upright?)',
        detail: 'Check spinal precautions, hip precautions, intracranial pressure rules, or femoral lines limiting upright posture.',
      },
    ],
  },
  {
    id: 'red-flags',
    title: '2. Hold / Caution Red Flags (Tick Any Present)',
    guidelineSource: 'Acute Clinical Safety Stop Prompts',
    items: [
      {
        id: 'rf-drowsy',
        label: 'Drowsy, rousable only to pain/voice, or GCS < 13 / severe acute delirium',
        detail: 'Defer oral trials; recommend NBM, strict oral care, and re-screen when alert.',
        isRedFlag: true,
      },
      {
        id: 'rf-resp',
        label: 'Acute respiratory distress (RR > 28–30/min, stridor, or rapidly escalating O2 demand)',
        detail: 'Swallowing-breathing coordination (apnoea window) is compromised at high respiratory rates.',
        isRedFlag: true,
      },
      {
        id: 'rf-secretions',
        label: 'Unable to manage own oral secretions / frequent suctioning or wet stridor at rest',
        detail: 'High overt/silent aspiration risk — complete dry oro-motor/CN assessment first; consider ENT/FEES.',
        isRedFlag: true,
      },
    ],
  },
  {
    id: 'nutrition-oral',
    title: '3. Current Nutrition, Medications & Oral Hygiene',
    guidelineSource: 'NZSTA Dysphagia & Aspiration Pneumonia Prevention',
    items: [
      {
        id: 'current-diet',
        label: 'Current diet/fluid order & pre-admission baseline confirmed',
        detail: 'NBM, NGT/PEG/TPN, IV hydration, or prior IDDSI diet in community/aged residential care.',
      },
      {
        id: 'meds-dentition',
        label: 'Critical time-sensitive oral medications & dentition/mouth care noted',
        detail: 'Check Parkinson’s/anti-epileptic/cardiac meds needing alternative route if NBM; confirm dentures & current ward mouth-care frequency.',
      },
    ],
  },
  {
    id: 'aphasia-cultural',
    title: '4. Communication, Capacity & Te Tiriti / Whānau Pre-Screen',
    guidelineSource: 'Australasian Aphasia Best Practice Statements & NZSTA Cultural Safety',
    items: [
      {
        id: 'comm-sensory',
        label: 'Sensory & language profile checked (Primary language, hearing aids, glasses)',
        detail: 'Book certified interpreter before assessment if English is not primary language; ensure glasses & working hearing aids are at bedside.',
      },
      {
        id: 'aphasia-risk',
        label: 'Screened notes for suspected Aphasia, Dysarthria, Apraxia, or Cognitive barrier',
        detail: 'Prepare aphasia-friendly visuals, pen/paper, and low-tech Yes/No or Needs board before entering room.',
      },
      {
        id: 'capacity-note',
        label: 'Decision-making capacity vs. language barrier distinguished',
        detail: 'Best practice: Never assume aphasia = lack of mental capacity. Prepare Supported Conversation (SCA™) strategies to support informed consent (Right 7).',
      },
      {
        id: 'whanau-cultural',
        label: 'Cultural identity, whānau contact / EPOA, and cultural liaison needs checked',
        detail: 'Identify key whānau decision-partners and consider Kaitakawaenga / Māori Health or Pacific Liaison involvement early.',
      },
    ],
  },
];

export const ROLE_INTRO_SCRIPTS = {
  swallow: {
    clinicianTips: [
      'Check environment first: face the patient at eye level, ensure good lighting, reduce TV/monitor glare, and check glasses/hearing aids are on.',
      'Introduce your name and plain-English role ("Speech-Language Therapist" — clarify straight away why a "speech" therapist looks at swallowing, as patients often wonder!).',
      'Gain verbal or non-verbal consent before looking in their mouth or offering food/fluid trials (NZ Code of Rights — Right 7).',
    ],
    englishScript:
      'Hello, my name is [Your Name], and I am one of the hospital Speech-Language Therapists. Even though "speech" is in our title, we also look after the muscles of the mouth and throat used for swallowing. Your medical team asked me to visit today to check how comfortably and safely food, drinks, and tablets are going down, so we can keep your chest healthy. Is it okay if we have a quick chat, look at how your mouth muscles move, and try a few small sips together?',
    bilingualScript:
      'Kia ora, ko [Your Name] tōku ingoa — I am one of the hospital Speech-Language Therapists (Te Kaiwhakatikatika Reo). Alongside speech and communication, our role is to check the muscles of your mouth and throat for safe swallowing. Your team asked me to check how safely food, drinks, and medications are going down so we can protect your lungs and chest. Would it be alright if I check your mouth movements and try a few small sips with you today? You are welcome to have whānau here whenever you wish.',
    patientVisualPoints: [
      {
        heading: 'Who I Am',
        body: 'I am your Speech-Language Therapist (SLT). I help with swallowing AND communication in hospital.',
      },
      {
        heading: 'Why I Am Here Today',
        body: 'To check that food, drinks, and tablets go safely down into your stomach — and NOT toward your lungs.',
      },
      {
        heading: 'What We Will Do Together',
        body: '1. Check your mouth, tongue, and voice muscles.\n2. Try small, safe amounts of drink or food.\n3. Agree on the safest meal & drink plan with you and your whānau.',
      },
    ],
  },
  communication: {
    clinicianTips: [
      'Acknowledge competence immediately: speak naturally in an adult tone, slow your pace slightly, and keep key words visible in writing if comprehension is affected.',
      'Confirm Yes/No reliability early and reassure the patient there is no rush.',
      'Ask if they would like whānau present or informed after the screen.',
    ],
    englishScript:
      'Hello, my name is [Your Name], and I am the Speech-Language Therapist on the ward. My job is to check how easy it is for you to speak, find the words you want, understand conversations, and read or write after coming into hospital — and to give you practical tools so getting your message across is less frustrating. There is no rush at all today. Is it okay if we spend a few minutes trying some short speaking and listening tasks together?',
    bilingualScript:
      'Kia ora, ko [Your Name] tōku ingoa — I am the ward Speech-Language Therapist. I am here to support your kōrero and communication — checking how your speech muscles, word-finding, understanding, reading, and writing are going, and finding the easiest ways for you, your whānau, and your hospital team to communicate clearly. Take all the time you need. Is it alright if we go through a short communication check together now?',
    patientVisualPoints: [
      {
        heading: 'Who I Am',
        body: 'I am your Speech-Language Therapist (SLT). I support communication, speech, language, and understanding.',
      },
      {
        heading: 'Important to Know',
        body: 'Having trouble finding or saying words does NOT mean you have lost your intelligence. I know you know what you want to say.',
      },
      {
        heading: 'What We Will Do Together',
        body: '1. Try a few short listening, naming, and speaking checks.\n2. Find tools (pictures, writing, or pacing) that help straight away.\n3. Share tips with your nurses, doctors, and whānau.',
      },
    ],
  },
};

export interface InstrumentalProcedureGuide {
  id: 'fees' | 'vfss';
  shortName: string;
  fullName: string;
  plainSubtitle: string;
  whereDone: string;
  duration: string;
  radiation: string;
  whatHappensSteps: string[];
  benefits: string[];
  risksAndDiscomforts: string[];
  alternatives: string[];
  sltConsentChecks: string[];
}

export const INSTRUMENTAL_GUIDES: Record<'fees' | 'vfss', InstrumentalProcedureGuide> = {
  fees: {
    id: 'fees',
    shortName: 'FEES',
    fullName: 'Flexible Endoscopic Evaluation of Swallowing',
    plainSubtitle: 'A bedside camera check of your throat while you swallow real food and drink',
    whereDone: 'Right at your hospital bedside or clinic chair (no trip to X-ray needed)',
    duration: 'About 15 to 20 minutes (camera is usually in place for 5–10 minutes)',
    radiation: 'Zero X-rays / No radiation',
    whatHappensSteps: [
      'You sit comfortably upright in your hospital bed or chair. Whānau are welcome to stay with you.',
      'A Speech-Language Therapist gently passes a very thin, flexible camera tube along the floor of one nostril to look from above your throat.',
      'We test real everyday food and drinks coloured with safe food dye (blue or green) so we can see clearly where every swallow goes.',
      'We can test helpful postures (such as tucking your chin or turning your head) live on screen to find the safest way for you to eat and drink.',
    ],
    benefits: [
      'Directly shows your vocal cords, throat strength, saliva, and any food residue left behind.',
      'Detects "silent aspiration" (drink or food entering the airway without triggering a cough).',
      'Helps us safely upgrade your diet/drinks or avoid unnecessary food restrictions.',
      'Can be repeated safely without any radiation exposure.',
    ],
    risksAndDiscomforts: [
      'Temporary tickling, pressure, or mild discomfort in the nose while the thin scope passes (most people find it very manageable).',
      'Brief watering eyes, sneeze, or mild gag sensation.',
      'Small chance of a minor nosebleed (epistaxis).',
      'Rare lightheadedness / vasovagal episode or brief vocal cord spasm (laryngospasm).',
      'Small risk of a tiny amount of food/drink entering the airway during the test (just like eating at the bedside, monitored closely).',
    ],
    alternatives: [
      'VFSS (moving X-ray swallow study in Radiology) if mouth/oesophageal view is needed or nasal scope is not suitable.',
      'Continuing clinical bedside swallow checks (note: bedside checks alone cannot rule out silent aspiration).',
    ],
    sltConsentChecks: [
      'Checked nasal contraindications (recent skull-base/nasal trauma or surgery, severe bleeding risk/coagulopathy, severe agitation).',
      'Explained procedure, purpose, benefits, risks/discomforts, and alternatives in plain / aphasia-accessible language (Code of Rights — Right 7).',
      'Offered whānau / support person involvement and interpreter if required.',
      'Confirmed patient understands they can ask us to pause or stop at any moment.',
      'Verbal / written informed consent (or best-interests medical pathway if lacking capacity) documented in clinical notes.',
    ],
  },
  vfss: {
    id: 'vfss',
    shortName: 'VFSS',
    fullName: 'Videofluoroscopic Swallowing Study (Modified Barium Swallow)',
    plainSubtitle: 'A real-time moving X-ray video of how food and drink travel from your mouth to your throat',
    whereDone: 'In the hospital Radiology (X-ray) Department with an SLT, Radiologist, and Medical Imaging Technologist',
    duration: 'About 20 to 30 minutes total (actual X-ray screening time is only a few minutes)',
    radiation: 'Low-dose medical X-ray (pregnancy check required if applicable)',
    whatHappensSteps: [
      'You travel to the Radiology room and sit upright in a special chair next to the X-ray camera.',
      'The Speech-Language Therapist offers small teaspoons or sips of drinks and foods mixed with white barium powder so they show up clearly on the X-ray screen.',
      'Nothing tubes-wise goes into your nose or throat — you simply eat and drink small amounts while the camera records a moving X-ray video.',
      'We test different IDDSI drink/food thicknesses and posture tips right away to find the safest, most enjoyable diet for you.',
    ],
    benefits: [
      'Shows the entire swallow from lips and tongue all the way through the throat and upper food-pipe entrance.',
      'Accurately spots "silent aspiration" (material entering the airway without a cough) and shows WHY it happened.',
      'Guides exact IDDSI diet/fluid recommendations and targeted swallowing exercises.',
    ],
    risksAndDiscomforts: [
      'Very low dose of medical X-ray radiation (kept as low as reasonably achievable under NZSTA & Radiology protocols).',
      'Barium has a chalky taste and can occasionally cause mild constipation or pale stools for 1–2 days afterwards (rare allergic reaction).',
      'Small risk of aspirating a tiny amount of barium-mixed trial food/drink during testing (closely monitored and minimized).',
      'Requires transfer to Radiology and sitting upright safely (can be tiring if medically frail).',
    ],
    alternatives: [
      'FEES (bedside flexible camera check through the nose — zero radiation, stays on the ward).',
      'Continuing cautious bedside clinical management (less precise if silent aspiration is suspected).',
    ],
    sltConsentChecks: [
      'Confirmed patient can transfer and sit upright safely in VFSS chair, and is alert enough to participate.',
      'Checked pregnancy status (if childbearing potential) and barium allergy/bowel obstruction contraindications per Radiology policy.',
      'Explained moving X-ray procedure, barium contrast, low radiation risk, aspiration risk, benefits, and alternatives (Right 7).',
      'Offered whānau / support person involvement and interpreter if required (note radiation gown rules for support people in room).',
      'Informed consent documented in clinical notes and Radiology e-referral completed.',
    ],
  },
};
