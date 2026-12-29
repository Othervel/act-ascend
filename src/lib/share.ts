import { toast } from "sonner";
import { pencil, type Pose } from "@/lib/pencil";

/** Opens the phone's share sheet, or copies the message where there isn't one. True once it went somewhere. */
export async function shareIt(text: string, link: string, picture?: File | null) {
  try {
    if (navigator.share) {
      const files = picture && navigator.canShare?.({ files: [picture] }) ? { files: [picture] } : {};
      await navigator.share({ text: `${text} ${link}`, ...files });
    } else {
      await navigator.clipboard.writeText(`${text} ${link}`);
      toast.success("Copied. Paste it to a friend.");
    }
    return true;
  } catch (e) {
    if ((e as Error).name !== "AbortError") toast.error("Couldn't share. Copy the page address instead.");
    return false;
  }
}

export function savePicture(file: File) {
  const url = URL.createObjectURL(file);
  Object.assign(document.createElement("a"), { href: url, download: file.name }).click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export type Poster = { file: string; bg: string; kicker: string; big: string; title: string; line: string; foot: string; pose: Pose };

/** The picture to post: one huge line, the pencil, and where to go. */
export async function poster({ file, bg, kicker, big, title, line, foot, pose }: Poster): Promise<File | null> {
  await document.fonts?.ready;
  const W = 1080, H = 1350, EDGE = 80, ROOM = W - EDGE * 2, INK = "#141414";
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const x = c.getContext("2d");
  if (!x) return null;
  const font = (size: number, weight = 800, wide = "") => { x.font = `${wide}${weight} ${size}px "Archivo Variable", "Inter Variable", system-ui, sans-serif`; };
  /** Breaks a sentence into lines that fit. */
  const wrap = (s: string) => s.split(" ").reduce<string[]>((out, w) => { const last = out[out.length - 1]; if (last !== undefined && x.measureText(`${last} ${w}`).width <= ROOM) out[out.length - 1] = `${last} ${w}`; else out.push(w); return out; }, []);
  x.fillStyle = bg;
  x.fillRect(0, 0, W, H);
  x.fillStyle = INK;
  font(46);
  x.fillText(kicker, EDGE, 140);
  // As big as fits. Not every browser knows the wide cut, so the normal one is set first.
  let size = big.length > 6 ? 150 : 330;
  const fit = () => { font(size); font(size, 800, "expanded "); return wrap(big); };
  let rows = fit();
  while (rows.some((r) => x.measureText(r).width > ROOM) && size > 60) { size -= 6; rows = fit(); }
  let y = 190 + size * 0.78;
  for (const r of rows) { x.fillText(r, EDGE - size * 0.03, y); y += size; }
  const img = new Image();
  img.src = pencil(pose);
  await img.decode();
  const top = y - size + 40, tall = 960 - top, wide = (tall * img.width) / img.height;
  x.drawImage(img, (W - wide) / 2, top, wide, tall);
  y = 1045;
  font(62);
  for (const r of wrap(title)) { x.fillText(r, EDGE, y); y += 62; }
  font(42, 600);
  for (const r of wrap(line)) { x.fillText(r, EDGE, y); y += 54; }
  x.beginPath();
  x.roundRect(EDGE, H - 160, ROOM, 100, 50);
  x.fill();
  x.fillStyle = bg;
  font(42);
  x.textAlign = "center";
  x.fillText(foot, W / 2, H - 96);
  const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, "image/png"));
  return blob && new File([blob], `${file}.png`, { type: "image/png" });
}
