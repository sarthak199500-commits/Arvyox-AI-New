/** Hero transcript ticker — the "call log" texture (mono, honest, Hinglish). */
const LINES = [
  ['14:02', 'caller asked for a Saturday slot', 'booked ✓'],
  ['14:05', '«kitna charge hoga?»', 'quoted & followed up ✓'],
  ['14:11', 'WhatsApp: “address bhej do”', 'sent with map pin ✓'],
  ['14:19', 'missed-call callback in 41s', 'answered ✓'],
  ['14:27', 'reschedule to Tuesday 6 pm', 'confirmed on WhatsApp ✓'],
  ['14:33', 'caller switched to Hindi mid-call', 'agent switched too ✓'],
  ['14:40', 'complex refund question', 'warm handoff to Priya ✓'],
  ['14:52', '«aaj open ho kya?»', 'answered in 0.8s ✓'],
];

export function buildTicker() {
  const track = document.getElementById('tickerTrack');
  if (!track) return;
  const seq = LINES.map(
    ([t, q, r]) => `<span>${t} · ${q} → <b>${r}</b></span>`
  ).join('');
  // duplicated content + translateX(-50%) = seamless loop
  track.innerHTML = seq + seq;
}
