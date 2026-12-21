/**
 * Lightweight offline browser Text-to-Speech helper for bedside Low-Tech AAC tiles.
 * Prefer English (New Zealand / Australia / UK) voice when available.
 */
export function speakBedsidePhrase(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const trimmed = text.trim();
  if (!trimmed) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(trimmed);
  const voices = window.speechSynthesis.getVoices();
  const preferred =
    voices.find((v) => v.lang.toLowerCase().startsWith('en-nz')) ??
    voices.find((v) => v.lang.toLowerCase().startsWith('en-au')) ??
    voices.find((v) => v.lang.toLowerCase().startsWith('en-gb')) ??
    voices.find((v) => v.lang.toLowerCase().startsWith('en'));

  if (preferred) {
    utterance.voice = preferred;
  }
  utterance.rate = 0.92;
  utterance.pitch = 1.0;
  window.speechSynthesis.speak(utterance);
}
