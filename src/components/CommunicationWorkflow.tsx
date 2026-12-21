import React, { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  Copy,
  Delete,
  Droplets,
  ExternalLink,
  Eye,
  FileText,
  Glasses,
  HeartHandshake,
  HelpCircle,
  Maximize2,
  Moon,
  Move,
  Printer,
  Thermometer,
  ThumbsUp,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import {
  APHASIA_NZ_REGIONS,
  BEDSIDE_NEEDS_TILES,
  NAMING_STIMULUS_ITEMS,
  PARTNER_COMMUNICATION_STRATEGIES,
  type BedsideNeedItem,
} from '../data/communicationContent';
import { ROLE_INTRO_SCRIPTS } from '../data/dysphagiaContent';
import type {
  ClinicianProfile,
  CommConditionId,
  CommunicationStepId,
  PatientSessionContext,
  PrintableDocId,
} from '../types/clinical';
import { speakBedsidePhrase } from '../utils/speechHelper';
import { StimulusObjectSvg } from './ClinicalGraphics';
import {
  PrintableDocumentSheet,
  type AphasiaNzFormState,
} from './PrintableDocuments';

export type AacBoardId = 'needs' | 'yesno' | 'pain' | 'alphabet';

export const COMMUNICATION_LIST_ITEMS: {
  id: Exclude<CommunicationStepId, 'low-tech-aac'>;
  num: number;
  title: string;
  desc: string;
}[] = [
  {
    id: 'intro-comm',
    num: 1,
    title: 'Introducing Yourself & Role',
    desc: 'Simple bedside script and reassuring visual card for communication checks',
  },
  {
    id: 'comm-screen',
    num: 2,
    title: 'Initial Communication Screen',
    desc: 'Quick bedside check with built-in naming picture cards and reading card',
  },
  {
    id: 'edu-comm',
    num: 3,
    title: 'Aphasia, Apraxia & Dysarthria Handouts',
    desc: 'Plain-English condition information sheets to show on screen or print',
  },
  {
    id: 'comm-strategies',
    num: 4,
    title: 'Communication Strategies Handout',
    desc: 'Tick helpful tips and print a guide for family and ward staff',
  },
  {
    id: 'aphasia-nz',
    num: 5,
    title: 'AphasiaNZ Community Referral',
    desc: 'Create, print, or copy a Community Aphasia Advisor referral',
  },
];

export const AAC_BOARD_ITEMS: {
  id: AacBoardId;
  title: string;
  desc: string;
  docId: PrintableDocId;
}[] = [
  {
    id: 'needs',
    title: 'Hospital Needs Board (12 Tiles)',
    desc: 'Pain, toilet, dry mouth, position, nurse, glasses, whānau & more',
    docId: 'aac-needs',
  },
  {
    id: 'yesno',
    title: 'Giant YES / NO / WAIT Board',
    desc: 'High-contrast touch & pointing tiles for bedside questions',
    docId: 'aac-yesno',
  },
  {
    id: 'pain',
    title: 'Pain Scale (0–10) & Body Location',
    desc: 'Point to pain severity, body area, and type of discomfort',
    docId: 'aac-pain',
  },
  {
    id: 'alphabet',
    title: 'Alphabet & First-Letter Board',
    desc: 'A–Z or QWERTY board for spelling words or cueing slurred speech',
    docId: 'aac-alphabet',
  },
];

const NeedTileIcon: React.FC<{ kind: BedsideNeedItem['iconName']; color: string }> = ({ kind, color }) => {
  const props = { size: 28, color, strokeWidth: 2.2 };
  switch (kind) {
    case 'pain':
      return <Activity {...props} />;
    case 'toilet':
    case 'thirsty':
      return <Droplets {...props} />;
    case 'suction':
      return <Wind {...props} />;
    case 'position':
      return <Move {...props} />;
    case 'temperature':
      return <Thermometer {...props} />;
    case 'nurse':
      return <Bell {...props} />;
    case 'glasses':
      return <Glasses {...props} />;
    case 'whanau':
      return <HeartHandshake {...props} />;
    case 'doctor':
      return <HelpCircle {...props} />;
    case 'rest':
      return <Moon {...props} />;
    case 'thanks':
      return <ThumbsUp {...props} />;
  }
};

interface CommToolProps {
  step: Exclude<CommunicationStepId, 'low-tech-aac'>;
  onSelectStep: (step: Exclude<CommunicationStepId, 'low-tech-aac'>) => void;
  onOpenAacHub: () => void;
  session: PatientSessionContext;
  updateSession: (patch: Partial<PatientSessionContext>) => void;
  clinician: ClinicianProfile;
  aphasiaNzForm: AphasiaNzFormState;
  setAphasiaNzForm: React.Dispatch<React.SetStateAction<AphasiaNzFormState>>;
  onPrintSingle: (docId: PrintableDocId) => void;
  onPrintPair: (docs: PrintableDocId[]) => void;
  onShowBedside: (docId: PrintableDocId | 'intro-comm') => void;
}

export const CommunicationToolView: React.FC<CommToolProps> = ({
  step,
  onSelectStep,
  onOpenAacHub,
  session,
  updateSession,
  clinician,
  aphasiaNzForm,
  setAphasiaNzForm,
  onPrintSingle,
  onPrintPair,
  onShowBedside,
}) => {
  const [screenState, setScreenState] = useState({
    yesNoReliability: 'Reliable Yes & No',
    auditoryComp: 'Follows 1- and 2-step commands',
    namingScores: {} as Record<string, 'spontaneous' | 'cued' | 'unable'>,
    fluencyOutput: 'Fluent sentences',
    readingCheck: 'Single-word & written command intact',
    motorSpeech: 'Clear articulation',
  });
  const [showNotePreview, setShowNotePreview] = useState(false);
  const [patientStimulusModal, setPatientStimulusModal] = useState<
    { mode: 'naming'; index: number } | { mode: 'reading-command' } | null
  >(null);
  const [activeEduTab, setActiveEduTab] = useState<CommConditionId>(
    session.suspectedCommConditions[0] ?? 'aphasia'
  );
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);

  const copyText = (txt: string, label: string) => {
    navigator.clipboard.writeText(txt);
    setCopiedMsg(label);
    setTimeout(() => setCopiedMsg(null), 2000);
  };

  const namingCount = Object.values(screenState.namingScores).filter((v) => v === 'spontaneous').length;
  const namingAttempted = Object.keys(screenState.namingScores).length;

  const commNote = [
    `SLT ACUTE COMMUNICATION SCREENING`,
    session.patientFirstName ? `Patient: ${session.patientFirstName}${session.wardOrBed ? ` (${session.wardOrBed})` : ''}` : null,
    `Yes/No Reliability: ${screenState.yesNoReliability}`,
    `Auditory Comprehension: ${screenState.auditoryComp}`,
    `Verbal Expression: ${screenState.fluencyOutput}`,
    `Picture Naming: ${namingAttempted ? `${namingCount}/${namingAttempted} spontaneous` : 'Not scored'}`,
    `Reading: ${screenState.readingCheck}`,
    `Motor Speech: ${screenState.motorSpeech}`,
    `Impression: ${
      session.suspectedCommConditions.length
        ? session.suspectedCommConditions.map((c) => `Suspected ${c}`).join(', ')
        : 'Functional bedside communication'
    }`,
  ]
    .filter(Boolean)
    .join('\n');

  const eduDocMap: Record<CommConditionId, PrintableDocId> = {
    aphasia: 'edu-aphasia',
    apraxia: 'edu-apraxia',
    dysarthria: 'edu-dysarthria',
  };

  const referralPlainText = [
    `APHASIANZ — COMMUNITY APHASIA ADVISOR REFERRAL`,
    `Name: ${aphasiaNzForm.clientFullName || session.patientFirstName}`,
    `DOB: ${aphasiaNzForm.clientDob} | Region: ${aphasiaNzForm.region}`,
    `Address: ${aphasiaNzForm.clientAddress} | Phone: ${aphasiaNzForm.clientPhone}`,
    `Aetiology: ${aphasiaNzForm.aetiology} | Onset: ${aphasiaNzForm.onsetDate}`,
    `Formal Aphasia Diagnosis Confirmed: ${aphasiaNzForm.formalDiagnosisConfirmed ? 'Yes' : 'Pending'}`,
    `Summary: ${aphasiaNzForm.communicationSummary}`,
    `Whānau Contact: ${aphasiaNzForm.whanauContactName} (${aphasiaNzForm.whanauRelationship}) ${aphasiaNzForm.whanauPhone}`,
    `Referring SLT: ${clinician.clinicianName} (${clinician.hospitalOrDistrict}) ${clinician.contactExtOrPhone}`,
  ].join('\n');

  const idx = COMMUNICATION_LIST_ITEMS.findIndex((x) => x.id === step);
  const prevItem = idx > 0 ? COMMUNICATION_LIST_ITEMS[idx - 1] : null;
  const nextItem = idx < COMMUNICATION_LIST_ITEMS.length - 1 ? COMMUNICATION_LIST_ITEMS[idx + 1] : null;
  const currentMeta = COMMUNICATION_LIST_ITEMS[idx];

  const OptionalPatientNameBar = (
    <div
      style={{
        display: 'flex',
        gap: 10,
        flexWrap: 'wrap',
        alignItems: 'center',
        marginBottom: 14,
        background: '#FFFFFF',
        border: '1px solid #E5E7EB',
        borderRadius: 12,
        padding: '10px 14px',
      }}
    >
      <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#6B7280' }}>
        Personalise sheet (optional):
      </span>
      <input
        type="text"
        className="text-input"
        style={{ width: 170, minHeight: 36, padding: '6px 10px', fontSize: '0.88rem' }}
        placeholder="Patient first name"
        value={session.patientFirstName}
        onChange={(e) => updateSession({ patientFirstName: e.target.value })}
      />
      <input
        type="text"
        className="text-input"
        style={{ width: 130, minHeight: 36, padding: '6px 10px', fontSize: '0.88rem' }}
        placeholder="Ward / Bed"
        value={session.wardOrBed}
        onChange={(e) => updateSession({ wardOrBed: e.target.value })}
      />
    </div>
  );

  return (
    <div>
      <div className="screen-header">
        <div className="screen-eyebrow">Communication • Step {currentMeta.num} of 5</div>
        <h1 className="screen-title">{currentMeta.title}</h1>
        <p className="screen-desc">{currentMeta.desc}</p>
      </div>

      {/* 1. INTRO */}
      {step === 'intro-comm' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
            <div className="segmented-bar" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`segment-btn ${session.preferredGreeting === 'bilingual' ? 'active' : ''}`}
                onClick={() => updateSession({ preferredGreeting: 'bilingual' })}
              >
                Kia ora (Bilingual)
              </button>
              <button
                type="button"
                className={`segment-btn ${session.preferredGreeting === 'english' ? 'active' : ''}`}
                onClick={() => updateSession({ preferredGreeting: 'english' })}
              >
                Standard English
              </button>
            </div>
            <button type="button" className="btn btn-teal" onClick={() => onShowBedside('intro-comm')}>
              <Eye size={16} /> Show Visual Card Fullscreen
            </button>
          </div>

          <div className="surface-box">
            <div className="section-label">Bedside Script</div>
            <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.7 }}>
              “
              {(session.preferredGreeting === 'bilingual'
                ? ROLE_INTRO_SCRIPTS.communication.bilingualScript
                : ROLE_INTRO_SCRIPTS.communication.englishScript
              ).replace('[Your Name]', clinician.clinicianName.trim() || 'your Speech-Language Therapist')}
              ”
            </p>
          </div>

          <div className="clean-list-group">
            {ROLE_INTRO_SCRIPTS.communication.patientVisualPoints.map((pt) => (
              <div key={pt.heading} className="clean-list-row" style={{ cursor: 'default' }}>
                <div>
                  <div className="row-title">{pt.heading}</div>
                  <div className="row-desc" style={{ whiteSpace: 'pre-line', color: '#374151', marginTop: 4 }}>
                    {pt.body}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. COMMUNICATION SCREEN */}
      {step === 'comm-screen' && (
        <div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            <button
              type="button"
              className="btn btn-teal"
              onClick={() => setPatientStimulusModal({ mode: 'naming', index: 0 })}
            >
              <Maximize2 size={16} /> Show 6 Picture Naming Cards
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => setPatientStimulusModal({ mode: 'reading-command' })}
            >
              <Eye size={16} /> Show Written Command (“CLOSE YOUR EYES”)
            </button>
          </div>

          <div className="surface-box">
            <div className="section-label">Bedside Observations</div>
            {[
              {
                label: 'Yes / No Reliability',
                key: 'yesNoReliability' as const,
                options: ['Reliable Yes & No', 'Inconsistent verbally', 'Reliable via pointing', 'Unreliable currently'],
              },
              {
                label: 'Understanding (Auditory Comprehension)',
                key: 'auditoryComp' as const,
                options: ['Follows 1- and 2-step commands', '1-step only', 'Needs written keywords / gesture', 'Severely impaired'],
              },
              {
                label: 'Spoken Expression',
                key: 'fluencyOutput' as const,
                options: ['Fluent sentences', 'Word-finding pauses', 'Fluent paraphasic', 'Non-fluent / effortful', 'Single words only', 'Non-verbal'],
              },
              {
                label: 'Reading Check',
                key: 'readingCheck' as const,
                options: ['Single-word & written command intact', 'Single words only', 'Impaired', 'Not tested'],
              },
              {
                label: 'Motor Speech',
                key: 'motorSpeech' as const,
                options: ['Clear articulation', 'Slurred / weak (Dysarthria)', 'Quiet / breathy voice', 'Groping / inconsistent errors (Apraxia)'],
              },
            ].map((grp) => (
              <div key={grp.key} style={{ marginBottom: 14 }}>
                <div className="field-label">{grp.label}</div>
                <div className="choice-chip-group">
                  {grp.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`choice-chip ${screenState[grp.key] === opt ? 'selected' : ''}`}
                      onClick={() => setScreenState((s) => ({ ...s, [grp.key]: opt }))}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="surface-box">
            <div className="section-label">Suspected Findings (Links to Matching Handout)</div>
            <div className="choice-chip-group">
              {(
                [
                  { id: 'aphasia', label: 'Aphasia' },
                  { id: 'apraxia', label: 'Apraxia of Speech' },
                  { id: 'dysarthria', label: 'Dysarthria' },
                ] as const
              ).map((c) => {
                const active = session.suspectedCommConditions.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`choice-chip ${active ? 'selected' : ''}`}
                    onClick={() => {
                      const next = active
                        ? session.suspectedCommConditions.filter((x) => x !== c.id)
                        : [...session.suspectedCommConditions, c.id];
                      updateSession({ suspectedCommConditions: next });
                      if (!active) setActiveEduTab(c.id);
                    }}
                  >
                    {active ? '✓ ' : ''}
                    {c.label}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
              <button type="button" className="btn btn-primary" onClick={() => copyText(commNote, 'Copied note!')}>
                <Copy size={16} /> {copiedMsg ?? 'Copy Clinical Note'}
              </button>
              <button type="button" className="btn" onClick={() => setShowNotePreview((v) => !v)}>
                <FileText size={16} /> {showNotePreview ? 'Hide Preview' : 'Preview Note'}
              </button>
              <button type="button" className="btn btn-soft" onClick={onOpenAacHub}>
                Open Low-Tech AAC Boards →
              </button>
            </div>

            {showNotePreview && <div className="note-preview-collapse">{commNote}</div>}
          </div>
        </div>
      )}

      {/* 3. EDUCATION HANDOUTS */}
      {step === 'edu-comm' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
            <div className="segmented-bar" style={{ marginBottom: 0 }}>
              {(
                [
                  { id: 'aphasia', label: 'Aphasia' },
                  { id: 'apraxia', label: 'Apraxia of Speech' },
                  { id: 'dysarthria', label: 'Dysarthria' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`segment-btn ${activeEduTab === t.id ? 'active' : ''}`}
                  onClick={() => setActiveEduTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="btn" onClick={() => onShowBedside(eduDocMap[activeEduTab])}>
                <Eye size={16} /> Fullscreen
              </button>
              <button
                type="button"
                className="btn btn-soft"
                onClick={() => onPrintPair([eduDocMap[activeEduTab], 'comm-strategies'])}
              >
                <Printer size={16} /> Print with Strategies
              </button>
              <button type="button" className="btn btn-primary" onClick={() => onPrintSingle(eduDocMap[activeEduTab])}>
                <Printer size={16} /> Print
              </button>
            </div>
          </div>

          {OptionalPatientNameBar}
          <PrintableDocumentSheet docId={eduDocMap[activeEduTab]} session={session} clinician={clinician} />
        </div>
      )}

      {/* 4. COMMUNICATION STRATEGIES HANDOUT */}
      {step === 'comm-strategies' && (
        <div>
          <div className="surface-box">
            <div className="section-label">Tick Strategies to Include on Handout</div>
            {PARTNER_COMMUNICATION_STRATEGIES.map((st) => {
              const checked = session.selectedCommStrategies.includes(st);
              return (
                <div
                  key={st}
                  role="checkbox"
                  aria-checked={checked}
                  tabIndex={0}
                  className={`check-item ${checked ? 'checked' : ''}`}
                  onClick={() =>
                    updateSession({
                      selectedCommStrategies: checked
                        ? session.selectedCommStrategies.filter((x) => x !== st)
                        : [...session.selectedCommStrategies, st],
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                      e.preventDefault();
                      updateSession({
                        selectedCommStrategies: checked
                          ? session.selectedCommStrategies.filter((x) => x !== st)
                          : [...session.selectedCommStrategies, st],
                      });
                    }
                  }}
                >
                  <span className="check-box-ui">{checked && <Check size={14} strokeWidth={3} />}</span>
                  <span style={{ fontSize: '0.9rem' }}>{st}</span>
                </div>
              );
            })}
            <div style={{ marginTop: 10 }}>
              <input
                type="text"
                className="text-input"
                placeholder="Optional extra note for family or ward staff..."
                value={session.commCustomNote}
                onChange={(e) => updateSession({ commCustomNote: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginBottom: 12 }}>
            <button type="button" className="btn" onClick={() => onShowBedside('comm-strategies')}>
              <Eye size={16} /> Show Fullscreen
            </button>
            <button type="button" className="btn btn-primary" onClick={() => onPrintSingle('comm-strategies')}>
              <Printer size={16} /> Print Strategies Handout
            </button>
          </div>

          {OptionalPatientNameBar}
          <PrintableDocumentSheet docId="comm-strategies" session={session} clinician={clinician} />
        </div>
      )}

      {/* 5. APHASIA NZ REFERRAL */}
      {step === 'aphasia-nz' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
            <button type="button" className="btn" onClick={() => copyText(referralPlainText, 'Copied!')}>
              <Copy size={16} /> {copiedMsg ?? 'Copy Referral Text'}
            </button>
            <a
              href="https://www.aphasia.org.nz"
              target="_blank"
              rel="noreferrer"
              className="btn"
              style={{ textDecoration: 'none' }}
            >
              <ExternalLink size={16} /> aphasia.org.nz
            </a>
            <button type="button" className="btn btn-primary" onClick={() => onPrintSingle('aphasia-nz-referral')}>
              <Printer size={16} /> Print Referral
            </button>
          </div>

          <div className="surface-box">
            <div className="grid-2" style={{ marginBottom: 12 }}>
              <div>
                <label className="field-label">Person’s Full Name</label>
                <input
                  type="text"
                  className="text-input"
                  value={aphasiaNzForm.clientFullName}
                  onChange={(e) => setAphasiaNzForm((f) => ({ ...f, clientFullName: e.target.value }))}
                />
              </div>
              <div>
                <label className="field-label">Date of Birth</label>
                <input
                  type="text"
                  className="text-input"
                  placeholder="DD/MM/YYYY"
                  value={aphasiaNzForm.clientDob}
                  onChange={(e) => setAphasiaNzForm((f) => ({ ...f, clientDob: e.target.value }))}
                />
              </div>
              <div>
                <label className="field-label">Region</label>
                <select
                  className="select-input"
                  value={aphasiaNzForm.region}
                  onChange={(e) => setAphasiaNzForm((f) => ({ ...f, region: e.target.value }))}
                >
                  {APHASIA_NZ_REGIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label">Phone &amp; Address</label>
                <input
                  type="text"
                  className="text-input"
                  placeholder="Phone & home address"
                  value={aphasiaNzForm.clientAddress}
                  onChange={(e) => setAphasiaNzForm((f) => ({ ...f, clientAddress: e.target.value }))}
                />
              </div>
              <div>
                <label className="field-label">Whānau / Support Contact</label>
                <input
                  type="text"
                  className="text-input"
                  placeholder="Name & relationship"
                  value={aphasiaNzForm.whanauContactName}
                  onChange={(e) => setAphasiaNzForm((f) => ({ ...f, whanauContactName: e.target.value }))}
                />
              </div>
              <div>
                <label className="field-label">Whānau Phone</label>
                <input
                  type="text"
                  className="text-input"
                  value={aphasiaNzForm.whanauPhone}
                  onChange={(e) => setAphasiaNzForm((f) => ({ ...f, whanauPhone: e.target.value }))}
                />
              </div>
            </div>

            <div style={{ marginBottom: 12 }}>
              <label className="field-label">Brief Communication Summary</label>
              <textarea
                className="text-area"
                placeholder="Diagnosis, communication profile, and helpful supports..."
                value={aphasiaNzForm.communicationSummary}
                onChange={(e) => setAphasiaNzForm((f) => ({ ...f, communicationSummary: e.target.value }))}
              />
            </div>

            <div
              role="checkbox"
              aria-checked={aphasiaNzForm.consentConfirmed}
              tabIndex={0}
              className={`check-item ${aphasiaNzForm.consentConfirmed ? 'checked' : ''}`}
              style={{ marginBottom: 0 }}
              onClick={() => setAphasiaNzForm((f) => ({ ...f, consentConfirmed: !f.consentConfirmed }))}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  setAphasiaNzForm((f) => ({ ...f, consentConfirmed: !f.consentConfirmed }));
                }
              }}
            >
              <span className="check-box-ui">{aphasiaNzForm.consentConfirmed && <Check size={14} strokeWidth={3} />}</span>
              <span style={{ fontSize: '0.9rem', fontWeight: 550 }}>
                Formal aphasia diagnosis &amp; client/whānau referral consent confirmed
              </span>
            </div>
          </div>

          <PrintableDocumentSheet
            docId="aphasia-nz-referral"
            session={session}
            clinician={clinician}
            aphasiaNzForm={aphasiaNzForm}
          />
        </div>
      )}

      {/* Quiet Prev / Next Footer */}
      <div className="quiet-step-nav">
        {prevItem ? (
          <button type="button" className="btn" onClick={() => onSelectStep(prevItem.id)}>
            <ArrowLeft size={16} /> {prevItem.title}
          </button>
        ) : (
          <div />
        )}
        {nextItem && (
          <button type="button" className="btn btn-primary" onClick={() => onSelectStep(nextItem.id)}>
            Next: {nextItem.title} <ArrowRight size={16} />
          </button>
        )}
      </div>

      {/* Fullscreen Naming / Reading Stimulus Modal */}
      {patientStimulusModal && (
        <div className="bedside-fullscreen-overlay">
          <div className="bedside-topbar">
            <strong>
              {patientStimulusModal.mode === 'naming'
                ? `Picture ${patientStimulusModal.index + 1} of ${NAMING_STIMULUS_ITEMS.length}`
                : 'Silent Reading Check'}
            </strong>
            <button type="button" className="btn btn-primary" onClick={() => setPatientStimulusModal(null)}>
              Done
            </button>
          </div>
          {patientStimulusModal.mode === 'naming' ? (
            <div className="bedside-canvas" style={{ textAlign: 'center', paddingTop: 40 }}>
              <div
                style={{
                  maxWidth: 380,
                  margin: '0 auto 24px',
                  padding: 44,
                  border: '2px solid #E5E7EB',
                  borderRadius: 24,
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <div style={{ transform: 'scale(2)', margin: '30px 0' }}>
                  <StimulusObjectSvg kind={NAMING_STIMULUS_ITEMS[patientStimulusModal.index].svgKind} />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
                {(['spontaneous', 'cued', 'unable'] as const).map((sc) => {
                  const cur = NAMING_STIMULUS_ITEMS[patientStimulusModal.index];
                  const active = screenState.namingScores[cur.id] === sc;
                  return (
                    <button
                      key={sc}
                      type="button"
                      className={`btn ${active ? 'btn-primary' : ''}`}
                      onClick={() =>
                        setScreenState((s) => ({ ...s, namingScores: { ...s.namingScores, [cur.id]: sc } }))
                      }
                    >
                      {sc === 'spontaneous' ? '✓ Named' : sc === 'cued' ? 'With Cue' : '✕ Unable'}
                    </button>
                  );
                })}
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
                <button
                  type="button"
                  className="btn"
                  disabled={patientStimulusModal.index === 0}
                  onClick={() =>
                    setPatientStimulusModal({ mode: 'naming', index: Math.max(0, patientStimulusModal.index - 1) })
                  }
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={patientStimulusModal.index === NAMING_STIMULUS_ITEMS.length - 1}
                  onClick={() =>
                    setPatientStimulusModal({
                      mode: 'naming',
                      index: Math.min(NAMING_STIMULUS_ITEMS.length - 1, patientStimulusModal.index + 1),
                    })
                  }
                >
                  Next →
                </button>
              </div>
            </div>
          ) : (
            <div className="bedside-canvas" style={{ textAlign: 'center', paddingTop: 72 }}>
              <div
                style={{
                  border: '2px solid #111827',
                  borderRadius: 24,
                  padding: '64px 24px',
                  fontSize: '2.8rem',
                  fontWeight: 850,
                }}
              >
                CLOSE YOUR EYES
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   DEDICATED SINGLE LOW-TECH AAC BOARD VIEW (CLEAN & FOCUSED)
   ============================================================================ */
export const LowTechAacBoardView: React.FC<{
  boardId: AacBoardId;
  onPrintSingle: (docId: PrintableDocId) => void;
}> = ({ boardId, onPrintSingle }) => {
  const [voiceOn, setVoiceOn] = useState(true);
  const [message, setMessage] = useState('');
  const [alphaLayout, setAlphaLayout] = useState<'az' | 'qwerty'>('az');
  const [painScore, setPainScore] = useState<number | null>(null);
  const [painZone, setPainZone] = useState('');

  const meta = AAC_BOARD_ITEMS.find((b) => b.id === boardId)!;

  const tapPhrase = (display: string, spoken?: string) => {
    setMessage(display);
    if (voiceOn) speakBedsidePhrase(spoken ?? display);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
        <div>
          <div className="screen-eyebrow">Bedside AAC</div>
          <h1 className="screen-title">{meta.title}</h1>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="btn" onClick={() => setVoiceOn((v) => !v)}>
            {voiceOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
            {voiceOn ? 'Voice On' : 'Muted'}
          </button>
          <button type="button" className="btn btn-primary" onClick={() => onPrintSingle(meta.docId)}>
            <Printer size={16} /> Print Board
          </button>
        </div>
      </div>

      {/* Simple clean message bar */}
      <div
        style={{
          background: '#FFFFFF',
          border: '1.5px solid #111827',
          borderRadius: 14,
          padding: '14px 18px',
          marginBottom: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ fontSize: '1.3rem', fontWeight: 750, color: message ? '#111827' : '#9CA3AF' }}>
          {message || 'Tap a tile below...'}
        </div>
        {message && (
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-soft" onClick={() => speakBedsidePhrase(message)}>
              <Volume2 size={16} /> Speak
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setMessage('');
                setPainScore(null);
                setPainZone('');
              }}
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {boardId === 'yesno' && (
        <div className="aac-grid-yesno">
          <button
            type="button"
            className="aac-giant-tile"
            style={{ background: '#ECFDF5', borderColor: '#10B981', color: '#065F46' }}
            onClick={() => tapPhrase('YES (Āe)', 'Yes')}
          >
            <span>✓ YES</span>
            <span style={{ fontSize: '1rem', fontWeight: 600 }}>Āe</span>
          </button>
          <button
            type="button"
            className="aac-giant-tile"
            style={{ background: '#FEF2F2', borderColor: '#EF4444', color: '#991B1B' }}
            onClick={() => tapPhrase('NO (Kāo)', 'No')}
          >
            <span>✕ NO</span>
            <span style={{ fontSize: '1rem', fontWeight: 600 }}>Kāo</span>
          </button>
          <button
            type="button"
            className="aac-giant-tile"
            style={{ background: '#FFFBEB', borderColor: '#F59E0B', color: '#92400E', minHeight: 130, fontSize: '1.45rem' }}
            onClick={() => tapPhrase('NOT SURE', 'I am not sure')}
          >
            <span>? NOT SURE</span>
          </button>
          <button
            type="button"
            className="aac-giant-tile"
            style={{ background: '#F0FDFA', borderColor: '#14B8A6', color: '#115E59', minHeight: 130, fontSize: '1.45rem' }}
            onClick={() => tapPhrase('WAIT / MORE TIME', 'Please give me more time')}
          >
            <span>✋ GIVE ME TIME</span>
          </button>
        </div>
      )}

      {boardId === 'needs' && (
        <div className="aac-needs-grid">
          {BEDSIDE_NEEDS_TILES.map((tile) => (
            <button
              key={tile.id}
              type="button"
              className="aac-need-tile"
              onClick={() => tapPhrase(tile.label, tile.spokenPhrase)}
            >
              <NeedTileIcon kind={tile.iconName} color={tile.categoryColor} />
              <span className="aac-need-label">{tile.label}</span>
              <span className="aac-need-tereo">{tile.teReo}</span>
            </button>
          ))}
        </div>
      )}

      {boardId === 'pain' && (
        <div className="surface-box">
          <div className="section-label">1. Pain Level (0–10)</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(11, minmax(0, 1fr))', gap: 6, marginBottom: 18 }}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  setPainScore(n);
                  tapPhrase(`Pain ${n}/10${painZone ? ` — ${painZone}` : ''}`);
                }}
                style={{
                  minHeight: 50,
                  borderRadius: 10,
                  border: painScore === n ? '2.5px solid #111827' : '1px solid #D1D5DB',
                  background: n <= 2 ? '#ECFDF5' : n <= 6 ? '#FFFBEB' : '#FEF2F2',
                  fontWeight: 800,
                  fontSize: '1.1rem',
                }}
              >
                {n}
              </button>
            ))}
          </div>

          <div className="section-label">2. Where It Hurts</div>
          <div className="grid-3">
            {[
              'Head',
              'Mouth / Throat',
              'Neck / Shoulder',
              'Chest',
              'Stomach',
              'Back / Hips',
              'Left Arm',
              'Right Arm',
              'Legs / Feet',
            ].map((z) => (
              <button
                key={z}
                type="button"
                className={`btn ${painZone === z ? 'btn-primary' : ''}`}
                style={{ minHeight: 48 }}
                onClick={() => {
                  setPainZone(z);
                  tapPhrase(`${painScore !== null ? `Pain ${painScore}/10 — ` : 'Pain: '}${z}`);
                }}
              >
                {z}
              </button>
            ))}
          </div>
        </div>
      )}

      {boardId === 'alphabet' && (
        <div>
          <div className="segmented-bar">
            <button
              type="button"
              className={`segment-btn ${alphaLayout === 'az' ? 'active' : ''}`}
              onClick={() => setAlphaLayout('az')}
            >
              A–Z Order
            </button>
            <button
              type="button"
              className={`segment-btn ${alphaLayout === 'qwerty' ? 'active' : ''}`}
              onClick={() => setAlphaLayout('qwerty')}
            >
              QWERTY
            </button>
          </div>
          <div className="alphabet-grid">
            {(alphaLayout === 'az' ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : 'QWERTYUIOPASDFGHJKLZXCVBNM')
              .split('')
              .map((ch) => (
                <button
                  key={ch}
                  type="button"
                  className="alpha-key"
                  onClick={() => setMessage((m) => m + ch)}
                >
                  {ch}
                </button>
              ))}
            <button
              type="button"
              className="alpha-key"
              style={{ gridColumn: 'span 2', fontSize: '0.95rem', background: '#F8FAFC' }}
              onClick={() => setMessage((m) => m + ' ')}
            >
              SPACE
            </button>
            <button
              type="button"
              className="alpha-key"
              style={{ fontSize: '0.95rem', background: '#F8FAFC', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}
              onClick={() => setMessage((m) => m.slice(0, -1))}
            >
              <Delete size={17} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
