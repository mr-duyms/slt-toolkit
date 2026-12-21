import type { PaperSizeOption } from '../types/clinical';

/**
 * Sets hospital ISO @page print size (A4 or A5) dynamically prior to window.print().
 */
export function configureHospitalPrintPage(
  paperSize: PaperSizeOption = 'A4',
  orientation: 'portrait' | 'landscape' = 'portrait'
): void {
  if (typeof document === 'undefined') return;
  const styleId = 'slt-dynamic-print-page';
  let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = styleId;
    document.head.appendChild(styleEl);
  }
  const margin = paperSize === 'A5' ? '8mm' : '11mm';
  styleEl.textContent = `@media print { @page { size: ${paperSize} ${orientation}; margin: ${margin}; } }`;
}
