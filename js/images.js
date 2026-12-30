// Loads an image again when its request fails, which can happen on a weak phone connection.
// Waits a little longer each time, and starts over when the phone reconnects or the page is shown again.
const WAIT = [600, 1500, 4000, 9000, 20000];
const failed = new Map();

function attempt(im) {
  const f = failed.get(im); if (!f) return;
  clearTimeout(f.timer);
  im.removeAttribute('srcset');
  im.src = `${f.src}${f.src.includes('?') ? '&' : '?'}retry=${Date.now()}`;
}
export function retry(im) {
  const f = failed.get(im) || { src: im.getAttribute('src'), n: 0 };
  failed.set(im, f); clearTimeout(f.timer);
  if (f.n < WAIT.length) f.timer = setTimeout(() => attempt(im), WAIT[f.n++]);
}
export const loaded = im => { const f = failed.get(im); if (f) { clearTimeout(f.timer); failed.delete(im); } };

export function watchImages() {
  addEventListener('error', e => { if (e.target instanceof HTMLImageElement && e.target.isConnected) retry(e.target); }, true);
  addEventListener('load', e => { if (e.target instanceof HTMLImageElement) loaded(e.target); }, true);
  const again = () => { if (!document.hidden) for (const [im, f] of failed) { f.n = 0; attempt(im); } };
  addEventListener('online', again); addEventListener('pageshow', again); document.addEventListener('visibilitychange', again);
}
