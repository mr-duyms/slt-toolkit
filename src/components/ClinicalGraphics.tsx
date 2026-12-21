import React from 'react';
import type { StimulusItem } from '../data/communicationContent';

export const SwallowAnatomyComparisonSvg: React.FC = () => (
  <svg
    viewBox="0 0 640 230"
    style={{ width: '100%', maxWidth: 640, height: 'auto', display: 'block', margin: '10px auto' }}
    role="img"
    aria-label="Diagram comparing a safe swallow into the food pipe versus aspiration into the airway"
  >
    {/* Left Panel: Safe Swallow */}
    <rect x="8" y="8" width="300" height="214" rx="12" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="2" />
    <text x="24" y="34" fill="#0D7A58" fontSize="15" fontWeight="800">
      1. Safe Swallow (Protected Airway)
    </text>
    {/* Head/Neck silhouette */}
    <path d="M72 60 C115 55, 145 78, 145 110 L145 198" fill="none" stroke="#334155" strokeWidth="3" />
    {/* Oesophagus (back) */}
    <path d="M182 108 L182 198" stroke="#00738A" strokeWidth="18" strokeLinecap="round" opacity="0.22" />
    <text x="198" y="185" fill="#005D70" fontSize="12" fontWeight="700">
      Food pipe → Stomach
    </text>
    {/* Trachea (front) */}
    <path d="M154 126 L154 198" stroke="#64748B" strokeWidth="16" strokeLinecap="round" opacity="0.22" />
    <text x="48" y="185" fill="#475569" fontSize="12" fontWeight="700">
      Windpipe (Closed)
    </text>
    {/* Closed Epiglottis flap */}
    <path d="M145 115 L164 122" stroke="#0D7A58" strokeWidth="6" strokeLinecap="round" />
    {/* Bolus travelling safely down oesophagus */}
    <circle cx="182" cy="100" r="8" fill="#0D7A58" />
    <circle cx="182" cy="134" r="8" fill="#0D7A58" />
    <circle cx="182" cy="162" r="8" fill="#0D7A58" />
    <text x="24" y="54" fill="#334155" fontSize="12">
      The airway flap closes tightly; food goes to stomach.
    </text>

    {/* Right Panel: Dysphagia / Aspiration */}
    <rect x="332" y="8" width="300" height="214" rx="12" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="2" />
    <text x="348" y="34" fill="#B91C1C" fontSize="15" fontWeight="800">
      2. Dysphagia (Aspiration Risk)
    </text>
    <path d="M396 60 C439 55, 469 78, 469 110 L469 198" fill="none" stroke="#334155" strokeWidth="3" />
    {/* Oesophagus (back) */}
    <path d="M506 108 L506 198" stroke="#64748B" strokeWidth="18" strokeLinecap="round" opacity="0.18" />
    {/* Trachea (front - open) */}
    <path d="M478 122 L478 198" stroke="#DC2626" strokeWidth="18" strokeLinecap="round" opacity="0.22" />
    {/* Open / delayed Epiglottis */}
    <path d="M466 112 L474 96" stroke="#B91C1C" strokeWidth="5" strokeLinecap="round" />
    {/* Bolus entering airway */}
    <circle cx="486" cy="104" r="7" fill="#DC2626" />
    <circle cx="478" cy="136" r="7" fill="#DC2626" />
    <circle cx="478" cy="166" r="7" fill="#DC2626" />
    <text x="502" y="156" fill="#991B1B" fontSize="12" fontWeight="700">
      Enters airway / lungs
    </text>
    <text x="502" y="172" fill="#7F1D1D" fontSize="11">
      (May cause cough OR
    </text>
    <text x="502" y="186" fill="#7F1D1D" fontSize="11">
      be completely silent)
    </text>
    <text x="348" y="54" fill="#334155" fontSize="12">
      Weak or slow muscles let food/fluid slip into windpipe.
    </text>
  </svg>
);

export const InstrumentalProcedureSvg: React.FC<{ kind: 'fees' | 'vfss' }> = ({ kind }) => {
  if (kind === 'fees') {
    return (
      <svg
        viewBox="0 0 560 175"
        style={{ width: '100%', maxWidth: 560, height: 'auto', display: 'block', margin: '8px auto' }}
        role="img"
        aria-label="Illustration of FEES flexible camera check at bedside"
      >
        <rect x="6" y="6" width="548" height="163" rx="12" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="2" />
        {/* Bedside patient profile */}
        <circle cx="115" cy="68" r="32" fill="#DBEAFE" stroke="#1E293B" strokeWidth="3" />
        <path d="M84 148 C84 112, 146 112, 146 148" fill="#DBEAFE" stroke="#1E293B" strokeWidth="3" />
        {/* Gentle thin flexible scope line */}
        <path d="M44 82 Q92 66, 122 76 T126 108" fill="none" stroke="#00738A" strokeWidth="4" strokeLinecap="round" />
        <circle cx="44" cy="82" r="8" fill="#1E293B" />
        <text x="188" y="42" fill="#1E293B" fontSize="16" fontWeight="800">
          FEES: Bedside Camera Swallow Check
        </text>
        <text x="188" y="68" fill="#1E293B" fontSize="13">
          • Very thin flexible camera passes gently through one nostril
        </text>
        <text x="188" y="92" fill="#1E293B" fontSize="13">
          • You sit comfortably in your own hospital bed or chair
        </text>
        <text x="188" y="116" fill="#1E293B" fontSize="13">
          • You taste real food &amp; drink tinted with safe food colouring
        </text>
        <text x="188" y="142" fill="#0D7A58" fontSize="13" fontWeight="700">
          ✓ Zero X-rays / No radiation   ✓ Results seen immediately
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 560 175"
      style={{ width: '100%', maxWidth: 560, height: 'auto', display: 'block', margin: '8px auto' }}
      role="img"
      aria-label="Illustration of VFSS moving X-ray swallow study"
    >
      <rect x="6" y="6" width="548" height="163" rx="12" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="2" />
      {/* X-ray frame + seated person */}
      <rect x="40" y="34" width="32" height="106" rx="6" fill="#1E293B" />
      <rect x="136" y="44" width="14" height="86" rx="4" fill="#00738A" />
      <circle cx="104" cy="66" r="20" fill="#E0F2FE" stroke="#1E293B" strokeWidth="3" />
      <path d="M88 136 L88 94 L118 94 L118 136" fill="none" stroke="#1E293B" strokeWidth="3" />
      <path d="M74 72 L134 72" stroke="#D6964A" strokeWidth="2.5" strokeDasharray="4 4" />
      <text x="184" y="42" fill="#1E293B" fontSize="16" fontWeight="800">
        VFSS: Moving X-Ray Swallow Video
      </text>
      <text x="184" y="68" fill="#1E293B" fontSize="13">
        • Done seated in Radiology with SLT &amp; Radiology team
      </text>
      <text x="184" y="92" fill="#1E293B" fontSize="13">
        • Small tastes of food &amp; drink mixed with white barium contrast
      </text>
      <text x="184" y="116" fill="#1E293B" fontSize="13">
        • Nothing goes up your nose — camera stays outside next to you
      </text>
      <text x="184" y="142" fill="#00738A" fontSize="13" fontWeight="700">
        ✓ Shows full swallow in motion   ✓ Tests safest IDDSI textures live
      </text>
    </svg>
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
