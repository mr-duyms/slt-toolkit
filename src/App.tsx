import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  Grid,
  MessageSquare,
  Printer,
  Search,
  Settings,
  Stethoscope,
  Utensils,
  X,
  ZoomIn,
} from 'lucide-react';
import './App.css';
import {
  DYSPHAGIA_LIST_ITEMS,
  DysphagiaToolView,
} from './components/DysphagiaWorkflow';
import {
  AAC_BOARD_ITEMS,
  COMMUNICATION_LIST_ITEMS,
  CommunicationToolView,
  LowTechAacBoardView,
  type AacBoardId,
} from './components/CommunicationWorkflow';
import {
  REFERENCE_LIST_ITEMS,
  ReferenceGuideDetailView,
} from './components/ReferenceGuidesView';
import {
  PrintableDocumentSheet,
  type AphasiaNzFormState,
} from './components/PrintableDocuments';
import { APHASIA_NZ_REGIONS, PARTNER_COMMUNICATION_STRATEGIES } from './data/communicationContent';
import { ROLE_INTRO_SCRIPTS } from './data/dysphagiaContent';
import { SAFE_SWALLOW_STRATEGIES } from './data/iddsiData';
import type {
  ClinicianProfile,
  CommunicationStepId,
  DysphagiaStepId,
  PatientSessionContext,
  PrintableDocId,
  ReferenceTopicId,
} from './types/clinical';
import { configureHospitalPrintPage } from './utils/printHelper';

const CLINICIAN_STORAGE_KEY = 'slt_toolkit_clinician_profile_v1';

const DEFAULT_CLINICIAN: ClinicianProfile = {
  clinicianName: '',
  roleTitle: 'Speech-Language Therapist',
  hospitalOrDistrict: 'Speech-Language Therapy Service',
  contactExtOrPhone: '',
  email: '',
};

const createInitialSession = (): PatientSessionContext => ({
  patientFirstName: '',
  wardOrBed: '',
  preferredGreeting: 'bilingual',
  recommendedDrink: '0',
  recommendedFood: '7',
  selectedSwallowStrategies: SAFE_SWALLOW_STRATEGIES.slice(0, 6),
  swallowCustomNote: '',
  suspectedCommConditions: ['aphasia'],
  selectedCommStrategies: PARTNER_COMMUNICATION_STRATEGIES.slice(0, 7),
  commCustomNote: '',
});

const createInitialAphasiaNzForm = (): AphasiaNzFormState => ({
  clientFullName: '',
  clientDob: '',
  clientNhi: '',
  clientPhone: '',
  clientEmail: '',
  clientAddress: '',
  region: APHASIA_NZ_REGIONS[1],
  ethnicityAndLanguage: '',
  formalDiagnosisConfirmed: true,
  aetiology: 'Stroke (Ischaemic / Haemorrhagic)',
  onsetDate: '',
  communicationSummary: '',
  whanauContactName: '',
  whanauRelationship: '',
  whanauPhone: '',
  consentConfirmed: false,
});

type CategoryId = 'dysphagia' | 'communication' | 'aac' | 'reference';

type RouteState =
  | { kind: 'home' }
  | { kind: 'category'; category: CategoryId }
  | { kind: 'dysphagia-tool'; step: DysphagiaStepId }
  | { kind: 'comm-tool'; step: Exclude<CommunicationStepId, 'low-tech-aac'> }
  | { kind: 'aac-board'; boardId: AacBoardId }
  | { kind: 'ref-guide'; topic: ReferenceTopicId };

export function App() {
  const [route, setRoute] = useState<RouteState>({ kind: 'home' });
  const [searchQuery, setSearchQuery] = useState('');

  const [clinician, setClinician] = useState<ClinicianProfile>(() => {
    try {
      const raw = localStorage.getItem(CLINICIAN_STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_CLINICIAN, ...(JSON.parse(raw) as Partial<ClinicianProfile>) };
      }
    } catch {
      // ignore
    }
    return DEFAULT_CLINICIAN;
  });

  const [session, setSession] = useState<PatientSessionContext>(createInitialSession);
  const [aphasiaNzForm, setAphasiaNzForm] = useState<AphasiaNzFormState>(createInitialAphasiaNzForm);
  const [showClinicianModal, setShowClinicianModal] = useState(false);
  const [activePrintJobs, setActivePrintJobs] = useState<PrintableDocId[]>(['iddsi-handout']);

  // Bedside Full-Screen Patient View
  const [bedsideDoc, setBedsideDoc] = useState<
    PrintableDocId | 'intro-swallow' | 'intro-comm' | null
  >(null);
  const [bedsideLargeText, setBedsideLargeText] = useState(true);

  useEffect(() => {
    try {
      localStorage.setItem(CLINICIAN_STORAGE_KEY, JSON.stringify(clinician));
    } catch {
      // ignore
    }
  }, [clinician]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [route]);

  const updateSession = (patch: Partial<PatientSessionContext>) => {
    setSession((prev) => ({ ...prev, ...patch }));
  };

  const triggerPrintDocuments = (docs: PrintableDocId[]) => {
    if (!docs.length) return;
    configureHospitalPrintPage('A4', 'portrait');
    setActivePrintJobs(docs);
    window.setTimeout(() => {
      window.print();
    }, 90);
  };

  // Search directory across all clickable items
  const searchableItems: {
    key: string;
    title: string;
    desc: string;
    group: string;
    onSelect: () => void;
  }[] = [
    ...DYSPHAGIA_LIST_ITEMS.map((item) => ({
      key: `dys-${item.id}`,
      title: item.title,
      desc: item.desc,
      group: 'Swallowing',
      onSelect: () => setRoute({ kind: 'dysphagia-tool', step: item.id }),
    })),
    ...COMMUNICATION_LIST_ITEMS.map((item) => ({
      key: `comm-${item.id}`,
      title: item.title,
      desc: item.desc,
      group: 'Communication',
      onSelect: () => setRoute({ kind: 'comm-tool', step: item.id }),
    })),
    ...AAC_BOARD_ITEMS.map((item) => ({
      key: `aac-${item.id}`,
      title: item.title,
      desc: item.desc,
      group: 'AAC Boards',
      onSelect: () => setRoute({ kind: 'aac-board', boardId: item.id }),
    })),
    ...REFERENCE_LIST_ITEMS.map((item) => ({
      key: `ref-${item.id}`,
      title: item.title,
      desc: item.desc,
      group: 'Quick Reference',
      onSelect: () => setRoute({ kind: 'ref-guide', topic: item.id }),
    })),
  ];

  const q = searchQuery.trim().toLowerCase();
  const searchMatches = q
    ? searchableItems.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.desc.toLowerCase().includes(q) ||
          i.group.toLowerCase().includes(q)
      )
    : [];

  const renderBackAction = () => {
    if (route.kind === 'home') return null;
    if (route.kind === 'category') {
      return (
        <button type="button" className="nav-back-btn" onClick={() => setRoute({ kind: 'home' })}>
          <ArrowLeft size={18} /> Home
        </button>
      );
    }
    if (route.kind === 'dysphagia-tool') {
      return (
        <button
          type="button"
          className="nav-back-btn"
          onClick={() => setRoute({ kind: 'category', category: 'dysphagia' })}
        >
          <ArrowLeft size={18} /> Swallowing
        </button>
      );
    }
    if (route.kind === 'comm-tool') {
      return (
        <button
          type="button"
          className="nav-back-btn"
          onClick={() => setRoute({ kind: 'category', category: 'communication' })}
        >
          <ArrowLeft size={18} /> Communication
        </button>
      );
    }
    if (route.kind === 'aac-board') {
      return (
        <button
          type="button"
          className="nav-back-btn"
          onClick={() => setRoute({ kind: 'category', category: 'aac' })}
        >
          <ArrowLeft size={18} /> AAC Boards
        </button>
      );
    }
    return (
      <button
        type="button"
        className="nav-back-btn"
        onClick={() => setRoute({ kind: 'category', category: 'reference' })}
      >
        <ArrowLeft size={18} /> Quick Reference
      </button>
    );
  };

  return (
    <>
      <div className="toolkit-shell no-print">
        {/* QUIET MINIMAL TOP BAR */}
        <header className="minimal-topbar">
          <div className="minimal-topbar-inner">
            <div>
              {route.kind === 'home' ? (
                <button
                  type="button"
                  className="brand-minimal"
                  onClick={() => {
                    setSearchQuery('');
                    setRoute({ kind: 'home' });
                  }}
                >
                  <span className="brand-dot">
                    <Stethoscope size={17} />
                  </span>
                  <span>SLT Toolkit</span>
                </button>
              ) : (
                renderBackAction()
              )}
            </div>

            <div className="topbar-right">
              {route.kind !== 'home' && (
                <button
                  type="button"
                  className="btn"
                  style={{ minHeight: 36, padding: '6px 11px', fontSize: '0.84rem' }}
                  onClick={() => setRoute({ kind: 'home' })}
                >
                  Home
                </button>
              )}
              <button
                type="button"
                className="btn"
                style={{ minHeight: 36, padding: '6px 11px', fontSize: '0.84rem' }}
                onClick={() => setShowClinicianModal(true)}
                title="Set your name & contact details for printed sheets"
              >
                <Settings size={15} />
                <span>{clinician.clinicianName ? clinician.clinicianName.split(' ')[0] : 'SLT Footer'}</span>
              </button>
            </div>
          </div>
        </header>

        <main className="page-container">
          {/* ===============================================================
              LEVEL 1: HOME — 4 CLEAN TILES + SIMPLE SEARCH
             =============================================================== */}
          {route.kind === 'home' && (
            <div>
              <div className="screen-header">
                <h1 className="screen-title">Clinical Resource Toolkit</h1>
                <p className="screen-desc">Select an area below, or search directly for a handout or assessment.</p>
              </div>

              <div className="quiet-search-wrap">
                <Search size={18} className="quiet-search-icon" />
                <input
                  type="search"
                  className="quiet-search-input"
                  placeholder="Search (e.g. IDDSI, FEES, VFSS, Aphasia, Yes/No, Timer...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {q ? (
                <div>
                  <div className="section-label">Matching Resources ({searchMatches.length})</div>
                  {searchMatches.length > 0 ? (
                    <div className="clean-list-group">
                      {searchMatches.map((m) => (
                        <button
                          key={m.key}
                          type="button"
                          className="clean-list-row"
                          onClick={() => {
                            setSearchQuery('');
                            m.onSelect();
                          }}
                        >
                          <div>
                            <div className="row-title">{m.title}</div>
                            <div className="row-desc">
                              {m.group} • {m.desc}
                            </div>
                          </div>
                          <ChevronRight size={19} className="row-chevron" />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="surface-box" style={{ textAlign: 'center', color: '#6B7280' }}>
                      No matches for “{searchQuery}”.
                    </div>
                  )}
                </div>
              ) : (
                <div className="tile-grid">
                  <button
                    type="button"
                    className="category-tile"
                    onClick={() => setRoute({ kind: 'category', category: 'dysphagia' })}
                  >
                    <div className="tile-top-row">
                      <span className="tile-icon">
                        <Utensils size={21} />
                      </span>
                      <span className="tile-count">6 resources</span>
                    </div>
                    <div>
                      <h2 className="tile-title">Swallowing (Dysphagia)</h2>
                      <p className="tile-sub">
                        Pre-room screen, bedside swallow check, education, FEES &amp; VFSS consent, IDDSI diet plan
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    className="category-tile"
                    onClick={() => setRoute({ kind: 'category', category: 'communication' })}
                  >
                    <div className="tile-top-row">
                      <span className="tile-icon">
                        <MessageSquare size={21} />
                      </span>
                      <span className="tile-count">5 resources</span>
                    </div>
                    <div>
                      <h2 className="tile-title">Communication</h2>
                      <p className="tile-sub">
                        Bedside screen &amp; naming pictures, aphasia/apraxia/dysarthria handouts, strategies, AphasiaNZ
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    className="category-tile"
                    onClick={() => setRoute({ kind: 'category', category: 'aac' })}
                  >
                    <div className="tile-top-row">
                      <span className="tile-icon">
                        <Grid size={21} />
                      </span>
                      <span className="tile-count">4 boards</span>
                    </div>
                    <div>
                      <h2 className="tile-title">Low-Tech AAC Boards</h2>
                      <p className="tile-sub">
                        Interactive &amp; printable hospital needs, Yes / No, pain scale, and alphabet board
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    className="category-tile"
                    onClick={() => setRoute({ kind: 'category', category: 'reference' })}
                  >
                    <div className="tile-top-row">
                      <span className="tile-icon">
                        <BookOpen size={21} />
                      </span>
                      <span className="tile-count">5 guides</span>
                    </div>
                    <div>
                      <h2 className="tile-title">Quick Reference</h2>
                      <p className="tile-sub">
                        IDDSI 10s flow timer, cranial nerves, risk feeding (EDAR), aphasia matrix, trach &amp; mouth care
                      </p>
                    </div>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ===============================================================
              LEVEL 2: CATEGORY CLICK-THROUGH LISTS
             =============================================================== */}
          {route.kind === 'category' && route.category === 'dysphagia' && (
            <div>
              <div className="screen-header">
                <h1 className="screen-title">Swallowing (Dysphagia)</h1>
                <p className="screen-desc">Select a step in the clinical workflow or open any resource directly.</p>
              </div>
              <div className="clean-list-group">
                {DYSPHAGIA_LIST_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="clean-list-row"
                    onClick={() => setRoute({ kind: 'dysphagia-tool', step: item.id })}
                  >
                    <div className="row-left">
                      <span className="row-step-badge">{item.num}</span>
                      <div>
                        <div className="row-title">{item.title}</div>
                        <div className="row-desc">{item.desc}</div>
                      </div>
                    </div>
                    <ChevronRight size={19} className="row-chevron" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {route.kind === 'category' && route.category === 'communication' && (
            <div>
              <div className="screen-header">
                <h1 className="screen-title">Communication</h1>
                <p className="screen-desc">Select a step in the communication workflow or open a handout directly.</p>
              </div>
              <div className="clean-list-group">
                {COMMUNICATION_LIST_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="clean-list-row"
                    onClick={() => setRoute({ kind: 'comm-tool', step: item.id })}
                  >
                    <div className="row-left">
                      <span className="row-step-badge">{item.num}</span>
                      <div>
                        <div className="row-title">{item.title}</div>
                        <div className="row-desc">{item.desc}</div>
                      </div>
                    </div>
                    <ChevronRight size={19} className="row-chevron" />
                  </button>
                ))}
                <button
                  type="button"
                  className="clean-list-row"
                  onClick={() => setRoute({ kind: 'category', category: 'aac' })}
                >
                  <div className="row-left">
                    <span className="row-step-badge">6</span>
                    <div>
                      <div className="row-title">Low-Tech AAC Boards</div>
                      <div className="row-desc">Open hospital needs, Yes / No, pain scale, or alphabet boards</div>
                    </div>
                  </div>
                  <ChevronRight size={19} className="row-chevron" />
                </button>
              </div>
            </div>
          )}

          {route.kind === 'category' && route.category === 'aac' && (
            <div>
              <div className="screen-header">
                <h1 className="screen-title">Low-Tech AAC Boards</h1>
                <p className="screen-desc">Tap a board to use interactively on screen or print an A4 copy.</p>
              </div>
              <div className="tile-grid">
                {AAC_BOARD_ITEMS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    className="category-tile"
                    style={{ minHeight: 132 }}
                    onClick={() => setRoute({ kind: 'aac-board', boardId: b.id })}
                  >
                    <div>
                      <h2 className="tile-title">{b.title}</h2>
                      <p className="tile-sub">{b.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {route.kind === 'category' && route.category === 'reference' && (
            <div>
              <div className="screen-header">
                <h1 className="screen-title">Quick Reference &amp; Cheat Sheets</h1>
                <p className="screen-desc">Clinical memory joggers and bedside testing guides for SLTs.</p>
              </div>
              <div className="clean-list-group">
                {REFERENCE_LIST_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="clean-list-row"
                    onClick={() => setRoute({ kind: 'ref-guide', topic: item.id })}
                  >
                    <div>
                      <div className="row-title">{item.title}</div>
                      <div className="row-desc">{item.desc}</div>
                    </div>
                    <ChevronRight size={19} className="row-chevron" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ===============================================================
              LEVEL 3: FOCUSED SINGLE RESOURCE SCREENS
             =============================================================== */}
          {route.kind === 'dysphagia-tool' && (
            <DysphagiaToolView
              step={route.step}
              onSelectStep={(nextStep) => setRoute({ kind: 'dysphagia-tool', step: nextStep })}
              session={session}
              updateSession={updateSession}
              clinician={clinician}
              onPrintSingle={(docId) => triggerPrintDocuments([docId])}
              onShowBedside={(docId) => setBedsideDoc(docId)}
            />
          )}

          {route.kind === 'comm-tool' && (
            <CommunicationToolView
              step={route.step}
              onSelectStep={(nextStep) => setRoute({ kind: 'comm-tool', step: nextStep })}
              onOpenAacHub={() => setRoute({ kind: 'category', category: 'aac' })}
              session={session}
              updateSession={updateSession}
              clinician={clinician}
              aphasiaNzForm={aphasiaNzForm}
              setAphasiaNzForm={setAphasiaNzForm}
              onPrintSingle={(docId) => triggerPrintDocuments([docId])}
              onPrintPair={(docs) => triggerPrintDocuments(docs)}
              onShowBedside={(docId) => setBedsideDoc(docId)}
            />
          )}

          {route.kind === 'aac-board' && (
            <LowTechAacBoardView
              boardId={route.boardId}
              onPrintSingle={(docId) => triggerPrintDocuments([docId])}
            />
          )}

          {route.kind === 'ref-guide' && <ReferenceGuideDetailView topic={route.topic} />}
        </main>

        {/* CLINICIAN FOOTER MODAL */}
        {showClinicianModal && (
          <div className="modal-backdrop" onClick={() => setShowClinicianModal(false)}>
            <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <h2 style={{ margin: 0, fontSize: '1.15rem' }}>SLT Printout Footer</h2>
                <button type="button" className="btn" style={{ minHeight: 34, padding: '4px 8px' }} onClick={() => setShowClinicianModal(false)}>
                  <X size={17} />
                </button>
              </div>
              <p style={{ margin: '0 0 14px', fontSize: '0.86rem', color: '#6B7280' }}>
                Saved on this device so printed handouts automatically show your contact details.
              </p>

              <div style={{ display: 'grid', gap: 10 }}>
                <div>
                  <label className="field-label">Your Name</label>
                  <input
                    type="text"
                    className="text-input"
                    placeholder="e.g. Sarah"
                    value={clinician.clinicianName}
                    onChange={(e) => setClinician((c) => ({ ...c, clinicianName: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="field-label">Service / Hospital</label>
                  <input
                    type="text"
                    className="text-input"
                    placeholder="e.g. Speech-Language Therapy, Ward 4"
                    value={clinician.hospitalOrDistrict}
                    onChange={(e) => setClinician((c) => ({ ...c, hospitalOrDistrict: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="field-label">Contact Phone / Extension</label>
                  <input
                    type="text"
                    className="text-input"
                    placeholder="e.g. Ext 8421"
                    value={clinician.contactExtOrPhone}
                    onChange={(e) => setClinician((c) => ({ ...c, contactExtOrPhone: e.target.value }))}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 18 }}>
                <button type="button" className="btn btn-primary" onClick={() => setShowClinicianModal(false)}>
                  Done
                </button>
              </div>
            </div>
          </div>
        )}

        {/* FULLSCREEN BEDSIDE PATIENT DISPLAY */}
        {bedsideDoc && (
          <div className="bedside-fullscreen-overlay">
            <div className="bedside-topbar">
              <strong style={{ fontSize: '0.95rem' }}>Patient View</strong>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn"
                  onClick={() => setBedsideLargeText((v) => !v)}
                >
                  <ZoomIn size={15} /> {bedsideLargeText ? 'Normal Text' : 'Larger Text'}
                </button>
                {bedsideDoc !== 'intro-swallow' && bedsideDoc !== 'intro-comm' && (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => triggerPrintDocuments([bedsideDoc])}
                  >
                    <Printer size={15} /> Print
                  </button>
                )}
                <button type="button" className="btn btn-primary" onClick={() => setBedsideDoc(null)}>
                  Close
                </button>
              </div>
            </div>

            <div className={`bedside-canvas ${bedsideLargeText ? 'large-text' : ''}`}>
              {bedsideDoc === 'intro-swallow' || bedsideDoc === 'intro-comm' ? (
                <div className="handout-preview-sheet">
                  <div className="handout-org-tag">Speech-Language Therapy</div>
                  <h1 className="handout-main-title" style={{ marginBottom: 20 }}>
                    {session.preferredGreeting === 'bilingual' ? 'Kia ora — ' : 'Hello — '}
                    {clinician.clinicianName
                      ? `I am ${clinician.clinicianName}`
                      : 'I am your Speech-Language Therapist'}
                  </h1>
                  <div style={{ display: 'grid', gap: 14 }}>
                    {(bedsideDoc === 'intro-swallow'
                      ? ROLE_INTRO_SCRIPTS.swallow.patientVisualPoints
                      : ROLE_INTRO_SCRIPTS.communication.patientVisualPoints
                    ).map((pt) => (
                      <div
                        key={pt.heading}
                        style={{
                          border: '1.5px solid #D1D5DB',
                          borderRadius: 14,
                          padding: 20,
                          background: '#F9FAFB',
                        }}
                      >
                        <div style={{ fontWeight: 800, fontSize: '1.25rem', marginBottom: 6 }}>
                          {pt.heading}
                        </div>
                        <div style={{ whiteSpace: 'pre-line', lineHeight: 1.6 }}>{pt.body}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <PrintableDocumentSheet
                  docId={bedsideDoc}
                  session={session}
                  clinician={clinician}
                  aphasiaNzForm={aphasiaNzForm}
                />
              )}
            </div>
          </div>
        )}
      </div>

      {/* PRINT-ONLY CONTAINER */}
      <div id="slt-print-root" className="print-only-root" aria-hidden="true">
        {activePrintJobs.map((docId) => (
          <div key={docId} className="print-page-sheet">
            <PrintableDocumentSheet
              docId={docId}
              session={session}
              clinician={clinician}
              aphasiaNzForm={aphasiaNzForm}
            />
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
