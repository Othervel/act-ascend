const RAYS = 10;

/**
 * A quick burst of rays, after React Bits' ClickSpark. Use as a `ref` on the check that appears on a right answer.
 * The rays live inside the answer, so they stay with it if the page scrolls.
 */
export function sparkOnMount(el: Element | null) {
  const home = el?.parentElement;
  if (!el || !home || !home.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = home.getBoundingClientRect(), at = el.getBoundingClientRect();
  for (let k = 0; k < RAYS; k++) {
    const ray = document.createElement("span");
    ray.setAttribute("aria-hidden", "true");
    const turn = `rotate(${(360 / RAYS) * k}deg)`, reach = k % 2 ? 26 : 38;
    Object.assign(ray.style, { position: "absolute", left: `${at.left - box.left + at.width / 2 - 1.5}px`, top: `${at.top - box.top + at.height / 2 - 6}px`, width: "3px", height: "12px", borderRadius: "3px", background: k % 2 ? "var(--foreground)" : "var(--lime-strong)", pointerEvents: "none" });
    home.appendChild(ray);
    const done = () => ray.remove();
    ray.animate(
      [{ transform: `${turn} translateY(-10px) scaleY(.4)`, opacity: 1 }, { transform: `${turn} translateY(-${reach}px) scaleY(1)`, opacity: 1, offset: 0.55 }, { transform: `${turn} translateY(-${reach + 8}px) scaleY(.1)`, opacity: 0 }],
      { duration: 620, easing: "ease-out", fill: "both" },
    ).finished.then(done, done);
  }
}
