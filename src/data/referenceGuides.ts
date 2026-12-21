export interface CranialNerveRow {
  nerve: string;
  keyRoles: string;
  tenSecondWardCheck: string;
  pathologySigns: string;
}

export const CRANIAL_NERVE_REFERENCE: CranialNerveRow[] = [
  {
    nerve: 'CN V — Trigeminal',
    keyRoles: 'Motor: Muscles of mastication (masseter, temporalis, pterygoids), anterior belly digastric/mylohyoid (hyolaryngeal elevation). Sensory: Face, anterior 2/3 tongue touch/temp, oral mucosa.',
    tenSecondWardCheck: 'Palpate masseter/temporalis while patient bites down; open jaw against gentle hand resistance; check light touch on cheeks/chin & awareness of food in sulci.',
    pathologySigns: 'Jaw deviates TOWARD weak side on opening; reduced rotary chewing; unnoticed oral pocketing in buccal sulcus due to sensory loss.',
  },
  {
    nerve: 'CN VII — Facial',
    keyRoles: 'Motor: Lip seal (orbicularis oris), cheek tension (buccinator), stapedius, stylohyoid/posterior digastric. Sensory: Taste anterior 2/3 tongue & submandibular/sublingual salivation.',
    tenSecondWardCheck: 'Observe nasolabial folds at rest; raise eyebrows, close eyes tightly, wide smile ("eee"), pucker lips ("ooo"), puff cheeks with air & tap cheeks for air escape through lips.',
    pathologySigns: 'UMN (cortical stroke): Forehead SPARED, contralateral lower facial droop. LMN (Bell’s / brainstem): Entire ipsilateral upper + lower face weak. Anterior drooling / poor bolus containment.',
  },
  {
    nerve: 'CN IX — Glossopharyngeal',
    keyRoles: 'Sensory: Posterior 1/3 tongue taste & general sensation, faucial arches, oropharynx (afferent limb of gag & swallow trigger). Motor: Stylopharyngeus; parotid salivation.',
    tenSecondWardCheck: 'Assess timely pharyngeal swallow trigger on saliva/trial; observe pharyngeal sensation reports (note: absent gag alone does NOT prove dysphagia, and intact gag does NOT rule out aspiration).',
    pathologySigns: 'Delayed pharyngeal swallow initiation, reduced sensory awareness of pooled bolus/residue in valleculae.',
  },
  {
    nerve: 'CN X — Vagus',
    keyRoles: 'Motor: Soft palate elevation (velum), pharyngeal constrictors, intrinsic laryngeal muscles (RLN: vocal fold closure/airway protection; SLN: cricothyroid pitch & supraglottic sensation!).',
    tenSecondWardCheck: 'Open mouth & say short "Ah, ah, ah" (watch soft palate rise & uvula), sustain "Ahhh" (wet/hoarse/breathy/diplophonic quality), test sharp voluntary cough & glottal coup.',
    pathologySigns: 'Uvula pulls AWAY from weak side; hypernasality / nasal regurgitation; breathy or wet/gurgly voice; weak/bovine cough; silent aspiration if internal SLN laryngeal sensation impaired!',
  },
  {
    nerve: 'CN XII — Hypoglossal',
    keyRoles: 'Motor: All intrinsic & extrinsic tongue muscles (except palatoglossus — CN X). Drives bolus formation, manipulation, anteroposterior propulsion, and tongue-base retraction.',
    tenSecondWardCheck: 'Inspect tongue at rest INSIDE mouth first (atrophy, fasciculations), then protrude straight out, sweep corner-to-corner, elevate tip, and press tongue firmly into each cheek against finger.',
    pathologySigns: 'Tongue deviates TOWARD weak side on protrusion; fasciculations/atrophy = LMN; spastic slow imprecise range = bilateral UMN; piecemeal deglutition & oral residue.',
  },
];

export const RISK_FEEDING_EDAR_GUIDE = {
  title: 'NZSTA Risk Feeding / Eating & Drinking with Acknowledged Risks (EDAR)',
  summary:
    'Used when an adult continues oral intake despite clinically identified aspiration/choking risk — either through an informed autonomous choice (Right 7) or an MDT best-interests comfort/quality-of-life decision when tube feeding is inappropriate or declined.',
  steps: [
    '1. Comprehensive SLT Assessment First: Establish the exact swallow physiology, severity of risk, and whether instrumental assessment (FEES/VFSS) or rehabilitation could reduce risk.',
    '2. Assess & Support Decision-Making Capacity: Use Supported Conversation (SCA™), aphasia-friendly visuals, and interpreters so communication impairment is never mistaken for incapacity.',
    '3. Collaborative MDT & Whānau Hui: Align Medical Consultant/Team, SLT, Dietitian, Nursing, Patient, and Whānau / EPOA / Welfare Guardian around goals of care, cultural values, and acceptable risk.',
    '4. Least-Risk Pleasure / Comfort Modifications: Specify the most comfortable IDDSI textures, pacing, upright posture, distressing symptoms to avoid (e.g., severe choking textures), and strict oral hygiene (3–4× daily mouth care to cut bacterial load).',
    '5. Clear Ward & Discharge Documentation: Document capacity, risks explained (aspiration pneumonia, choking, admission/mortality), agreed oral plan, escalation triggers (e.g., antibiotics vs. comfort-only ceilings of care), and review date.',
  ],
};

export const APHASIA_DIFFERENTIAL_MATRIX = [
  { type: 'Broca’s (Non-Fluent)', fluency: 'Non-fluent, effortful, telegraphic', comprehension: 'Relatively preserved (harder on complex syntax)', repetition: 'Impaired', clinicalTip: 'Watch for co-existing Apraxia of Speech & right hemiparesis.' },
  { type: 'Wernicke’s (Fluent)', fluency: 'Fluent rate/prosody, paraphasic / jargon', comprehension: 'Impaired (auditory & written)', repetition: 'Impaired', clinicalTip: 'Insight into errors is often reduced initially; write key words + use gestures.' },
  { type: 'Global', fluency: 'Severely reduced / stereotypic utterances', comprehension: 'Severely impaired', repetition: 'Severely impaired', clinicalTip: 'Prioritize non-verbal environmental cues, reliable facial/yes-no checks, and whānau reassurance.' },
  { type: 'Conduction', fluency: 'Fluent with phonemic paraphasias & self-corrections ("conduite d’approche")', comprehension: 'Good / relatively intact', repetition: 'Disproportionately impaired', clinicalTip: 'Patient hears own errors clearly — keep stress low.' },
  { type: 'Anomic', fluency: 'Fluent, grammatical, circumlocutions / word-finding pauses', comprehension: 'Intact / mildly affected on complex tasks', repetition: 'Intact', clinicalTip: 'High functional independence potential — still tiring and frustrating in work/ward talks!' },
  { type: 'Transcortical Motor', fluency: 'Non-fluent, reduced initiation/spontaneous output', comprehension: 'Relatively preserved', repetition: 'Strong / preserved!', clinicalTip: 'Distinguished from Broca’s by surprisingly intact sentence repetition.' },
];

export const MOTOR_SPEECH_VS_APRAXIA = [
  {
    feature: 'Core Mechanism',
    dysarthria: 'Neuromuscular execution deficit (weakness, spasticity, ataxia, rigidity, or hypokinesia).',
    apraxia: 'Motor speech planning & programming deficit (muscles work for automatic/vegetative actions).',
  },
  {
    feature: 'Error Consistency',
    dysarthria: 'Consistent, predictable distortions across trials (slurring, hypernasality, monopitch, breathiness).',
    apraxia: 'Inconsistent sound substitutions/distortions on repeated attempts of the same multisyllabic word.',
  },
  {
    feature: 'Automatic vs. Volitional Speech',
    dysarthria: 'Little difference between automatic counting/greetings and volitional sentences.',
    apraxia: '"Islands of clear automatic speech" (greetings/counting clear, volitional repetition groping & effortful).',
  },
  {
    feature: 'Swallowing Overlap',
    dysarthria: 'High overlap with oropharyngeal dysphagia (shared CN V, VII, IX, X, XII neuromuscular pathways).',
    apraxia: 'Pure AOS can occur without pharyngeal dysphagia (though check for oral apraxia / co-occurring stroke dysphagia).',
  },
];

export const TRACH_AND_ORAL_CARE_JOGGER = {
  postExtubation: [
    'Post-extubation dysphagia affects ~40–60% of prolonged intubations (>48h) due to laryngeal oedema, mucosal desensitization, arytenoid trauma, or vocal fold paresis.',
    'Check time since extubation, stridor, voice quality (aphonia/wetness/breathiness), respiratory rate, and alertness before oral trials; maintain strict low-threshold referral for FEES.',
  ],
  tracheostomyValveChecks: [
    'NEVER place a one-way Speaking Valve (e.g., Passy-Muir Valve) on an INFLATED cuff or foam-filled cuff tracheostomy!',
    'Pre-valve MDT safety checks: Cuff MUST be completely deflated; verify patent upper airway around tube (exhaled airflow felt/heard through mouth/nose on finger-occlusion test if ordered per local trach policy); suction secretions first; monitor SpO2, work of breathing, and tracheal pressure.',
    'Benefits of Speaking Valve when tolerated: Restores subglottic air pressure, pharyngeal/laryngeal airflow sensation, cough effectiveness, smell, and phonation.',
  ],
  acuteOralCareProtocol: [
    'Aspiration pneumonia requires TWO ingredients: aspirated material + colonised oral/oropharyngeal bacteria (biofilm/plaque).',
    'Patients who are NBM are at HIGHEST risk of bacterial overgrowth due to xerostomia (dry mouth) and reduced salivary clearance!',
    'Advocate for ward toothbrush + toothpaste (not foam swabs alone, which miss dental plaque) at least twice to 3–4× daily, using suction toothbrush for high-risk/NBM patients.',
  ],
};
