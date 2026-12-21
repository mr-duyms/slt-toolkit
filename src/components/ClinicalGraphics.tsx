import React from 'react';
import type { StimulusItem } from '../data/communicationContent';

export const SwallowAnatomyComparisonSvg: React.FC = () => (
  <div className="grid-2" style={{ margin: '12px 0' }}>
    {/* Panel 1: Safe Swallow */}
    <div
      style={{
        background: '#F0FDF4',
        border: '1.5px solid #86EFAC',
        borderRadius: 12,
        padding: '14px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
      }}
    >
      <svg
        viewBox="0 0 130 145"
        style={{ width: 92, height: 'auto', flexShrink: 0 }}
        aria-hidden="true"
      >
        <path d="M16 14 C52 10, 74 30, 74 56 L74 134" fill="none" stroke="#334155" strokeWidth="3.5" />
        {/* Oesophagus (back) */}
        <path d="M104 54 L104 134" stroke="#00738A" strokeWidth="16" strokeLinecap="round" opacity="0.25" />
        {/* Trachea (front) */}
        <path d="M80 70 L80 134" stroke="#64748B" strokeWidth="14" strokeLinecap="round" opacity="0.22" />
        {/* Closed Epiglottis */}
        <path d="M73 60 L90 67" stroke="#0D7A58" strokeWidth="6" strokeLinecap="round" />
        {/* Bolus down food pipe */}
        <circle cx="104" cy="48" r="7" fill="#0D7A58" />
        <circle cx="104" cy="82" r="7" fill="#0D7A58" />
        <circle cx="104" cy="112" r="7" fill="#0D7A58" />
      </svg>
      <div>
        <div style={{ fontWeight: 800, color: '#0D7A58', fontSize: '0.98rem', marginBottom: 4 }}>
          1. Safe Swallow (Protected Airway)
        </div>
        <div style={{ fontSize: '0.87rem', color: '#1E293B', lineHeight: 1.45 }}>
          The airway flap closes tightly over the windpipe so food and drink travel safely down the food pipe to the stomach.
        </div>
      </div>
    </div>

    {/* Panel 2: Dysphagia / Aspiration */}
    <div
      style={{
        background: '#FEF2F2',
        border: '1.5px solid #FCA5A5',
        borderRadius: 12,
        padding: '14px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
      }}
    >
      <svg
        viewBox="0 0 130 145"
        style={{ width: 92, height: 'auto', flexShrink: 0 }}
        aria-hidden="true"
      >
        <path d="M16 14 C52 10, 74 30, 74 56 L74 134" fill="none" stroke="#334155" strokeWidth="3.5" />
        {/* Oesophagus (back) */}
        <path d="M104 54 L104 134" stroke="#64748B" strokeWidth="16" strokeLinecap="round" opacity="0.18" />
        {/* Trachea (front - open) */}
        <path d="M80 68 L80 134" stroke="#DC2626" strokeWidth="16" strokeLinecap="round" opacity="0.25" />
        {/* Delayed/Open Epiglottis */}
        <path d="M72 58 L79 42" stroke="#B91C1C" strokeWidth="5" strokeLinecap="round" />
        {/* Bolus entering airway */}
        <circle cx="86" cy="52" r="6.5" fill="#DC2626" />
        <circle cx="80" cy="84" r="6.5" fill="#DC2626" />
        <circle cx="80" cy="114" r="6.5" fill="#DC2626" />
      </svg>
      <div>
        <div style={{ fontWeight: 800, color: '#B91C1C', fontSize: '0.98rem', marginBottom: 4 }}>
          2. Dysphagia (Aspiration Risk)
        </div>
        <div style={{ fontSize: '0.87rem', color: '#1E293B', lineHeight: 1.45 }}>
          Weak or slow muscles let food or drink slip into the airway toward the lungs — which may trigger coughing or happen silently.
        </div>
      </div>
    </div>
  </div>
);

export const InstrumentalProcedureSvg: React.FC<{ kind: 'fees' | 'vfss' }> = ({ kind }) => {
  if (kind === 'fees') {
    return (
      <div
        style={{
          background: '#EFF6FF',
          border: '1.5px solid #BFDBFE',
          borderRadius: 12,
          padding: '14px 18px',
          margin: '10px 0',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          flexWrap: 'wrap',
        }}
      >
        <svg viewBox="0 0 130 120" style={{ width: 96, height: 'auto', flexShrink: 0 }} aria-hidden="true">
          <circle cx="78" cy="46" r="26" fill="#DBEAFE" stroke="#1E293B" strokeWidth="3" />
          <path d="M50 112 C50 82, 106 82, 106 112" fill="#DBEAFE" stroke="#1E293B" strokeWidth="3" />
          <path d="M16 58 Q56 44, 84 52 T87 80" fill="none" stroke="#00738A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="16" cy="58" r="7" fill="#1E293B" />
        </svg>
        <div style={{ flex: '1 1 220px' }}>
          <div style={{ fontWeight: 800, color: '#1E293B', fontSize: '1.02rem', marginBottom: 4 }}>
            FEES: Bedside Camera Swallow Check
          </div>
          <ul style={{ margin: '0 0 6px', paddingLeft: 18, fontSize: '0.88rem', lineHeight: 1.5, color: '#1E293B' }}>
            <li>Very thin flexible camera passes gently through one nostril</li>
            <li>You sit comfortably in your own hospital bed or chair</li>
            <li>You taste real food &amp; drink tinted with safe food colouring</li>
          </ul>
          <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0D7A58' }}>
            ✓ Zero X-rays / No radiation &nbsp; • &nbsp; ✓ Results seen immediately
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        background: '#F0F9FF',
        border: '1.5px solid #BAE6FD',
        borderRadius: 12,
        padding: '14px 18px',
        margin: '10px 0',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        flexWrap: 'wrap',
      }}
    >
      <svg viewBox="0 0 130 120" style={{ width: 96, height: 'auto', flexShrink: 0 }} aria-hidden="true">
        <rect x="14" y="18" width="26" height="86" rx="5" fill="#1E293B" />
        <rect x="102" y="26" width="12" height="70" rx="4" fill="#00738A" />
        <circle cx="70" cy="44" r="17" fill="#E0F2FE" stroke="#1E293B" strokeWidth="3" />
        <path d="M56 104 L56 68 L84 68 L84 104" fill="none" stroke="#1E293B" strokeWidth="3" />
        <path d="M44 50 L98 50" stroke="#D6964A" strokeWidth="2.5" strokeDasharray="4 4" />
      </svg>
      <div style={{ flex: '1 1 220px' }}>
        <div style={{ fontWeight: 800, color: '#1E293B', fontSize: '1.02rem', marginBottom: 4 }}>
          VFSS: Moving X-Ray Swallow Video
        </div>
        <ul style={{ margin: '0 0 6px', paddingLeft: 18, fontSize: '0.88rem', lineHeight: 1.5, color: '#1E293B' }}>
          <li>Done seated in Radiology with the SLT &amp; Radiology team</li>
          <li>Small tastes of food &amp; drink mixed with white barium contrast</li>
          <li>Nothing goes up your nose — the camera stays outside next to you</li>
        </ul>
        <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#00738A' }}>
          ✓ Shows full swallow in motion &nbsp; • &nbsp; ✓ Tests safest IDDSI textures live
        </div>
      </div>
    </div>
  );
};

export const StimulusObjectSvg: React.FC<{ kind: StimulusItem['svgKind'] }> = ({ kind }) => {
  switch (kind) {
    case 'cup':
      return (
        <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
          <path d="M26 34 H80 V78 C80 91, 69 98, 53 98 C37 98, 26 91, 26 78 Z" fill="#E6F4F7" stroke="#1E293B" strokeWidth="5" />
          <path d="M80 44 H92 C100 44, 102 68, 90 68 H80" fill="none" stroke="#1E293B" strokeWidth="5" />
          <path d="M42 22 Q45 14, 42 10 M58 22 Q61 14, 58 10" stroke="#00738A" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'glasses':
      return (
        <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
          <circle cx="36" cy="68" r="20" fill="#E6F4F7" stroke="#1E293B" strokeWidth="5" />
          <circle cx="84" cy="68" r="20" fill="#E6F4F7" stroke="#1E293B" strokeWidth="5" />
          <path d="M56 66 Q60 60, 64 66" fill="none" stroke="#1E293B" strokeWidth="5" />
          <path d="M16 64 L26 38 M104 64 L94 38" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'watch':
      return (
        <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
          <rect x="46" y="12" width="28" height="96" rx="6" fill="#CBD5E1" stroke="#1E293B" strokeWidth="4" />
          <circle cx="60" cy="60" r="28" fill="#FFFFFF" stroke="#1E293B" strokeWidth="5" />
          <path d="M60 44 V60 L72 68" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'key':
      return (
        <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
          <circle cx="36" cy="60" r="20" fill="#FDF5EB" stroke="#1E293B" strokeWidth="5" />
          <circle cx="36" cy="60" r="7" fill="#FFFFFF" stroke="#1E293B" strokeWidth="4" />
          <path d="M56 60 H104 V76 M88 60 V73" fill="none" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'toothbrush':
      return (
        <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
          <rect x="14" y="64" width="92" height="12" rx="6" fill="#00738A" stroke="#1E293B" strokeWidth="4" />
          <rect x="74" y="44" width="28" height="20" rx="3" fill="#FFFFFF" stroke="#1E293B" strokeWidth="4" />
          <path d="M81 44 V64 M88 44 V64 M95 44 V64" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );
    case 'pen':
      return (
        <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
          <path d="M26 94 L34 70 L84 20 L98 34 L48 84 Z" fill="#E6F4F7" stroke="#1E293B" strokeWidth="5" strokeLinejoin="round" />
          <path d="M26 94 L31 82 L38 89 Z" fill="#1E293B" />
        </svg>
      );
  }
};
