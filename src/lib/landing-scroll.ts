import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// ScrollTrigger runs a loop for as long as it is on, so it is switched off when the visitor leaves the landing page.
let asleep = false;

/**
 * The landing page's scroll motion. Loaded on its own after the page works, and never under reduced motion.
 * The HTML is the finished state: only things still below the screen are wound back, so nothing visible jumps
 * and nothing stays hidden if this file never arrives. Returns the clean-up.
 */
export function landingScroll(root: HTMLElement) {
  if (asleep) { ScrollTrigger.enable(); asleep = false; }
  const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.9;
  const all = (q: string) => [...root.querySelectorAll<HTMLElement>(q)];

  const ctx = gsap.context(() => {
    // Headings climb out from behind their own baseline, line by line.
    for (const el of all("[data-headline]").filter(below)) {
      SplitText.create(el, {
        type: "lines", mask: "lines", autoSplit: true,
        onSplit: (self) => {
          // The display type is set tighter than its descenders, so the masks need room below.
          gsap.set(self.masks, { paddingBottom: "0.2em", marginBottom: "-0.2em" });
          return gsap.from(self.lines, { yPercent: 130, duration: 0.8, ease: "expo.out", stagger: 0.09, scrollTrigger: { trigger: el, start: "top 88%", once: true }, onComplete: () => { self.revert(); } });
        },
      });
    }

    // The game characters hop up into their cards.
    const players = all("[data-players] img").filter(below);
    if (players.length) {
      gsap.set(players, { transition: "none", yPercent: 45, scale: 0.7, rotation: -14, opacity: 0, transformOrigin: "50% 100%" });
      ScrollTrigger.batch(players, { start: "top 92%", once: true, onEnter: (els) => { gsap.to(els, { yPercent: 0, scale: 1, rotation: 0, opacity: 1, duration: 0.7, ease: "back.out(1.9)", stagger: 0.09, clearProps: "all" }); } });
    }

    // The pencil walks the trail as the page scrolls. One trail is drawn for phones and one for wide screens; only one shows.
    const steps = all("[data-step-mark]");
    for (const trail of all("[data-trail]")) {
      const path = trail.querySelector<SVGPathElement>("[data-trail-line]");
      const walker = trail.querySelector<SVGGElement>("[data-walker]");
      const stops = [...trail.querySelectorAll<SVGCircleElement>("[data-stop]")];
      if (!path || !walker) continue;
      gsap.matchMedia().add(trail.dataset["trail"] ?? "all", () => {
        const length = path.getTotalLength();
        const at = { p: 0 };
        const walk = () => {
          const spot = path.getPointAtLength(at.p * length);
          const stride = at.p * length / 26;
          const moving = at.p > 0 && at.p < 1;
          path.style.strokeDashoffset = String(1 - at.p); // By hand: gsap.set rounds it to a whole number.
          gsap.set(walker, { x: spot.x, y: spot.y - (moving ? Math.abs(Math.sin(stride)) * 7 : 0), rotation: moving ? Math.sin(stride) * 5 : 0 });
          stops.forEach((s, k) => {
            const ahead = spot.x < Number(s.getAttribute("cx")) - 1;
            s.toggleAttribute("data-ahead", ahead);
            steps[k]?.toggleAttribute("data-ahead", ahead);
          });
        };
        path.style.strokeDasharray = "1";
        gsap.set(walker, { transformOrigin: "50% 100%" });
        gsap.to(at, { p: 1, ease: "none", onUpdate: walk, scrollTrigger: { trigger: trail, start: "top 78%", end: "bottom 38%", scrub: 0.6 } });
        walk();
        return () => { path.removeAttribute("style"); for (const el of [...stops, ...steps]) el.removeAttribute("data-ahead"); };
      });
    }

    // Touch screens have no pointer to light the closing panel's contour lines, so the scroll does it.
    gsap.matchMedia().add("(hover: none)", () => {
      for (const el of all("[data-contour]")) gsap.fromTo(el, { "--px": "10%", "--py": "95%" }, { "--px": "85%", "--py": "15%", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom 40%", scrub: true } });
    });
  }, root);

  // Answering the sample question or opening an FAQ moves everything under it.
  let wait = 0;
  const resized = new ResizeObserver(() => { window.clearTimeout(wait); wait = window.setTimeout(() => ScrollTrigger.refresh(true), 200); });
  resized.observe(root);

  return () => { window.clearTimeout(wait); resized.disconnect(); ctx.revert(); ScrollTrigger.disable(); asleep = true; };
}
