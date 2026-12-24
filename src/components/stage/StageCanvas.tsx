"use client";

import { useEffect, useRef, useState } from "react";
import { MoonStar, MoveHorizontal, Sun } from "lucide-react";
import { clsx } from "clsx";
import type { BuildingId, SafeArea, StageScene } from "./scene";

interface Props {
  /** Name tags pinned to the buildings; each one jumps to its section. */
  tags: readonly { id: BuildingId; label: string; href: string }[];
  t: { explore: string; label: string; drag: string; day: string; night: string; dayShort: string; nightShort: string };
}

/** Pictures of the same model for visitors without WebGL, in tour order. */
const stills = ["overview", "overview", "factory", "university", "platform", "corporate"] as const;

/** The same query the stylesheet uses. Comparing widths instead would disagree with it by a scrollbar. */
const WIDE = "(min-width: 64rem)";
const HEADER = 64;

/**
 * True where a graphics chip will do the drawing. Checked before anything 3D is fetched:
 * some browsers accept WebGL but compute it on the processor, which would stall the page.
 */
function hasGraphics() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
  } catch {
    return false;
  }
}

/** Edges of the text around the model, in pixels of the stage. They move with language and window. */
interface TextEdges {
  titleBottom: number;
  introTop: number;
  introRight: number;
  panelRight: number;
}

/** Where the model may sit: beside the text on wide screens, above it on phones. */
function safeAreas(wide: boolean, width: number, height: number, text: TextEdges): { overview: SafeArea; close: SafeArea } {
  if (wide) {
    // The crane reaches up into the headline; the tower itself stays below it.
    return {
      overview: [Math.min(0.42, (text.introRight + 16) / width), text.titleBottom / height - 0.03, 1.0, 1.045],
      close: [Math.min(0.52, (text.panelRight + 32) / width), 0.11, 0.985, 0.92],
    };
  }
  return {
    overview: [-0.07, text.titleBottom / height - 0.015, 1.07, (text.introTop - 60) / height],
    close: [0.02, (HEADER + 10) / height, 0.98, 0.5],
  };
}

/**
 * The 3D building site behind the opening of the home page. It stays put while the text
 * scrolls past and flies to the building each section talks about.
 *
 * The page never waits for it: the scene is fetched once the browser is idle, draws only
 * while it is on screen, drops its resolution on slow machines, and is never fetched where
 * there is no graphics chip: those visitors get prepared pictures of the same views. With reduced motion it is a still model that changes
 * view without travelling.
 */
export function StageCanvas({ tags, t }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<StageScene | null>(null);
  const wake = useRef<() => void>(() => {});
  const [mode, setMode] = useState<"wait" | "live" | "still">("wait");
  const [night, setNight] = useState(false);
  const [stop, setStop] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const stage = root?.closest<HTMLElement>(".stage");
    if (!root || !canvas || !stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
    const wide = window.matchMedia(WIDE);
    const stops = Array.from(stage.querySelectorAll<HTMLElement>("[data-stop]"));
    const tagEls = Array.from(root.querySelectorAll<HTMLElement>("[data-tag]"));
    const tagWidths = new Map<HTMLElement, number>();
    const edges: TextEdges = { titleBottom: 0, introTop: 0, introRight: 0, panelRight: 0 };
    const measure = () => {
      const top = stage.getBoundingClientRect().top;
      const box = (selector: string) => stage.querySelector(selector)?.getBoundingClientRect();
      const title = box(".stage-title"), intro = box(".stage-intro"), panel = box(".stage-panel");
      if (title) edges.titleBottom = title.bottom - top;
      if (intro) Object.assign(edges, { introTop: intro.top - top, introRight: intro.right });
      if (panel) edges.panelRight = panel.right;
      root.style.setProperty("--intro-top", `${edges.introTop}px`);
      // Name tags need room; on very short phones the buildings speak for themselves.
      root.toggleAttribute("data-tight", !wide.matches && edges.introTop - edges.titleBottom < 320);
      for (const el of tagEls) tagWidths.set(el, (el.firstElementChild as HTMLElement).offsetWidth);
    };
    let scene: StageScene | null = null;
    let raf = 0;
    let last = 0;
    let visible = true;
    let cancelled = false;
    let dirty = true;
    let slow = 0;
    let measured = 0;
    /** 0 full, 1 lower resolution, 2 no idle movement either. */
    let thrift = 0;

    /** Scroll position as a point on the tour; each stop has a resting zone around its centre. */
    const progress = () => {
      const middle = window.innerHeight / 2;
      let value = 0;
      for (let i = 0; i < stops.length - 1; i++) {
        const a = stops[i]!.getBoundingClientRect(), b = stops[i + 1]!.getBoundingClientRect();
        const ca = a.top + a.height / 2, cb = b.top + b.height / 2;
        if (middle >= cb) value = i + 1;
        else if (middle > ca) {
          const f = (middle - ca) / (cb - ca);
          value = i + Math.min(1, Math.max(0, (f - 0.24) / 0.52));
          break;
        } else break;
      }
      return value;
    };

    const draw = (now: number) => {
      raf = 0;
      if (!scene || !visible || document.hidden) return;
      const dt = Math.min(0.08, (now - last) / 1000 || 0.016);
      const idle = !scene.moving && !dirty;
      // Idle movement on phones runs at half rate; scrolling and dragging stay smooth.
      if (phone && idle && now - last < 30) {
        raf = requestAnimationFrame(draw);
        return;
      }
      if (thrift < 2 && last && !(phone && idle)) {
        measured++;
        if (now - last > 38) slow++;
        if (measured === 45) {
          if (slow > 22 && ++thrift === 1) scene.economise();
          measured = slow = 0;
        }
      }
      last = now;
      dirty = false;
      scene.frame(dt);
      for (const el of tagEls) {
        const p = scene.tag(el.dataset.tag as BuildingId);
        // Keep the whole label on screen. The tower's label hangs to the left of its pole.
        const w = tagWidths.get(el) ?? 0;
        const left = el.dataset.tag === "corporate" ? w : w / 2;
        const x = Math.min(root.clientWidth - 6 - (w - left), Math.max(6 + left, p.x));
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0)`;
      }
      root.toggleAttribute("data-built", scene.assembled);
      if ((!reduced && thrift < 2) || scene.moving) raf = requestAnimationFrame(draw);
    };
    const request = () => {
      dirty = true;
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(draw);
      }
    };
    wake.current = request;

    const onScroll = () => {
      const p = progress();
      setStop(Math.round(p));
      // Header and page chrome take the colours of the stage only while it is behind them.
      document.documentElement.dataset.stage = stage.getBoundingClientRect().bottom > 72 ? "on" : "off";
      if (scene) scene.goal = reduced ? Math.round(p) : p;
      if (visible) request();
    };
    const onResize = () => {
      measure();
      scene?.resize();
      onScroll();
    };

    // Turn the model: gently with the pointer, freely by dragging.
    let drag: { x: number; from: number } | null = null;
    let turned = 0;
    const onDown = (e: PointerEvent) => {
      if (!scene || scene.goal > 0.6 || (e.target as HTMLElement).closest("a, button, h1, p")) return;
      drag = { x: e.clientX, from: turned };
      stage.setAttribute("data-dragging", "");
    };
    const onMove = (e: PointerEvent) => {
      if (!scene) return;
      if (drag) turned = Math.max(-75, Math.min(75, drag.from - (e.clientX - drag.x) * 0.22));
      const lean = e.pointerType === "mouse" && !reduced ? -(e.clientX / window.innerWidth - 0.5) * 7 : 0;
      scene.spinGoal = scene.goal > 0.6 ? lean * 0.6 : turned + lean;
      if (reduced) request();
    };
    const onUp = () => {
      drag = null;
      stage.removeAttribute("data-dragging");
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) request();
    });
    io.observe(stage);

    const start = async () => {
      try {
        const { StageScene } = await import("./scene");
        if (cancelled) return;
        scene = new StageScene({ canvas, still: reduced, light: phone, safeAreas: () => safeAreas(wide.matches, canvas.clientWidth, canvas.clientHeight, edges) });
        sceneRef.current = scene;
        scene.goal = reduced ? Math.round(progress()) : progress();
        setMode("live");
        request();
      } catch {
        if (!cancelled) setMode("still");
      }
    };
    const idle = window.requestIdleCallback ?? ((fn: () => void) => window.setTimeout(fn, 200));
    const begin = () => idle(() => void start(), { timeout: 1500 });
    if (!hasGraphics()) requestAnimationFrame(() => !cancelled && setMode("still"));
    else if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });

    measure();
    void document.fonts?.ready.then(() => {
      measure();
      request();
    });
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", request);
    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("load", begin);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", request);
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      delete document.documentElement.dataset.stage;
      scene?.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.light = night ? "night" : "day";
    if (sceneRef.current) sceneRef.current.nightGoal = night ? 1 : 0;
    wake.current();
    return () => {
      delete document.documentElement.dataset.light;
    };
  }, [night, mode]);

  /** Flies to a building instead of jumping, unless the visitor asked for less motion. */
  const visit = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.querySelector(e.currentTarget.hash);
    if (!target) return;
    e.preventDefault();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    window.history.replaceState(window.history.state, "", e.currentTarget.hash);
  };

  return (
    <div className="stage-track">
      <div ref={rootRef} className="stage-view" data-mode={mode} data-at={stop === 0 ? "start" : "tour"}>
        <canvas ref={canvasRef} className="stage-canvas" role="img" aria-label={t.label} />
        {mode === "still" && (
          // eslint-disable-next-line @next/next/no-img-element -- already sized and compressed; swapped by scroll position
          <img
            key={stills[stop]}
            src={`/stage/${stills[stop]}.webp`}
            srcSet={`/stage/${stills[stop]}-720.webp 720w, /stage/${stills[stop]}.webp 1200w`}
            sizes="(min-width: 64rem) 60vw, 92vw"
            alt=""
            className={clsx("stage-still", stop > 0 && "stage-still-close")}
          />
        )}

        <nav aria-label={t.explore} className="stage-tags">
          {tags.map((tag) => (
            <span key={tag.id} data-tag={tag.id} className="stage-tag">
              <a href={tag.href} onClick={visit}>{tag.label}</a>
            </span>
          ))}
        </nav>

        <div className="stage-tools">
          <p className="stage-hint">
            <MoveHorizontal className="size-4" aria-hidden />
            {t.drag}
          </p>
          <button type="button" role="switch" aria-checked={night} aria-label={night ? t.day : t.night} title={night ? t.day : t.night} onClick={() => setNight((v) => !v)} className="stage-switch">
            <span data-on={!night || undefined}>
              <Sun className="size-4" aria-hidden />
              {t.dayShort}
            </span>
            <span data-on={night || undefined}>
              <MoonStar className="size-4" aria-hidden />
              {t.nightShort}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
