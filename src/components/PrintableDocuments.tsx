import React from 'react';
import {
  DRINK_IDDSI_LEVELS,
  FOOD_IDDSI_LEVELS,
} from '../data/iddsiData';
import { INSTRUMENTAL_GUIDES } from '../data/dysphagiaContent';
import {
  BEDSIDE_NEEDS_TILES,
  COMM_EDUCATION_DATA,
} from '../data/communicationContent';
import type {
  ClinicianProfile,
  CommConditionId,
  PatientSessionContext,
  PrintableDocId,
} from '../types/clinical';
import {
  InstrumentalProcedureSvg,
  SwallowAnatomyComparisonSvg,
} from './ClinicalGraphics';

export interface AphasiaNzFormState {
  clientFullName: string;
  clientDob: string;
  clientNhi: string;
  clientPhone: string;
  clientEmail: string;
  clientAddress: string;
  region: string;
  ethnicityAndLanguage: string;
  formalDiagnosisConfirmed: boolean;
  aetiology: string;
  onsetDate: string;
  communicationSummary: string;
  whanauContactName: string;
  whanauRelationship: string;
  whanauPhone: string;
  consentConfirmed: boolean;
}

interface PrintableDocProps {
  docId: PrintableDocId;
  session: PatientSessionContext;
  clinician: ClinicianProfile;
  aphasiaNzForm?: AphasiaNzFormState;
}

const SheetHeader: React.FC<{
  category: string;
  title: string;
  subtitle?: string;
  session: PatientSessionContext;
}> = ({ category, title, subtitle, session }) => {
  const todayStr = new Date().toLocaleDateString('en-NZ', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="handout-sheet-header">
      <div>
        <div className="handout-org-tag">Speech-Language Therapy • {category}</div>
        <h2 className="handout-main-title">{title}</h2>
        {subtitle && (
          <div style={{ fontSize: '0.94rem', color: '#334155', marginTop: 4 }}>
            {subtitle}
          </div>
        )}
      </div>
      <div className="handout-patient-meta">
        <div>
          <strong>Prepared for:</strong>{' '}
          {session.patientFirstName.trim() || '________________________'}
        </div>
        {session.wardOrBed.trim() && (
          <div>
            <strong>Ward / Bed:</strong> {session.wardOrBed.trim()}
          </div>
        )}
        <div>
          <strong>Date:</strong> {todayStr}
        </div>
      </div>
    </div>
  );
};

const SheetFooter: React.FC<{ clinician: ClinicianProfile }> = ({ clinician }) => (
  <div className="handout-footer">
    <div>
      <strong>Speech-Language Therapist:</strong>{' '}
      {clinician.clinicianName.trim() || '________________________'}
      {clinician.roleTitle.trim() ? ` (${clinician.roleTitle.trim()})` : ''}
    </div>
    <div>
      <strong>Service / Hospital:</strong>{' '}
      {clinician.hospitalOrDistrict.trim() || 'Acute Speech-Language Therapy'}
      {clinician.contactExtOrPhone.trim()
        ? ` • Contact: ${clinician.contactExtOrPhone.trim()}`
        : ''}
    </div>
  </div>
);

export const PrintableDocumentSheet: React.FC<PrintableDocProps> = ({
  docId,
  session,
  clinician,
  aphasiaNzForm,
}) => {
  /* -----------------------------------------------------------------------
   * 1. DYSPHAGIA PATIENT & WHĀNAU EDUCATION
   * --------------------------------------------------------------------- */
  if (docId === 'edu-dysphagia') {
    return (
      <div className="handout-preview-sheet">
        <SheetHeader
          category="Swallowing & Airway Safety (NZSTA Aligned)"
          title="Understanding Swallowing Difficulties (Dysphagia)"
          subtitle="Information for Patients, Whānau, and Ward Staff"
          session={session}
        />

        <div className="callout callout-navy" style={{ marginBottom: 14 }}>
          <strong>What is Dysphagia?</strong> Dysphagia is the medical term for difficulty chewing or swallowing food, drinks, saliva, or tablets safely and comfortably. It is common after a stroke, brain injury, breathing tube, chest illness, or general weakness in hospital.
        </div>

        <SwallowAnatomyComparisonSvg />

        <div className="grid-2" style={{ marginTop: 12 }}>
          <div className="handout-section">
            <h3>Why Safe Swallowing Matters</h3>
            <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.6 }}>
              <li>
                <strong>Aspiration:</strong> Food, fluid, or saliva slipping down the windpipe toward the lungs instead of the food pipe.
              </li>
              <li>
                <strong>Silent Aspiration:</strong> Sometimes material enters the airway <em>without</em> causing a cough, so someone can look fine while still being at risk of a chest infection (aspiration pneumonia).
              </li>
              <li>
                <strong>Nutrition &amp; Hydration:</strong> Modifying drink thickness or food softness helps keep meals safe and less tiring while muscles recover.
              </li>
            </ul>
          </div>

          <div className="handout-section">
            <h3>Warning Signs to Watch For</h3>
            <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.6 }}>
              <li>Coughing, choking, or frequent throat-clearing during or after eating/drinking</li>
              <li>A wet, gurgly, or hoarse voice right after swallowing</li>
              <li>Food or tablets feeling stuck in the throat or left inside the cheeks</li>
              <li>Taking much longer to finish meals, breathlessness, or unexplained fevers/chestiness</li>
            </ul>
          </div>
        </div>

        <div className="callout callout-teal" style={{ marginTop: 8, marginBottom: 0 }}>
          <strong>Why Mouth Care (Oral Hygiene) Is Essential:</strong> Clean teeth, tongue, and dentures reduce harmful mouth bacteria that cause chest infections — even if someone is Nil By Mouth (NBM)! Brush teeth and tongue gently at least 2–3 times every day.
        </div>

        <SheetFooter clinician={clinician} />
      </div>
    );
  }

  /* -----------------------------------------------------------------------
   * 2. FEES OR VFSS INFORMED CONSENT & PATIENT EXPLANATION
   * --------------------------------------------------------------------- */
  if (docId === 'consent-fees' || docId === 'consent-vfss') {
    const kind = docId === 'consent-fees' ? 'fees' : 'vfss';
    const guide = INSTRUMENTAL_GUIDES[kind];
    return (
      <div className="handout-preview-sheet">
        <SheetHeader
          category="Swallowing Procedure Information & Informed Consent (Right 7)"
          title={`${guide.shortName}: ${guide.fullName}`}
          subtitle={guide.plainSubtitle}
          session={session}
        />

        <InstrumentalProcedureSvg kind={kind} />

        <div className="grid-3" style={{ margin: '12px 0' }}>
          <div className="callout callout-navy" style={{ marginBottom: 0 }}>
            <strong>Where:</strong> {guide.whereDone}
          </div>
          <div className="callout callout-teal" style={{ marginBottom: 0 }}>
            <strong>How Long:</strong> {guide.duration}
          </div>
          <div className="callout callout-ochre" style={{ marginBottom: 0 }}>
            <strong>Radiation:</strong> {guide.radiation}
          </div>
        </div>

        <div className="handout-section">
          <h3>What Happens Step-by-Step</h3>
          <ol style={{ margin: 0, paddingLeft: 20, lineHeight: 1.55 }}>
            {guide.whatHappensSteps.map((s) => (
              <li key={s} style={{ marginBottom: 4 }}>
                {s}
              </li>
            ))}
          </ol>
        </div>

        <div className="grid-2">
          <div className="handout-section">
            <h3>Benefits (Why We Recommend It)</h3>
            <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.5 }}>
              {guide.benefits.map((b) => (
                <li key={b} style={{ marginBottom: 4 }}>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="handout-section">
            <h3>Possible Risks &amp; Discomforts</h3>
            <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.5 }}>
              {guide.risksAndDiscomforts.map((r) => (
                <li key={r} style={{ marginBottom: 4 }}>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="callout callout-navy" style={{ marginTop: 4 }}>
          <strong>Your Rights &amp; Choices (NZ Code of Rights):</strong> You are welcome to have whānau or an interpreter present, ask any questions, or ask us to pause or stop at any time.{' '}
          <em>Alternatives:</em> {guide.alternatives.join(' ')}
        </div>

        <div
          style={{
            border: '1.5px dashed #64748B',
            borderRadius: 10,
            padding: '10px 14px',
            fontSize: '0.88rem',
          }}
        >
          <strong>Consent Confirmation (Optional Written Record):</strong> The procedure, benefits, risks, and alternatives have been explained to me and my questions answered.
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, gap: 16, flexWrap: 'wrap' }}>
            <span>Patient / Representative Signature: __________________________</span>
            <span>SLT Signature: __________________________</span>
          </div>
        </div>

        <SheetFooter clinician={clinician} />
      </div>
    );
  }

  /* -----------------------------------------------------------------------
   * 3. IDDSI WHĀNAU & STAFF HANDOUT
   * --------------------------------------------------------------------- */
  if (docId === 'iddsi-handout') {
    const drink = DRINK_IDDSI_LEVELS[session.recommendedDrink];
    const food = FOOD_IDDSI_LEVELS[session.recommendedFood];

    return (
      <div className="handout-preview-sheet">
        <SheetHeader
          category="IDDSI Safe Food & Drink Recommendations"
          title="Personalised Safe Swallowing & IDDSI Plan"
          subtitle="Please share with Patient, Whānau / Visitors, and Nursing / Catering Staff"
          session={session}
        />

        <div className="grid-2" style={{ marginBottom: 16 }}>
          {/* DRINK BOX */}
          <div
            style={{
              border: `2.5px solid ${drink.borderHex}`,
              background: drink.softBgHex,
              borderRadius: 12,
              padding: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <span
                className="iddsi-diamond"
                style={{
                  background: drink.colorHex,
                  color: drink.textColorHex,
                  borderColor: drink.borderHex,
                  width: 46,
                  height: 46,
                  fontSize: '1.15rem',
                }}
              >
                {drink.numberLabel}
              </span>
              <div>
                <div style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', color: '#334155' }}>
                  Recommended Drinks {drink.healthEdCode ? `• HealthEd ${drink.healthEdCode}` : ''}
                </div>
                <div style={{ fontSize: '1.18rem', fontWeight: 800, color: '#0F172A' }}>
                  {drink.id === 'nbm' ? drink.name : `IDDSI Level ${drink.numberLabel}: ${drink.name}`}
                </div>
              </div>
            </div>
            <p style={{ margin: '0 0 8px', fontSize: '0.9rem' }}>
              <strong>What this means:</strong> {drink.whatItLooksLike}
            </p>
            <div style={{ fontSize: '0.86rem', marginBottom: 6 }}>
              <strong>✓ Safe Examples:</strong> {drink.safeExamples.join('; ')}
            </div>
            <div style={{ fontSize: '0.86rem', color: '#991B1B' }}>
              <strong>✕ Please Avoid:</strong> {drink.avoidItems.join('; ')}
            </div>
          </div>

          {/* FOOD BOX */}
          <div
            style={{
              border: `2.5px solid ${food.borderHex}`,
              background: food.softBgHex,
              borderRadius: 12,
              padding: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <span
                className="iddsi-diamond"
                style={{
                  background: food.colorHex,
                  color: food.textColorHex,
                  borderColor: food.borderHex,
                  width: 46,
                  height: 46,
                  fontSize: '1.05rem',
                }}
              >
                {food.numberLabel}
              </span>
              <div>
                <div style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', color: '#334155' }}>
                  Recommended Food {food.healthEdCode ? `• HealthEd ${food.healthEdCode}` : ''}
                </div>
                <div style={{ fontSize: '1.18rem', fontWeight: 800, color: '#0F172A' }}>
                  {food.id === 'nbm' ? food.name : `IDDSI Level ${food.numberLabel}: ${food.name}`}
                </div>
              </div>
            </div>
            <p style={{ margin: '0 0 8px', fontSize: '0.9rem' }}>
              <strong>What this means:</strong> {food.whatItLooksLike}
            </p>
            <div style={{ fontSize: '0.86rem', marginBottom: 6 }}>
              <strong>✓ Safe Examples:</strong> {food.safeExamples.join('; ')}
            </div>
            <div style={{ fontSize: '0.86rem', color: '#991B1B' }}>
              <strong>✕ Please Avoid:</strong> {food.avoidItems.join('; ')}
            </div>
          </div>
        </div>

        <div className="handout-section">
          <h3>Essential Safe Mealtime Steps (Staff &amp; Whānau)</h3>
          <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.55 }}>
            {session.selectedSwallowStrategies.map((st) => (
              <li key={st} style={{ marginBottom: 4 }}>
                {st}
              </li>
            ))}
          </ul>
        </div>

        {session.swallowCustomNote.trim() && (
          <div className="callout callout-ochre">
            <strong>Specific SLT Instructions / Medication &amp; Supervision Notes:</strong>
            <div style={{ marginTop: 4 }}>{session.swallowCustomNote}</div>
          </div>
        )}

        <div style={{ fontSize: '0.8rem', color: '#475569', marginTop: 8 }}>
          <strong>Whānau &amp; Visitors:</strong> Please check with nursing staff or Speech-Language Therapy before bringing food or drinks from home. Official NZ HealthEd IDDSI leaflets (codes HE4000–HE4007) are also available free at <em>healthed.govt.nz</em>.
        </div>

        <SheetFooter clinician={clinician} />
      </div>
    );
  }

  /* -----------------------------------------------------------------------
   * 4. ABOVE-BED LARGE WARD MEALTIME SIGN
   * --------------------------------------------------------------------- */
  if (docId === 'iddsi-bed-sign') {
    const drink = DRINK_IDDSI_LEVELS[session.recommendedDrink];
    const food = FOOD_IDDSI_LEVELS[session.recommendedFood];

    return (
      <div className="handout-preview-sheet" style={{ border: '4px solid #1E293B' }}>
        <div
          style={{
            background: '#1E293B',
            color: '#FFFFFF',
            padding: '14px 20px',
            borderRadius: 8,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 18,
          }}
        >
          <div>
            <div style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6BBAEF', fontWeight: 800 }}>
              Bedside Swallowing &amp; Mealtime Safety Plan
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: 900 }}>
              {session.patientFirstName.trim() || 'Patient'} {session.wardOrBed.trim() ? `• ${session.wardOrBed.trim()}` : ''}
            </div>
          </div>
          <div style={{ textAlign: 'right', fontSize: '0.9rem' }}>
            Speech-Language Therapy
            <br />
            {new Date().toLocaleDateString('en-NZ')}
          </div>
        </div>

        <div className="grid-2" style={{ marginBottom: 18 }}>
          <div
            style={{
              border: `4px solid ${drink.borderHex}`,
              background: drink.softBgHex,
              borderRadius: 14,
              padding: 20,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '0.95rem', fontWeight: 800, textTransform: 'uppercase', color: '#334155', marginBottom: 8 }}>
              DRINKS / FLUIDS
            </div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: 74,
                height: 74,
                padding: '0 16px',
                borderRadius: 14,
                background: drink.colorHex,
                color: drink.textColorHex,
                border: `3px solid ${drink.borderHex}`,
                fontSize: '2rem',
                fontWeight: 900,
                marginBottom: 10,
              }}
            >
              {drink.numberLabel}
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0F172A' }}>{drink.name}</div>
          </div>

          <div
            style={{
              border: `4px solid ${food.borderHex}`,
              background: food.softBgHex,
              borderRadius: 14,
              padding: 20,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '0.95rem', fontWeight: 800, textTransform: 'uppercase', color: '#334155', marginBottom: 8 }}>
              FOOD / DIET
            </div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: 74,
                height: 74,
                padding: '0 16px',
                borderRadius: 14,
                background: food.colorHex,
                color: food.textColorHex,
                border: `3px solid ${food.borderHex}`,
                fontSize: '2rem',
                fontWeight: 900,
                marginBottom: 10,
              }}
            >
              {food.numberLabel}
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0F172A' }}>{food.name}</div>
          </div>
        </div>

        <div style={{ background: '#F8FAFC', border: '2px solid #CBD5E1', borderRadius: 12, padding: '14px 18px' }}>
          <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1E293B', marginBottom: 8 }}>
            KEY BEDSIDE RULES:
          </div>
          <ul style={{ margin: 0, paddingLeft: 22, fontSize: '1.08rem', fontWeight: 600, lineHeight: 1.55 }}>
            {session.selectedSwallowStrategies.slice(0, 6).map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {session.swallowCustomNote.trim() && (
            <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1.5px solid #CBD5E1', fontSize: '1.08rem', fontWeight: 700, color: '#9A3412' }}>
              Note: {session.swallowCustomNote}
            </div>
          )}
        </div>

        <SheetFooter clinician={clinician} />
      </div>
    );
  }

  /* -----------------------------------------------------------------------
   * 5. COMMUNICATION IMPAIRMENT EDUCATION (APHASIA / APRAXIA / DYSARTHRIA)
   * --------------------------------------------------------------------- */
  if (docId === 'edu-aphasia' || docId === 'edu-apraxia' || docId === 'edu-dysarthria') {
    const condMap: Record<'edu-aphasia' | 'edu-apraxia' | 'edu-dysarthria', CommConditionId> = {
      'edu-aphasia': 'aphasia',
      'edu-apraxia': 'apraxia',
      'edu-dysarthria': 'dysarthria',
    };
    const info = COMM_EDUCATION_DATA[condMap[docId]];

    return (
      <div className="handout-preview-sheet">
        <SheetHeader
          category="Communication Education & Whānau Support"
          title={info.title}
          subtitle={info.subtitle}
          session={session}
        />

        <div className="callout callout-teal" style={{ fontSize: '1rem', fontWeight: 600 }}>
          {info.keyReassurance}
        </div>

        <div className="handout-section">
          <h3>What Is It?</h3>
          <p style={{ margin: '0 0 8px' }}>{info.whatIsIt}</p>
          <p style={{ margin: 0, fontSize: '0.9rem', color: '#334155' }}>
            <strong>Common causes:</strong> {info.commonCauses}
          </p>
        </div>

        <div className="grid-2">
          <div className="handout-section">
            <h3>What You &amp; Whānau Might Notice</h3>
            <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.55 }}>
              {info.whatYouMightNotice.map((item) => (
                <li key={item} style={{ marginBottom: 5 }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="handout-section">
            <h3>What Helps Communication &amp; Recovery</h3>
            <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.55 }}>
              {info.whatHelpsRecovery.map((item) => (
                <li key={item} style={{ marginBottom: 5 }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {info.id === 'aphasia' && (
          <div className="callout callout-navy" style={{ marginTop: 8, marginBottom: 0 }}>
            <strong>Aotearoa Community Support — AphasiaNZ:</strong> Free Community Aphasia Advisors, whānau education, and Kōrero groups are available nationwide. Freephone <strong>0508 APHASIA (0508 274 274)</strong> or visit <em>aphasia.org.nz</em>.
          </div>
        )}

        <SheetFooter clinician={clinician} />
      </div>
    );
  }

  /* -----------------------------------------------------------------------
   * 6. COMMUNICATION STRATEGIES HANDOUT (PARTNER GUIDE)
   * --------------------------------------------------------------------- */
  if (docId === 'comm-strategies') {
    return (
      <div className="handout-preview-sheet">
        <SheetHeader
          category="Supported Communication Guide (Whānau & Hospital Team)"
          title={`Helpful Ways to Communicate${session.patientFirstName.trim() ? ` with ${session.patientFirstName.trim()}` : ''}`}
          subtitle="Practical strategies to make conversations calmer, clearer, and less frustrating"
          session={session}
        />

        <div className="callout callout-navy">
          <strong>Golden Rule:</strong> Always speak to the person as a capable adult. Communication takes teamwork — small changes in how we listen and ask questions make a huge difference.
        </div>

        <div className="handout-section">
          <h3>Recommended Communication Strategies</h3>
          <div style={{ display: 'grid', gap: 8 }}>
            {session.selectedCommStrategies.map((st, idx) => (
              <div
                key={st}
                style={{
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start',
                  padding: '9px 12px',
                  background: '#F8FAFC',
                  border: '1px solid #CBD5E1',
                  borderRadius: 8,
                }}
              >
                <span
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 999,
                    background: '#1E293B',
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: '0.8rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {idx + 1}
                </span>
                <span style={{ fontWeight: 500 }}>{st}</span>
              </div>
            ))}
          </div>
        </div>

        {session.commCustomNote.trim() && (
          <div className="callout callout-ochre">
            <strong>Personalised SLT Notes for {session.patientFirstName.trim() || 'This Patient'}:</strong>
            <div style={{ marginTop: 4 }}>{session.commCustomNote}</div>
          </div>
        )}

        <SheetFooter clinician={clinician} />
      </div>
    );
  }

  /* -----------------------------------------------------------------------
   * 7. PRINTABLE LOW-TECH AAC BOARDS
   * --------------------------------------------------------------------- */
  if (docId === 'aac-yesno') {
    return (
      <div className="handout-preview-sheet">
        <SheetHeader
          category="Low-Tech Bedside Communication Aid"
          title="Point to Answer: YES / NO"
          subtitle="Hold clearly in view • Confirm eye gaze or finger point"
          session={session}
        />
        <div className="aac-grid-yesno" style={{ marginTop: 12 }}>
          <div className="aac-giant-tile" style={{ background: '#ECFDF5', borderColor: '#0D7A58', color: '#065F46' }}>
            <span style={{ fontSize: '3.2rem' }}>✓</span>
            <span>YES</span>
            <span style={{ fontSize: '1rem', fontWeight: 600 }}>Āe</span>
          </div>
          <div className="aac-giant-tile" style={{ background: '#FEF2F2', borderColor: '#DC2626', color: '#991B1B' }}>
            <span style={{ fontSize: '3.2rem' }}>✕</span>
            <span>NO</span>
            <span style={{ fontSize: '1rem', fontWeight: 600 }}>Kāo</span>
          </div>
          <div className="aac-giant-tile" style={{ background: '#FFFBEB', borderColor: '#D97706', color: '#92400E', minHeight: 130, fontSize: '1.5rem' }}>
            <span>? NOT SURE / MAYBE</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Tēnā pea</span>
          </div>
          <div className="aac-giant-tile" style={{ background: '#EFF6FF', borderColor: '#00738A', color: '#1E293B', minHeight: 130, fontSize: '1.5rem' }}>
            <span>✋ WAIT / GIVE ME TIME</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Taihoa</span>
          </div>
        </div>
        <SheetFooter clinician={clinician} />
      </div>
    );
  }

  if (docId === 'aac-needs') {
    return (
      <div className="handout-preview-sheet">
        <SheetHeader
          category="Low-Tech Bedside Communication Board"
          title={`${session.patientFirstName.trim() ? `${session.patientFirstName.trim()}’s ` : ''}Hospital Communication Board`}
          subtitle="Point to what you need • Staff & Whānau: confirm out loud after each point"
          session={session}
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {BEDSIDE_NEEDS_TILES.map((tile) => (
            <div
              key={tile.id}
              style={{
                border: `2.5px solid ${tile.categoryColor}`,
                borderRadius: 12,
                padding: '14px 10px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontWeight: 800, fontSize: '1.08rem', color: '#0F172A' }}>{tile.label}</div>
              <div style={{ fontSize: '0.82rem', color: '#00738A', fontWeight: 700, marginTop: 3 }}>{tile.teReo}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginTop: 12 }}>
          <div style={{ background: '#ECFDF5', border: '2.5px solid #0D7A58', borderRadius: 10, padding: 10, textAlign: 'center', fontWeight: 900, fontSize: '1.2rem', color: '#065F46' }}>
            ✓ YES (Āe)
          </div>
          <div style={{ background: '#FEF2F2', border: '2.5px solid #DC2626', borderRadius: 10, padding: 10, textAlign: 'center', fontWeight: 900, fontSize: '1.2rem', color: '#991B1B' }}>
            ✕ NO (Kāo)
          </div>
          <div style={{ background: '#FFFBEB', border: '2.5px solid #D97706', borderRadius: 10, padding: 10, textAlign: 'center', fontWeight: 800, fontSize: '1.05rem', color: '#92400E' }}>
            ? NOT SURE
          </div>
          <div style={{ background: '#EFF6FF', border: '2.5px solid #1E293B', borderRadius: 10, padding: 10, textAlign: 'center', fontWeight: 800, fontSize: '1.05rem', color: '#1E293B' }}>
            ✋ MORE TIME
          </div>
        </div>
        <SheetFooter clinician={clinician} />
      </div>
    );
  }

  if (docId === 'aac-pain') {
    const zones = [
      'Head / Headache',
      'Mouth / Teeth / Throat',
      'Neck / Shoulder',
      'Chest / Breathing',
      'Stomach / Tummy',
      'Back / Hips',
      'Left Arm / Hand',
      'Right Arm / Hand',
      'Left Leg / Foot',
      'Right Leg / Foot',
    ];
    return (
      <div className="handout-preview-sheet">
        <SheetHeader
          category="Low-Tech Pain & Comfort Chart"
          title="Pain Scale (0–10) & Body Location Board"
          subtitle="1. Point to how strong the pain is   •   2. Point to where it hurts"
          session={session}
        />
        <div className="handout-section">
          <h3>1. How Strong Is the Pain Right Now? (0 = No Pain, 10 = Worst Pain)</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(11, 1fr)', gap: 6, marginTop: 8 }}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <div
                key={n}
                style={{
                  border: '2px solid #0F172A',
                  borderRadius: 8,
                  padding: '12px 4px',
                  textAlign: 'center',
                  fontWeight: 900,
                  fontSize: '1.25rem',
                  background: n <= 2 ? '#ECFDF5' : n <= 6 ? '#FFFBEB' : '#FEF2F2',
                }}
              >
                {n}
              </div>
            ))}
          </div>
        </div>
        <div className="handout-section">
          <h3>2. Point to Where It Hurts or Feels Uncomfortable</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
            {zones.map((z) => (
              <div key={z} style={{ border: '2px solid #1E293B', borderRadius: 10, padding: '12px 14px', fontWeight: 800, fontSize: '1.05rem' }}>
                {z}
              </div>
            ))}
          </div>
        </div>
        <div className="handout-section">
          <h3>3. What Kind of Feeling Is It?</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {['Sharp / Stabbing', 'Dull Ache', 'Burning / Sting', 'Tight / Pressure', 'Itchy', 'Pins & Needles', 'Nausea / Sick', 'Better Now'].map((d) => (
              <div key={d} style={{ border: '1.5px solid #475569', borderRadius: 8, padding: 10, textAlign: 'center', fontWeight: 700 }}>
                {d}
              </div>
            ))}
          </div>
        </div>
        <SheetFooter clinician={clinician} />
      </div>
    );
  }

  if (docId === 'aac-alphabet') {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    const numbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    return (
      <div className="handout-preview-sheet">
        <SheetHeader
          category="Low-Tech Spelling & First-Letter Supporter"
          title="Alphabet & First-Letter Topic Board"
          subtitle="Tip for slurred speech: Point to the FIRST letter of each word as you say it!"
          session={session}
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, marginBottom: 12 }}>
          {letters.map((ch) => (
            <div
              key={ch}
              style={{
                border: '2.5px solid #1E293B',
                borderRadius: 10,
                padding: '12px 0',
                textAlign: 'center',
                fontWeight: 900,
                fontSize: '1.5rem',
                color: '#1E293B',
              }}
            >
              {ch}
            </div>
          ))}
          <div style={{ border: '2.5px solid #0D7A58', background: '#ECFDF5', borderRadius: 10, padding: '12px 4px', textAlign: 'center', fontWeight: 800, fontSize: '0.95rem' }}>
            SPACE / NEW WORD
          </div>
          <div style={{ border: '2.5px solid #DC2626', background: '#FEF2F2', borderRadius: 10, padding: '12px 4px', textAlign: 'center', fontWeight: 800, fontSize: '0.95rem' }}>
            START OVER
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 6, marginBottom: 12 }}>
          {numbers.map((n) => (
            <div key={n} style={{ border: '2px solid #475569', borderRadius: 8, padding: '8px 0', textAlign: 'center', fontWeight: 800, fontSize: '1.15rem' }}>
              {n}
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {['Topic: My Body / Pain', 'Topic: My Whānau', 'Topic: Going Home', 'Topic: Medical Question'].map((t) => (
            <div key={t} style={{ background: '#EEF2FA', border: '1.5px solid #1E293B', borderRadius: 8, padding: 8, textAlign: 'center', fontWeight: 700, fontSize: '0.9rem' }}>
              {t}
            </div>
          ))}
        </div>
        <SheetFooter clinician={clinician} />
      </div>
    );
  }

  /* -----------------------------------------------------------------------
   * 8. APHASIANZ REFERRAL SUMMARY SHEET
   * --------------------------------------------------------------------- */
  const form = aphasiaNzForm;
  return (
    <div className="handout-preview-sheet">
      <SheetHeader
        category="Community Aphasia Advisor (CAA) Referral Summary"
        title="Referral to AphasiaNZ Trust"
        subtitle="Send to info@aphasia.org.nz or submit online at aphasia.org.nz • Freephone 0508 APHASIA (0508 274 274)"
        session={session}
      />

      <div className="callout callout-navy">
        <strong>Service Scope Note:</strong> AphasiaNZ provides community support, Community Aphasia Advisors, education, and Kōrero groups alongside (not replacing) clinical Te Whatu Ora Speech-Language Therapy rehabilitation. Formal diagnosis of aphasia is required.
      </div>

      <div className="grid-2">
        <div className="handout-section">
          <h3>1. Person with Aphasia Details</h3>
          <div style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
            <div><strong>Full Name:</strong> {form?.clientFullName || session.patientFirstName || '________________________'}</div>
            <div><strong>Date of Birth:</strong> {form?.clientDob || '________________'}</div>
            {form?.clientNhi && <div><strong>NHI:</strong> {form.clientNhi}</div>}
            <div><strong>Region:</strong> {form?.region || '________________________'}</div>
            <div><strong>Address:</strong> {form?.clientAddress || '________________________'}</div>
            <div><strong>Phone / Email:</strong> {[form?.clientPhone, form?.clientEmail].filter(Boolean).join(' • ') || '________________________'}</div>
            <div><strong>Ethnicity / Iwi &amp; Primary Language:</strong> {form?.ethnicityAndLanguage || '________________________'}</div>
          </div>
        </div>

        <div className="handout-section">
          <h3>2. Referrer &amp; Whānau Contact</h3>
          <div style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
            <div><strong>Referring SLT:</strong> {clinician.clinicianName || '________________________'}</div>
            <div><strong>Hospital / Service:</strong> {clinician.hospitalOrDistrict || '________________________'}</div>
            <div><strong>Referrer Phone / Email:</strong> {[clinician.contactExtOrPhone, clinician.email].filter(Boolean).join(' • ') || '________________________'}</div>
            <hr style={{ border: 'none', borderTop: '1px solid #CBD5E1', margin: '8px 0' }} />
            <div><strong>Whānau / Primary Support Person:</strong> {form?.whanauContactName || '________________________'}</div>
            <div><strong>Relationship:</strong> {form?.whanauRelationship || '________________'}</div>
            <div><strong>Whānau Phone:</strong> {form?.whanauPhone || '________________'}</div>
          </div>
        </div>
      </div>

      <div className="handout-section">
        <h3>3. Clinical Diagnosis &amp; Communication Profile</h3>
        <div style={{ fontSize: '0.9rem', lineHeight: 1.65 }}>
          <div>
            <strong>Formal Aphasia Diagnosis Confirmed:</strong> {form?.formalDiagnosisConfirmed ? 'Yes — Confirmed by Health Professional / SLT' : 'Pending confirmation'}
          </div>
          <div>
            <strong>Aetiology / Cause:</strong> {form?.aetiology || 'Stroke'} &nbsp;•&nbsp; <strong>Date of Onset:</strong> {form?.onsetDate || '________________'}
          </div>
          <div style={{ marginTop: 6 }}>
            <strong>Communication Summary &amp; Helpful Strategies:</strong>
            <div style={{ background: '#F8FAFC', border: '1px solid #CBD5E1', borderRadius: 8, padding: '8px 12px', marginTop: 4 }}>
              {form?.communicationSummary || 'Expressive/receptive communication profile and recommended Supported Conversation strategies attached.'}
            </div>
          </div>
        </div>
      </div>

      <div style={{ border: '1.5px solid #0D7A58', background: '#ECFDF5', borderRadius: 8, padding: '10px 14px', fontSize: '0.88rem' }}>
        <strong>Client / Whānau Consent:</strong>{' '}
        {form?.consentConfirmed
          ? '✓ Confirmed — The person with aphasia (or legal representative) consents to this referral and to sharing contact/clinical details with AphasiaNZ.'
          : '☐ Please confirm client / representative consent before sending.'}
      </div>

      <SheetFooter clinician={clinician} />
    </div>
  );
};
