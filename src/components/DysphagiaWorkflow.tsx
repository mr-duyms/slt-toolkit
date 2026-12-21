import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Eye,
  FileText,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  INSTRUMENTAL_GUIDES,
  PRE_ROOM_SCREENING_CATEGORIES,
  ROLE_INTRO_SCRIPTS,
} from '../data/dysphagiaContent';
import {
  DRINK_IDDSI_LEVELS,
  FOOD_IDDSI_LEVELS,
  SAFE_SWALLOW_STRATEGIES,
} from '../data/iddsiData';
import type {
  ClinicianProfile,
  DrinkIddsiLevel,
  DysphagiaStepId,
  FoodIddsiLevel,
  PatientSessionContext,
  PrintableDocId,
} from '../types/clinical';
import { PrintableDocumentSheet } from './PrintableDocuments';

interface DysphagiaToolViewProps {
  step: DysphagiaStepId;
  onSelectStep: (step: DysphagiaStepId) => void;
  session: PatientSessionContext;
  updateSession: (patch: Partial<PatientSessionContext>) => void;
  clinician: ClinicianProfile;
  onPrintSingle: (docId: PrintableDocId) => void;
  onShowBedside: (docId: PrintableDocId | 'intro-swallow') => void;
}

export const DYSPHAGIA_LIST_ITEMS: {
  id: DysphagiaStepId;
  num: number;
  title: string;
  desc: string;
}[] = [
  {
    id: 'pre-screen',
    num: 1,
    title: 'Pre-Room Patient Screening',
    desc: 'Quick medical file & communication checklist before entering the room',
  },
  {
    id: 'intro-swallow',
    num: 2,
    title: 'Introducing Yourself & Role',
    desc: 'Simple bedside script and visual card explaining the SLT swallowing role',
  },
  {
    id: 'cbsa',
    num: 3,
    title: 'Bedside Swallowing Assessment',
    desc: 'Step-by-step oro-motor, cranial nerve & oral trial check with copyable note',
  },
  {
    id: 'edu-dysphagia',
    num: 4,
    title: 'Dysphagia Education Handout',
    desc: 'Plain-English swallowing safety sheet to show on screen or print',
  },
  {
    id: 'consent-instrumental',
    num: 5,
    title: 'FEES & VFSS Procedure Consent',
    desc: 'Visual explanation and consent checklist for camera or X-ray swallow studies',
  },
  {
    id: 'iddsi-plan',
    num: 6,
    title: 'IDDSI Food & Drink Plan',
    desc: 'Select drink & food levels and print a family/staff handout or bedside sign',
  },
];

export const DysphagiaToolView: React.FC<DysphagiaToolViewProps> = ({
  step,
  onSelectStep,
  session,
  updateSession,
  clinician,
  onPrintSingle,
  onShowBedside,
}) => {
  const [checkedPreItems, setCheckedPreItems] = useState<Record<string, boolean>>({});
  const [showNotePreview, setShowNotePreview] = useState(false);

  const [cbsaState, setCbsaState] = useState({
    alertness: 'Alert & upright ≥60–90°',
    oralHygiene: 'Clean / moist mucosa',
    dentition: 'Natural dentition / dentures in situ',
    cnV: 'WNL',
    cnVII: 'WNL (symmetric smile & lip seal)',
    cnIX_X: 'Clear voice & strong cough',
    cnXII: 'WNL (midline & full ROM)',
    trialsCompleted: ['IDDSI 0 Thin — Tsp', 'IDDSI 0 Thin — Cup sips'] as string[],
    observedSigns: [] as string[],
    impression: 'Functional Oropharyngeal Swallow',
    instrumentalPlan: 'None indicated currently',
  });

  const [activeProcedure, setActiveProcedure] = useState<'fees' | 'vfss'>('fees');
  const [consentTicks, setConsentTicks] = useState<Record<string, boolean>>({});
  const [iddsiTab, setIddsiTab] = useState<'select' | 'handout' | 'bed-sign'>('select');
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);

  const copyText = (text: string, msg: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsg(msg);
    setTimeout(() => setCopiedMsg(null), 2000);
  };

  const toggleArr = (arr: string[], val: string) =>
    arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];

  const redFlagsChecked = PRE_ROOM_SCREENING_CATEGORIES.flatMap((c) => c.items).filter(
    (i) => i.isRedFlag && checkedPreItems[i.id]
  );

  const cbsaClinicalNote = [
    `SLT CLINICAL BEDSIDE SWALLOWING ASSESSMENT`,
    session.patientFirstName ? `Patient: ${session.patientFirstName}${session.wardOrBed ? ` (${session.wardOrBed})` : ''}` : null,
    `Readiness & Oral Cavity: ${cbsaState.alertness} | ${cbsaState.oralHygiene} | ${cbsaState.dentition}`,
    `Cranial Nerves: CN V: ${cbsaState.cnV} | CN VII: ${cbsaState.cnVII} | CN IX/X: ${cbsaState.cnIX_X} | CN XII: ${cbsaState.cnXII}`,
    `Oral Trials: ${cbsaState.trialsCompleted.length ? cbsaState.trialsCompleted.join(', ') : 'Deferred'}`,
    `Clinical Signs: ${cbsaState.observedSigns.length ? cbsaState.observedSigns.join(', ') : 'Nil overt signs of aspiration at bedside'}`,
    `Impression: ${cbsaState.impression}`,
    `Plan: Drinks: IDDSI ${DRINK_IDDSI_LEVELS[session.recommendedDrink].numberLabel} (${DRINK_IDDSI_LEVELS[session.recommendedDrink].name}) | Food: IDDSI ${FOOD_IDDSI_LEVELS[session.recommendedFood].numberLabel} (${FOOD_IDDSI_LEVELS[session.recommendedFood].name}) | Instrumental: ${cbsaState.instrumentalPlan}`,
  ]
    .filter(Boolean)
    .join('\n');

  const idx = DYSPHAGIA_LIST_ITEMS.findIndex((x) => x.id === step);
  const prevItem = idx > 0 ? DYSPHAGIA_LIST_ITEMS[idx - 1] : null;
  const nextItem = idx < DYSPHAGIA_LIST_ITEMS.length - 1 ? DYSPHAGIA_LIST_ITEMS[idx + 1] : null;
  const currentMeta = DYSPHAGIA_LIST_ITEMS[idx];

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
        <div className="screen-eyebrow">Swallowing • Step {currentMeta.num} of 6</div>
        <h1 className="screen-title">{currentMeta.title}</h1>
        <p className="screen-desc">{currentMeta.desc}</p>
      </div>

      {/* 1. PRE-ROOM SCREENING */}
      {step === 'pre-screen' && (
        <div>
          {redFlagsChecked.length > 0 && (
            <div className="callout callout-danger" style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <AlertTriangle size={19} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Caution ({redFlagsChecked.length} red flag noted):</strong> Consider holding oral food/drink trials for now. Complete dry observation, recommend NBM + regular mouth care, and review when alert and stable.
              </div>
            </div>
          )}

          {PRE_ROOM_SCREENING_CATEGORIES.map((cat) => (
            <div key={cat.id} className="surface-box">
              <div className="section-label">{cat.title}</div>
              {cat.items.map((item) => {
                const checked = !!checkedPreItems[item.id];
                return (
                  <div
                    key={item.id}
                    role="checkbox"
                    aria-checked={checked}
                    tabIndex={0}
                    className={`check-item ${item.isRedFlag ? 'red-flag' : ''} ${checked ? 'checked' : ''}`}
                    onClick={() => setCheckedPreItems((p) => ({ ...p, [item.id]: !p[item.id] }))}
                    onKeyDown={(e) => {
                      if (e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault();
                        setCheckedPreItems((p) => ({ ...p, [item.id]: !p[item.id] }));
                      }
                    }}
                  >
                    <span className="check-box-ui">{checked && <Check size={14} strokeWidth={3} />}</span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{item.label}</div>
                      <div style={{ fontSize: '0.83rem', color: '#6B7280', marginTop: 2 }}>{item.detail}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}

          {Object.values(checkedPreItems).some(Boolean) && (
            <button type="button" className="btn" onClick={() => setCheckedPreItems({})}>
              <RotateCcw size={15} /> Clear Ticks
            </button>
          )}
        </div>
      )}

      {/* 2. INTRO & ROLE */}
      {step === 'intro-swallow' && (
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
            <button type="button" className="btn btn-teal" onClick={() => onShowBedside('intro-swallow')}>
              <Eye size={16} /> Show Visual Card Fullscreen
            </button>
          </div>

          <div className="surface-box">
            <div className="section-label">Bedside Script</div>
            <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.7 }}>
              “
              {(session.preferredGreeting === 'bilingual'
                ? ROLE_INTRO_SCRIPTS.swallow.bilingualScript
                : ROLE_INTRO_SCRIPTS.swallow.englishScript
              ).replace('[Your Name]', clinician.clinicianName.trim() || 'your Speech-Language Therapist')}
              ”
            </p>
          </div>

          <div className="clean-list-group">
            {ROLE_INTRO_SCRIPTS.swallow.patientVisualPoints.map((pt) => (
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

      {/* 3. BEDSIDE SWALLOWING ASSESSMENT */}
      {step === 'cbsa' && (
        <div>
          <div className="surface-box">
            <div className="section-label">1. Readiness &amp; Cranial Nerves</div>
            {[
              {
                label: 'Alertness & Posture',
                key: 'alertness' as const,
                options: ['Alert & upright ≥60–90°', 'Drowsy / needs prompts', 'Semi-recumbent', 'Unrousable — deferred'],
              },
              {
                label: 'Oral Hygiene',
                key: 'oralHygiene' as const,
                options: ['Clean / moist mucosa', 'Dry / coated tongue', 'Mouth care completed first'],
              },
              {
                label: 'CN VII (Lips & Face)',
                key: 'cnVII' as const,
                options: ['WNL (symmetric smile & lip seal)', 'Left facial weakness', 'Right facial weakness', 'Weak lip seal'],
              },
              {
                label: 'CN IX & X (Voice & Cough)',
                key: 'cnIX_X' as const,
                options: ['Clear voice & strong cough', 'Hoarse / breathy & weak cough', 'Wet / gurgly baseline voice'],
              },
              {
                label: 'CN XII (Tongue)',
                key: 'cnXII' as const,
                options: ['WNL (midline & full ROM)', 'Reduced speed/strength', 'Deviates Left', 'Deviates Right'],
              },
            ].map((grp) => (
              <div key={grp.key} style={{ marginBottom: 14 }}>
                <div className="field-label">{grp.label}</div>
                <div className="choice-chip-group">
                  {grp.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`choice-chip ${cbsaState[grp.key] === opt ? 'selected' : ''}`}
                      onClick={() => setCbsaState((s) => ({ ...s, [grp.key]: opt }))}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="surface-box">
            <div className="section-label">2. Oral Trials &amp; Signs Observed</div>
            <div style={{ marginBottom: 14 }}>
              <div className="field-label">Trials Given</div>
              <div className="choice-chip-group">
                {[
                  'Ice chips',
                  'IDDSI 0 Thin — Tsp',
                  'IDDSI 0 Thin — Cup sips',
                  'IDDSI 1 Slightly Thick',
                  'IDDSI 2 Mildly Thick',
                  'IDDSI 3 Moderately Thick',
                  'IDDSI 4 Pureed',
                  'IDDSI 5 Minced & Moist',
                  'IDDSI 6 Soft & Bite-Sized',
                  'IDDSI 7 Regular',
                ].map((tr) => (
                  <button
                    key={tr}
                    type="button"
                    className={`choice-chip ${cbsaState.trialsCompleted.includes(tr) ? 'selected' : ''}`}
                    onClick={() =>
                      setCbsaState((s) => ({ ...s, trialsCompleted: toggleArr(s.trialsCompleted, tr) }))
                    }
                  >
                    {tr}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <div className="field-label">Signs Noted (leave unselected if nil signs)</div>
              <div className="choice-chip-group">
                {[
                  'Immediate cough',
                  'Delayed cough / throat clear',
                  'Wet / gurgly voice',
                  'Multiple swallows',
                  'Oral residue / pocketing',
                  'Anterior spillage',
                  'Fatigue over trials',
                ].map((sg) => (
                  <button
                    key={sg}
                    type="button"
                    className={`choice-chip ${cbsaState.observedSigns.includes(sg) ? 'selected-warn' : ''}`}
                    onClick={() =>
                      setCbsaState((s) => ({ ...s, observedSigns: toggleArr(s.observedSigns, sg) }))
                    }
                  >
                    {sg}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="surface-box">
            <div className="section-label">3. Impression &amp; Recommended IDDSI Plan</div>
            <div style={{ marginBottom: 14 }}>
              <div className="choice-chip-group">
                {[
                  'Functional Oropharyngeal Swallow',
                  'Mild Oropharyngeal Dysphagia',
                  'Moderate Oropharyngeal Dysphagia',
                  'Severe Oropharyngeal Dysphagia',
                  'Silent Aspiration Suspected — Refer FEES/VFSS',
                ].map((imp) => (
                  <button
                    key={imp}
                    type="button"
                    className={`choice-chip ${cbsaState.impression === imp ? 'selected' : ''}`}
                    onClick={() => setCbsaState((s) => ({ ...s, impression: imp }))}
                  >
                    {imp}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-2">
              <div>
                <label className="field-label">Recommended Drinks</label>
                <select
                  className="select-input"
                  value={session.recommendedDrink}
                  onChange={(e) => updateSession({ recommendedDrink: e.target.value as DrinkIddsiLevel })}
                >
                  {Object.values(DRINK_IDDSI_LEVELS).map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.id === 'nbm' ? d.name : `IDDSI ${d.numberLabel} — ${d.name}`}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label">Recommended Food</label>
                <select
                  className="select-input"
                  value={session.recommendedFood}
                  onChange={(e) => updateSession({ recommendedFood: e.target.value as FoodIddsiLevel })}
                >
                  {Object.values(FOOD_IDDSI_LEVELS).map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.id === 'nbm' ? f.name : `IDDSI ${f.numberLabel} — ${f.name}`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => copyText(cbsaClinicalNote, 'Copied note!')}
              >
                <Copy size={16} /> {copiedMsg ?? 'Copy Clinical Note'}
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => setShowNotePreview((v) => !v)}
              >
                <FileText size={16} /> {showNotePreview ? 'Hide Note Preview' : 'Preview Note'}
              </button>
              <button
                type="button"
                className="btn btn-soft"
                onClick={() => onSelectStep('iddsi-plan')}
              >
                Open Matching IDDSI Handout →
              </button>
            </div>

            {showNotePreview && <div className="note-preview-collapse">{cbsaClinicalNote}</div>}
          </div>
        </div>
      )}

      {/* 4. DYSPHAGIA EDUCATION HANDOUT */}
      {step === 'edu-dysphagia' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginBottom: 14 }}>
            <button type="button" className="btn" onClick={() => onShowBedside('edu-dysphagia')}>
              <Eye size={16} /> Show Fullscreen
            </button>
            <button type="button" className="btn btn-primary" onClick={() => onPrintSingle('edu-dysphagia')}>
              <Printer size={16} /> Print Handout
            </button>
          </div>
          {OptionalPatientNameBar}
          <PrintableDocumentSheet docId="edu-dysphagia" session={session} clinician={clinician} />
        </div>
      )}

      {/* 5. FEES & VFSS PROCEDURE CONSENT */}
      {step === 'consent-instrumental' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
            <div className="segmented-bar" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`segment-btn ${activeProcedure === 'fees' ? 'active' : ''}`}
                onClick={() => setActiveProcedure('fees')}
              >
                FEES (Bedside Camera)
              </button>
              <button
                type="button"
                className={`segment-btn ${activeProcedure === 'vfss' ? 'active' : ''}`}
                onClick={() => setActiveProcedure('vfss')}
              >
                VFSS (Moving X-Ray)
              </button>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className="btn"
                onClick={() => onShowBedside(activeProcedure === 'fees' ? 'consent-fees' : 'consent-vfss')}
              >
                <Eye size={16} /> Show Fullscreen
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onPrintSingle(activeProcedure === 'fees' ? 'consent-fees' : 'consent-vfss')}
              >
                <Printer size={16} /> Print Info &amp; Consent
              </button>
            </div>
          </div>

          <div className="surface-box">
            <div className="section-label">
              SLT Informed Consent Checklist ({INSTRUMENTAL_GUIDES[activeProcedure].shortName})
            </div>
            {INSTRUMENTAL_GUIDES[activeProcedure].sltConsentChecks.map((chk) => {
              const key = `${activeProcedure}-${chk}`;
              const ticked = !!consentTicks[key];
              return (
                <div
                  key={key}
                  role="checkbox"
                  aria-checked={ticked}
                  tabIndex={0}
                  className={`check-item ${ticked ? 'checked' : ''}`}
                  onClick={() => setConsentTicks((p) => ({ ...p, [key]: !p[key] }))}
                  onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                      e.preventDefault();
                      setConsentTicks((p) => ({ ...p, [key]: !p[key] }));
                    }
                  }}
                >
                  <span className="check-box-ui">{ticked && <Check size={14} strokeWidth={3} />}</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 550 }}>{chk}</span>
                </div>
              );
            })}
          </div>

          {OptionalPatientNameBar}
          <PrintableDocumentSheet
            docId={activeProcedure === 'fees' ? 'consent-fees' : 'consent-vfss'}
            session={session}
            clinician={clinician}
          />
        </div>
      )}

      {/* 6. IDDSI FOOD & DRINK SAFETY PLAN */}
      {step === 'iddsi-plan' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
            <div className="segmented-bar" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`segment-btn ${iddsiTab === 'select' ? 'active' : ''}`}
                onClick={() => setIddsiTab('select')}
              >
                1. Choose Levels
              </button>
              <button
                type="button"
                className={`segment-btn ${iddsiTab === 'handout' ? 'active' : ''}`}
                onClick={() => setIddsiTab('handout')}
              >
                2. Family &amp; Staff Handout
              </button>
              <button
                type="button"
                className={`segment-btn ${iddsiTab === 'bed-sign' ? 'active' : ''}`}
                onClick={() => setIddsiTab('bed-sign')}
              >
                3. Above-Bed Sign
              </button>
            </div>

            {iddsiTab !== 'select' && (
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn"
                  onClick={() => onShowBedside(iddsiTab === 'handout' ? 'iddsi-handout' : 'iddsi-bed-sign')}
                >
                  <Eye size={16} /> Fullscreen
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onPrintSingle(iddsiTab === 'handout' ? 'iddsi-handout' : 'iddsi-bed-sign')}
                >
                  <Printer size={16} /> Print
                </button>
              </div>
            )}
          </div>

          {iddsiTab === 'select' && (
            <div>
              <div className="grid-2">
                <div className="surface-box">
                  <div className="section-label">Drinks / Fluids</div>
                  {Object.values(DRINK_IDDSI_LEVELS).map((dr) => (
                    <button
                      key={dr.id}
                      type="button"
                      className={`iddsi-select-row ${session.recommendedDrink === dr.id ? 'active' : ''}`}
                      onClick={() => updateSession({ recommendedDrink: dr.id as DrinkIddsiLevel })}
                    >
                      <span
                        className="iddsi-diamond"
                        style={{ background: dr.colorHex, color: dr.textColorHex, borderColor: dr.borderHex }}
                      >
                        {dr.numberLabel}
                      </span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{dr.name}</div>
                        <div style={{ fontSize: '0.8rem', color: '#6B7280' }}>{dr.shortSummary}</div>
                      </div>
                      {session.recommendedDrink === dr.id && <Check size={18} color="#0F766E" />}
                    </button>
                  ))}
                </div>

                <div className="surface-box">
                  <div className="section-label">Food / Diet</div>
                  {Object.values(FOOD_IDDSI_LEVELS).map((fd) => (
                    <button
                      key={fd.id}
                      type="button"
                      className={`iddsi-select-row ${session.recommendedFood === fd.id ? 'active' : ''}`}
                      onClick={() => updateSession({ recommendedFood: fd.id as FoodIddsiLevel })}
                    >
                      <span
                        className="iddsi-diamond"
                        style={{ background: fd.colorHex, color: fd.textColorHex, borderColor: fd.borderHex }}
                      >
                        {fd.numberLabel}
                      </span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{fd.name}</div>
                        <div style={{ fontSize: '0.8rem', color: '#6B7280' }}>{fd.shortSummary}</div>
                      </div>
                      {session.recommendedFood === fd.id && <Check size={18} color="#0F766E" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="surface-box">
                <div className="section-label">Safe Mealtime Instructions Included on Sheet</div>
                {SAFE_SWALLOW_STRATEGIES.map((st) => {
                  const checked = session.selectedSwallowStrategies.includes(st);
                  return (
                    <div
                      key={st}
                      role="checkbox"
                      aria-checked={checked}
                      tabIndex={0}
                      className={`check-item ${checked ? 'checked' : ''}`}
                      onClick={() =>
                        updateSession({
                          selectedSwallowStrategies: toggleArr(session.selectedSwallowStrategies, st),
                        })
                      }
                      onKeyDown={(e) => {
                        if (e.key === ' ' || e.key === 'Enter') {
                          e.preventDefault();
                          updateSession({
                            selectedSwallowStrategies: toggleArr(session.selectedSwallowStrategies, st),
                          });
                        }
                      }}
                    >
                      <span className="check-box-ui">{checked && <Check size={14} strokeWidth={3} />}</span>
                      <span style={{ fontSize: '0.9rem' }}>{st}</span>
                    </div>
                  );
                })}

                <div style={{ marginTop: 12 }}>
                  <label className="field-label">Extra Note (Optional)</label>
                  <input
                    type="text"
                    className="text-input"
                    placeholder="e.g. Crush tablets in smooth apple puree; 1:1 supervision"
                    value={session.swallowCustomNote}
                    onChange={(e) => updateSession({ swallowCustomNote: e.target.value })}
                  />
                </div>

                <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-primary" onClick={() => setIddsiTab('handout')}>
                    View &amp; Print Family/Staff Handout →
                  </button>
                  <button type="button" className="btn" onClick={() => setIddsiTab('bed-sign')}>
                    View &amp; Print Above-Bed Sign →
                  </button>
                </div>
              </div>
            </div>
          )}

          {iddsiTab !== 'select' && (
            <div>
              {OptionalPatientNameBar}
              <PrintableDocumentSheet
                docId={iddsiTab === 'handout' ? 'iddsi-handout' : 'iddsi-bed-sign'}
                session={session}
                clinician={clinician}
              />
            </div>
          )}
        </div>
      )}

      {/* Quiet Prev / Next Link Bar */}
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
    </div>
  );
};
