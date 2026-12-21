import React, { useEffect, useState } from 'react';
import { Copy, FileText, Play, RotateCcw, Timer } from 'lucide-react';
import { DRINK_IDDSI_LEVELS, FOOD_IDDSI_LEVELS } from '../data/iddsiData';
import {
  APHASIA_DIFFERENTIAL_MATRIX,
  CRANIAL_NERVE_REFERENCE,
  MOTOR_SPEECH_VS_APRAXIA,
  RISK_FEEDING_EDAR_GUIDE,
  TRACH_AND_ORAL_CARE_JOGGER,
} from '../data/referenceGuides';
import type { ReferenceTopicId } from '../types/clinical';

export const REFERENCE_LIST_ITEMS: {
  id: ReferenceTopicId;
  title: string;
  desc: string;
}[] = [
  {
    id: 'iddsi-testing',
    title: 'IDDSI Testing & 10-Second Syringe Timer',
    desc: 'Built-in 10.0s flow timer, syringe mL cut-offs, and fork/spoon tests',
  },
  {
    id: 'cranial-nerves',
    title: 'Cranial Nerves Quick Check (CN V–XII)',
    desc: '10-second bedside checks and UMN vs. LMN clinical signs',
  },
  {
    id: 'risk-feeding',
    title: 'Risk Feeding (EDAR) Guide & Note Template',
    desc: 'NZSTA eating & drinking with acknowledged risks steps and copyable note',
  },
  {
    id: 'aphasia-motor-diff',
    title: 'Aphasia & Motor Speech Differential',
    desc: 'Fluency/comprehension/repetition table and Dysarthria vs. Apraxia guide',
  },
  {
    id: 'trach-oral-care',
    title: 'Post-Extubation, Tracheostomy & Mouth Care',
    desc: 'Speaking valve safety rules and aspiration pneumonia oral care reminders',
  },
];

export const ReferenceGuideDetailView: React.FC<{ topic: ReferenceTopicId }> = ({ topic }) => {
  const [timerTenths, setTimerTenths] = useState<number>(100);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [copiedEdar, setCopiedEdar] = useState(false);
  const [showEdarPreview, setShowEdarPreview] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerTenths((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const meta = REFERENCE_LIST_ITEMS.find((t) => t.id === topic)!;

  const edarTemplateNote = [
    `SLT — EATING & DRINKING WITH ACKNOWLEDGED RISKS (EDAR) SUMMARY`,
    `1. Swallow Findings: Oropharyngeal dysphagia / aspiration risk identified on [CBSA / FEES / VFSS].`,
    `2. Capacity & Informed Choice: Supported communication used; [informed autonomous choice / MDT & whānau best-interests comfort plan].`,
    `3. Risks Discussed: Choking, overt/silent aspiration, chest infection / aspiration pneumonia.`,
    `4. Least-Risk Oral Plan: Drinks: [IDDSI Level] | Food: [IDDSI Level].`,
    `5. Comfort & Oral Hygiene: Upright 90°, alert state only, small paced amounts, stop if distressed, 3–4x daily toothbrush mouth care.`,
  ].join('\n');

  return (
    <div>
      <div className="screen-header">
        <div className="screen-eyebrow">Quick Reference</div>
        <h1 className="screen-title">{meta.title}</h1>
        <p className="screen-desc">{meta.desc}</p>
      </div>

      {/* 1. IDDSI TESTING & TIMER */}
      {topic === 'iddsi-testing' && (
        <div>
          <div
            className="surface-box"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 16,
              borderColor: timerTenths === 0 ? '#10B981' : '#E5E7EB',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Timer size={28} color="#0F766E" />
              <div>
                <div style={{ fontWeight: 700 }}>10 mL Syringe Flow Stopwatch</div>
                <div style={{ fontSize: '0.85rem', color: '#6B7280' }}>
                  Release finger &amp; tap Start — block nozzle at 0.0s and read remaining mL.
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: '1.9rem',
                  fontWeight: 850,
                  minWidth: 84,
                  textAlign: 'center',
                  color: timerTenths === 0 ? '#0F766E' : '#111827',
                }}
              >
                {(timerTenths / 10).toFixed(1)}s
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  if (timerTenths === 0) setTimerTenths(100);
                  setTimerRunning((r) => !r);
                }}
              >
                <Play size={15} /> {timerRunning ? 'Pause' : timerTenths === 0 ? 'Restart' : 'Start 10s'}
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setTimerRunning(false);
                  setTimerTenths(100);
                }}
              >
                <RotateCcw size={15} />
              </button>
            </div>
          </div>

          <div className="surface-box">
            <div className="section-label">Drinks (IDDSI 0–4)</div>
            {(['0', '1', '2', '3', '4'] as const).map((k) => {
              const lv = DRINK_IDDSI_LEVELS[k];
              return (
                <div
                  key={lv.id}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    padding: '12px 0',
                    borderBottom: k === '4' ? 'none' : '1px solid #E5E7EB',
                  }}
                >
                  <span
                    className="iddsi-diamond"
                    style={{ background: lv.colorHex, color: lv.textColorHex, borderColor: lv.borderHex }}
                  >
                    {lv.numberLabel}
                  </span>
                  <div>
                    <div style={{ fontWeight: 700 }}>
                      {lv.name}{' '}
                      {lv.healthEdCode && (
                        <span style={{ fontSize: '0.78rem', color: '#6B7280', fontWeight: 500 }}>
                          ({lv.healthEdCode})
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '0.87rem', color: '#4B5563', marginTop: 2 }}>{lv.bedsideTest}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="surface-box">
            <div className="section-label">Foods (IDDSI 3–7)</div>
            {(['3', '4', '5', '6', '7-ec'] as const).map((k, idx, arr) => {
              const lv = FOOD_IDDSI_LEVELS[k];
              return (
                <div
                  key={lv.id}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    padding: '12px 0',
                    borderBottom: idx === arr.length - 1 ? 'none' : '1px solid #E5E7EB',
                  }}
                >
                  <span
                    className="iddsi-diamond"
                    style={{ background: lv.colorHex, color: lv.textColorHex, borderColor: lv.borderHex, fontSize: '0.82rem' }}
                  >
                    {lv.numberLabel}
                  </span>
                  <div>
                    <div style={{ fontWeight: 700 }}>
                      {lv.name}{' '}
                      {lv.healthEdCode && (
                        <span style={{ fontSize: '0.78rem', color: '#6B7280', fontWeight: 500 }}>
                          ({lv.healthEdCode})
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '0.87rem', color: '#4B5563', marginTop: 2 }}>{lv.bedsideTest}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. CRANIAL NERVES */}
      {topic === 'cranial-nerves' && (
        <div className="clean-list-group">
          {CRANIAL_NERVE_REFERENCE.map((row) => (
            <div key={row.nerve} className="clean-list-row" style={{ cursor: 'default', alignItems: 'flex-start' }}>
              <div>
                <div className="row-title" style={{ marginBottom: 6 }}>{row.nerve}</div>
                <div style={{ fontSize: '0.88rem', color: '#374151', marginBottom: 4 }}>
                  <strong>Role:</strong> {row.keyRoles}
                </div>
                <div style={{ fontSize: '0.88rem', color: '#0F766E', marginBottom: 4 }}>
                  <strong>Quick Check:</strong> {row.tenSecondWardCheck}
                </div>
                <div style={{ fontSize: '0.86rem', color: '#991B1B' }}>
                  <strong>Signs:</strong> {row.pathologySigns}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. RISK FEEDING */}
      {topic === 'risk-feeding' && (
        <div>
          <div className="surface-box">
            <p style={{ marginTop: 0, color: '#374151', fontSize: '0.93rem' }}>
              {RISK_FEEDING_EDAR_GUIDE.summary}
            </p>
            <div style={{ display: 'grid', gap: 10 }}>
              {RISK_FEEDING_EDAR_GUIDE.steps.map((st) => (
                <div
                  key={st}
                  style={{
                    padding: '12px 14px',
                    background: '#F9FAFB',
                    border: '1px solid #E5E7EB',
                    borderRadius: 10,
                    fontSize: '0.9rem',
                  }}
                >
                  {st}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  navigator.clipboard.writeText(edarTemplateNote);
                  setCopiedEdar(true);
                  setTimeout(() => setCopiedEdar(false), 2000);
                }}
              >
                <Copy size={15} /> {copiedEdar ? 'Copied Template!' : 'Copy EDAR Chart Note Template'}
              </button>
              <button type="button" className="btn" onClick={() => setShowEdarPreview((v) => !v)}>
                <FileText size={15} /> {showEdarPreview ? 'Hide Template' : 'Preview Template'}
              </button>
            </div>
            {showEdarPreview && <div className="note-preview-collapse">{edarTemplateNote}</div>}
          </div>
        </div>
      )}

      {/* 4. APHASIA & MOTOR SPEECH */}
      {topic === 'aphasia-motor-diff' && (
        <div>
          <div className="surface-box">
            <div className="section-label">Acute Aphasia Profiles</div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.87rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #E5E7EB', textAlign: 'left' }}>
                    <th style={{ padding: '10px 8px' }}>Profile</th>
                    <th style={{ padding: '10px 8px' }}>Fluency</th>
                    <th style={{ padding: '10px 8px' }}>Comprehension</th>
                    <th style={{ padding: '10px 8px' }}>Repetition</th>
                  </tr>
                </thead>
                <tbody>
                  {APHASIA_DIFFERENTIAL_MATRIX.map((r) => (
                    <tr key={r.type} style={{ borderBottom: '1px solid #F1F5F9' }}>
                      <td style={{ padding: '10px 8px', fontWeight: 700 }}>{r.type}</td>
                      <td style={{ padding: '10px 8px' }}>{r.fluency}</td>
                      <td style={{ padding: '10px 8px' }}>{r.comprehension}</td>
                      <td style={{ padding: '10px 8px' }}>{r.repetition}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="surface-box">
            <div className="section-label">Dysarthria vs. Apraxia of Speech</div>
            {MOTOR_SPEECH_VS_APRAXIA.map((row, idx) => (
              <div
                key={row.feature}
                style={{
                  padding: '12px 0',
                  borderBottom: idx === MOTOR_SPEECH_VS_APRAXIA.length - 1 ? 'none' : '1px solid #E5E7EB',
                  fontSize: '0.89rem',
                }}
              >
                <div style={{ fontWeight: 700, marginBottom: 4 }}>{row.feature}</div>
                <div style={{ color: '#374151' }}>
                  <strong>Dysarthria:</strong> {row.dysarthria}
                </div>
                <div style={{ color: '#0F766E', marginTop: 2 }}>
                  <strong>Apraxia:</strong> {row.apraxia}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. TRACH & ORAL CARE */}
      {topic === 'trach-oral-care' && (
        <div>
          <div className="callout callout-danger">
            <strong>Speaking Valve Safety:</strong> {TRACH_AND_ORAL_CARE_JOGGER.tracheostomyValveChecks[0]}
          </div>

          <div className="surface-box">
            <div className="section-label">Post-Extubation</div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.91rem', lineHeight: 1.6 }}>
              {TRACH_AND_ORAL_CARE_JOGGER.postExtubation.map((x) => (
                <li key={x} style={{ marginBottom: 6 }}>{x}</li>
              ))}
            </ul>
          </div>

          <div className="surface-box">
            <div className="section-label">Tracheostomy &amp; One-Way Valve Pre-Checks</div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.91rem', lineHeight: 1.6 }}>
              {TRACH_AND_ORAL_CARE_JOGGER.tracheostomyValveChecks.slice(1).map((x) => (
                <li key={x} style={{ marginBottom: 6 }}>{x}</li>
              ))}
            </ul>
          </div>

          <div className="surface-box">
            <div className="section-label">Oral Hygiene Prevents Aspiration Pneumonia</div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.91rem', lineHeight: 1.6 }}>
              {TRACH_AND_ORAL_CARE_JOGGER.acuteOralCareProtocol.map((x) => (
                <li key={x} style={{ marginBottom: 6 }}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
