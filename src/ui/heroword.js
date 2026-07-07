/** The one kinetic type allowance: the studio word cycles scripts. */
const WORDS = ['Answered', 'जवाब', 'Jawaab', 'जवाब'];

export function cycleHeroWord() {
  const el = document.getElementById('heroWordInner');
  if (!el) return;
  let i = 0;
  el.style.transition = 'opacity 0.45s cubic-bezier(0.22,1,0.36,1), transform 0.45s cubic-bezier(0.22,1,0.36,1)';
  setInterval(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(0.12em)';
    setTimeout(() => {
      i = (i + 1) % WORDS.length;
      const w = WORDS[i];
      el.textContent = w;
      el.parentElement.setAttribute('lang', /[ऀ-ॿ]/.test(w) ? 'hi' : 'en');
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 460);
  }, 3400);
}
