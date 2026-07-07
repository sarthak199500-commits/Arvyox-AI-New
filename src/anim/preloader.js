/** Counter + curtain. Resolves when the curtain has lifted. */
export function runPreloader() {
  return new Promise((resolve) => {
    const pre = document.getElementById('preloader');
    const count = document.getElementById('preCount');
    if (!pre || !count) return resolve();

    const t0 = performance.now();
    const DUR = 1350;

    function frame(now) {
      const p = Math.min((now - t0) / DUR, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      count.textContent = String(Math.round(eased * 100)).padStart(3, '0');
      if (p < 1) {
        requestAnimationFrame(frame);
      } else {
        pre.classList.add('is-done');
        setTimeout(() => {
          pre.remove();
          resolve();
        }, 780);
      }
    }
    requestAnimationFrame(frame);
  });
}
