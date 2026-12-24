import {
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  Vector3,
  WebGLRenderer,
} from "three";
import { factory, platform, tower, truck, university, type Building } from "./buildings";
import { paint, type Materials } from "./kit";

/** Buildings in tour order; the order matches `sheetTypes`. */
export const buildingIds = ["factory", "university", "platform", "corporate"] as const;
export type BuildingId = (typeof buildingIds)[number];

/** The part of the viewport the model may use, as fractions: left, top, right, bottom. */
export type SafeArea = readonly [number, number, number, number];

interface View {
  target: readonly [number, number, number];
  /** Size in model units that has to fit inside the safe area. */
  fit: readonly [number, number];
  /** Degrees around the model and above the ground. */
  azimuth: number;
  elevation: number;
}

const plots: Record<BuildingId, readonly [number, number]> = {
  factory: [-4.6, 4.1],
  university: [4.6, 4.2],
  platform: [4.5, -4.1],
  corporate: [-4.5, -4],
};

/** Two overviews (opening, then moved aside for the introduction), then one view per building. */
const FIRST = 2;
const views: readonly View[] = [
  { target: [0.1, 3.25, 0.6], fit: [20.5, 15.8], azimuth: 36, elevation: 24 },
  { target: [0.1, 3.4, 0.6], fit: [20.5, 17.6], azimuth: 50, elevation: 28 },
  { target: [-4.5, 2.0, 4.1], fit: [8.6, 7.6], azimuth: 27, elevation: 21 },
  { target: [4.6, 2.75, 4], fit: [10, 8.6], azimuth: 30, elevation: 21 },
  { target: [4.6, 3.1, -4], fit: [8.6, 8.6], azimuth: 52, elevation: 20 },
  { target: [-3.9, 5.1, -3.8], fit: [8.2, 12.4], azimuth: 22, elevation: 13 },
];

/** Where the name tags are pinned: on the roofs, and on the edge of the tower's front, clear of the headline. */
const tagPoints: Record<BuildingId, Vector3> = {
  factory: new Vector3(-6.2, 2.4, 3.4),
  university: new Vector3(4.6, 6.4, 2.5),
  platform: new Vector3(3.6, 5.45, -5.7),
  corporate: new Vector3(-6.16, 5.7, -2.7),
};

const ASSEMBLY = 2.9;
const easeDrop = (x: number) => {
  // Falls, lands, and settles with one small bounce.
  if (x >= 1) return 1;
  if (x < 0.72) return (x / 0.72) ** 2;
  const b = (x - 0.72) / 0.28;
  return 1 - Math.sin(b * Math.PI) * 0.035;
};

const from = new Color();
const to = new Color();
const tint = (day: string, night: string, n: number) => from.set(day).lerp(to.set(night), n);

export interface StageOptions {
  canvas: HTMLCanvasElement;
  /** Skips the assembly and all idle movement. */
  still?: boolean;
  /** Lower shadow and pixel budgets for phones. */
  light?: boolean;
  safeAreas: () => { overview: SafeArea; close: SafeArea };
}

export class StageScene {
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(20, 1, 1, 200);
  private readonly sun = new DirectionalLight("#fff3da", 3);
  private readonly sky = new HemisphereLight("#ffffff", "#8b93c9", 2.2);
  private readonly mats: { solid: MeshLambertMaterial; glass: MeshLambertMaterial; screen: MeshLambertMaterial };
  private readonly shadow = new ShadowMaterial({ color: "#5a2a00", opacity: 0.24 });
  private readonly road = new MeshBasicMaterial({ color: "#d98a00", transparent: true, opacity: 0.55 });
  private readonly dash = new MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.9 });
  private readonly buildings: Building[];
  private readonly trucks: { g: Group; axis: "x" | "z"; dir: 1 | -1; speed: number; offset: number }[] = [];
  private readonly opts: StageOptions;

  private width = 1;
  private height = 1;
  /** Camera position on the tour: 0 and 1 overview, 2..5 buildings. Eases towards `goal`. */
  private at = 0;
  goal = 0;
  /** 0 day, 1 night. Eases towards `nightGoal`. */
  private night = 0;
  nightGoal = 0;
  /** Extra rotation from the pointer and from dragging, in degrees. */
  private spin = 0;
  spinGoal = 0;
  private time = 0;

  constructor(opts: StageOptions) {
    this.opts = opts;
    this.renderer = new WebGLRenderer({ canvas: opts.canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;

    this.mats = {
      solid: new MeshLambertMaterial({ vertexColors: true }),
      glass: new MeshLambertMaterial({ vertexColors: true, emissive: new Color("#ffb52e"), emissiveIntensity: 0 }),
      screen: new MeshLambertMaterial({ vertexColors: true, emissive: new Color("#ffffff"), emissiveIntensity: 0 }),
    };
    // Screens glow in their own paint, so the emissive term is multiplied by the vertex colour.
    this.mats.screen.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n  totalEmissiveRadiance *= vColor.rgb;");
    };

    const mat: Materials = this.mats;
    this.buildings = [factory(mat), university(mat), platform(mat), tower(mat)];
    this.buildings.forEach((b, i) => {
      const [x, z] = plots[buildingIds[i]!];
      b.root.position.set(x, 0, z);
      this.scene.add(b.root);
    });

    this.layGround();
    for (const [axis, dir, speed, offset, cab, load] of [
      ["x", 1, 1.15, 0.1, paint.red, paint.white],
      ["x", -1, 0.9, 0.62, paint.white, paint.cobalt],
      ["z", 1, 1.0, 0.35, paint.white, paint.red],
      ["z", -1, 1.25, 0.8, paint.cobalt, paint.sky],
    ] as const) {
      const g = truck(mat, cab, load);
      this.trucks.push({ g, axis, dir, speed, offset });
      this.scene.add(g);
    }

    this.sun.position.set(-13, 21, 13);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.setScalar(opts.light ? 1024 : 2048);
    this.sun.shadow.radius = 3;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.03;
    const c = this.sun.shadow.camera;
    c.left = -15; c.right = 15; c.top = 14; c.bottom = -12; c.near = 5; c.far = 60;
    this.scene.add(this.sun, this.sky);

    if (opts.still) this.time = ASSEMBLY + 40;
    this.resize();
  }

  /** The page itself is the ground: only shadows and roads are drawn on it. */
  private layGround() {
    const flat = (w: number, d: number, x: number, y: number, z: number, m: MeshBasicMaterial | ShadowMaterial) => {
      const mesh = new Mesh(new PlaneGeometry(w, d), m);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x, y, z);
      this.scene.add(mesh);
      return mesh;
    };
    flat(120, 120, 0, 0, 0, this.shadow).receiveShadow = true;
    flat(26, 1.25, 0, 0.004, 0, this.road);
    flat(1.25, 12.375, 0, 0.004, 6.8125, this.road);
    flat(1.25, 12.375, 0, 0.004, -6.8125, this.road);
    for (let i = -12; i <= 12; i += 1.2) {
      if (Math.abs(i) < 1) continue;
      flat(0.55, 0.07, i, 0.008, 0, this.dash);
      flat(0.07, 0.55, 0, 0.008, i, this.dash);
    }
  }

  resize() {
    const el = this.opts.canvas;
    this.width = Math.max(1, el.clientWidth);
    this.height = Math.max(1, el.clientHeight);
    const cap = this.opts.light ? 1.5 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap));
    this.renderer.setSize(this.width, this.height, false);
    this.camera.aspect = this.width / this.height;
  }

  private placeCamera() {
    const { overview, close } = this.opts.safeAreas();
    const i = Math.min(views.length - 1, Math.floor(this.at));
    const j = Math.min(views.length - 1, i + 1);
    const f = MathUtils.smoothstep(this.at - i, 0, 1);
    const a = views[i]!, b = views[j]!;
    const mix = (u: number, v: number) => u + (v - u) * f;
    const sa = i === 0 ? overview : close;
    const s = [0, 1, 2, 3].map((k) => mix(sa[k]!, close[k]!)) as unknown as SafeArea;

    const half = Math.tan(MathUtils.degToRad(this.camera.fov / 2));
    const dist = (v: View) => Math.max(v.fit[1] / (2 * half * (s[3] - s[1])), v.fit[0] / (2 * half * this.camera.aspect * (s[2] - s[0])));
    // Rise a little between two buildings so the move reads as flying, not sliding.
    const hop = i >= FIRST ? Math.sin(f * Math.PI) * 0.22 : 0;
    const d = Math.exp(mix(Math.log(dist(a)), Math.log(dist(b)))) * (1 + hop);
    const az = MathUtils.degToRad(mix(a.azimuth, b.azimuth) + this.spin);
    const el = MathUtils.degToRad(mix(a.elevation, b.elevation) + hop * 22);
    const tx = mix(a.target[0], b.target[0]), ty = mix(a.target[1], b.target[1]), tz = mix(a.target[2], b.target[2]);

    this.camera.position.set(tx + Math.sin(az) * Math.cos(el) * d, ty + Math.sin(el) * d, tz + Math.cos(az) * Math.cos(el) * d);
    this.camera.near = Math.max(1, d - 40);
    this.camera.far = d + 80;
    this.camera.lookAt(tx, ty, tz);
    // Shift the picture so the model sits in the middle of the safe area.
    const ox = ((s[0] + s[2]) / 2 - 0.5) * this.width;
    const oy = ((s[1] + s[3]) / 2 - 0.5) * this.height;
    this.camera.setViewOffset(this.width, this.height, -ox, -oy, this.width, this.height);
    this.camera.updateMatrixWorld();
  }

  private light() {
    const n = this.night;
    const mix = (a: number, b: number) => a + (b - a) * n;
    this.sun.intensity = mix(2.75, 0.8);
    this.sun.color.copy(tint("#fff1d6", "#9fb2ff", n));
    this.sky.intensity = mix(2.05, 0.95);
    this.sky.color.copy(tint("#ffffff", "#8fa2ec", n));
    this.sky.groundColor.copy(tint("#a9a6cf", "#3a3f78", n));
    this.mats.glass.emissiveIntensity = mix(0, 1.05);
    this.mats.screen.emissiveIntensity = mix(0.12, 0.92);
    this.shadow.color.copy(tint("#6b3000", "#02040f", n));
    this.shadow.opacity = mix(0.3, 0.5);
    // Close up, the roads step back so nothing runs behind the text.
    const near = MathUtils.smoothstep(this.at, FIRST - 0.7, FIRST);
    this.road.color.copy(tint("#d98a00", "#2a3d86", n));
    this.road.opacity = 0.55 - near * 0.4;
    this.dash.opacity = mix(0.9, 0.35) * (1 - near);
    this.dash.visible = near < 0.99;
  }

  /** True while the camera, the light or the model is still catching up with its goal. */
  get moving() {
    return Math.abs(this.goal - this.at) > 0.002 || Math.abs(this.nightGoal - this.night) > 0.004 || Math.abs(this.spinGoal - this.spin) > 0.05 || !this.assembled;
  }

  /** Halves the pixel budget; called when frames take too long. */
  economise() {
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(this.width, this.height, false);
  }

  /** Advances the scene by `dt` seconds and draws one frame. */
  frame(dt: number) {
    const still = this.opts.still;
    const ease = still ? 1 : 1 - Math.exp(-dt * 5.5);
    this.at += (this.goal - this.at) * ease;
    this.night += (this.nightGoal - this.night) * (still ? 1 : 1 - Math.exp(-dt * 4));
    this.spin += (this.spinGoal - this.spin) * (still ? 1 : 1 - Math.exp(-dt * 6));
    if (!still) this.time += dt;

    const t = this.time;
    for (const b of this.buildings) {
      for (const p of b.pieces) {
        const x = MathUtils.clamp((t - p.at * (ASSEMBLY - 0.75)) / 0.75, 0, 1);
        p.group.visible = x > 0;
        p.group.position.y = (1 - easeDrop(x)) * 9;
      }
      b.animate(t);
    }
    // The building in focus stands alone; its neighbours fold away and return with the overview.
    this.buildings.forEach((b, i) => {
      const own = i + FIRST;
      const near = 1 - MathUtils.smoothstep(Math.abs(this.at - own), 0.42, 0.8);
      const all = 1 - MathUtils.smoothstep(this.at, FIRST - 0.75, FIRST - 0.25);
      const s = Math.max(all, this.at > own || this.at > FIRST - 0.2 ? near : own === FIRST ? 1 : 0);
      b.root.visible = s > 0.002;
      b.root.scale.setScalar(Math.max(0.001, s));
    });
    const settle = (1 - MathUtils.smoothstep(this.at, FIRST - 0.7, FIRST - 0.2)) * MathUtils.clamp((t - ASSEMBLY * 0.8) / 0.6, 0, 1);
    for (const v of this.trucks) {
      const f = (v.offset + (t * v.speed) / 27) % 1;
      const along = (f * 27 - 13.5) * v.dir;
      const size = Math.min(1, Math.min(f, 1 - f) * 14) * settle;
      v.g.scale.setScalar(Math.max(0.001, size));
      if (v.axis === "x") {
        v.g.position.set(along, 0, 0.3 * v.dir);
        v.g.rotation.y = v.dir > 0 ? 0 : Math.PI;
      } else {
        v.g.position.set(-0.3 * v.dir, 0, along);
        v.g.rotation.y = v.dir > 0 ? -Math.PI / 2 : Math.PI / 2;
      }
    }

    this.light();
    this.placeCamera();
    this.renderer.render(this.scene, this.camera);
  }

  /** Screen position of a building's name tag, in CSS pixels of the canvas. */
  tag(id: BuildingId) {
    const v = tagPoints[id].clone().project(this.camera);
    return { x: ((v.x + 1) / 2) * this.width, y: ((1 - v.y) / 2) * this.height };
  }

  /** True once every piece has landed. */
  get assembled() {
    return this.time >= ASSEMBLY;
  }

  dispose() {
    this.scene.traverse((o) => {
      if (o instanceof Mesh) o.geometry.dispose();
    });
    for (const m of [this.mats.solid, this.mats.glass, this.mats.screen, this.shadow, this.road, this.dash]) m.dispose();
    this.renderer.dispose();
  }
}
