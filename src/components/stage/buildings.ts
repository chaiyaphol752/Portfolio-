import { Group } from "three";
import { Kit, paint as p, type Materials } from "./kit";

/** One piece of a building. Pieces drop into place one after another when the page opens. */
export interface Piece {
  group: Group;
  /** Order within the assembly, 0..1. */
  at: number;
}
/** Moves parts of a building. `t` is seconds since the scene started. */
export type Animate = (t: number) => void;
export interface Building {
  root: Group;
  pieces: Piece[];
  animate: Animate;
}

function assemble(mat: Materials, parts: readonly (readonly [number, Kit])[]) {
  const root = new Group();
  const pieces: Piece[] = parts.map(([at, kit]) => {
    const group = kit.build(mat);
    root.add(group);
    return { group, at };
  });
  return { root, pieces };
}

const wrap = (v: number) => v - Math.floor(v);
const smooth = (v: number) => {
  const x = Math.min(1, Math.max(0, v));
  return x * x * (3 - 2 * x);
};

function tree(k: Kit, x: number, z: number, s = 1, y = 0.1) {
  k.cyl(0.05 * s, 0.3 * s, x, y, z, p.indigo, { seg: 8 });
  k.ball(0.3 * s, x, y + 0.52 * s, z, p.leaf);
  k.ball(0.2 * s, x + 0.13 * s, y + 0.8 * s, z - 0.05 * s, p.leafDark);
}

/* ------------------------------------------------------------------ Factory */

export function factory(mat: Materials): Building {
  const slab = new Kit().box(7, 0.12, 5.4, 0, 0, 0, p.concrete, { r: 0.05 });

  const hall = new Kit();
  const roof = new Kit();
  for (let i = 0; i < 4; i++) {
    const x = -2.45 + i * 1.3;
    hall.box(1.3, 1.45, 2.9, x, 0.12, -0.75, p.white);
    // North-light roof: upright glass, long blue slope.
    roof.prism([[-0.65, 0], [-0.65, 0.78], [0.65, 0]], 2.9, x, 1.57, -0.75, p.cobalt);
    roof.prism([[-0.72, 0.8], [-0.66, 0.86], [0.7, 0.04], [0.65, -0.02]], 3.02, x, 1.57, -0.75, p.indigo);
    roof.box(0.03, 0.52, 2.5, x - 0.665, 1.68, -0.75, p.glass, { kind: "glass" });
    hall.box(0.8, 0.7, 0.04, x, 0.62, 0.71, p.glass, { kind: "glass" });
    hall.box(0.04, 0.7, 0.05, x, 0.62, 0.725, p.white);
  }
  hall.box(5.24, 0.16, 2.96, -0.5, 0.12, -0.75, p.indigo);
  hall.windows(3, 1, 0.55, 0.62, 0.85, 1, 2.12, 0.68, -0.75, true);

  const stacks = new Kit();
  for (const [x, z, h] of [[2.55, -1.75, 4.1], [2.55, -0.85, 3.4]] as const) {
    stacks.cyl(0.29, h, x, 0.12, z, p.white, { r2: 0.21 });
    for (let b = 0; b < 3; b++) {
      const y = h - 0.42 - b * 0.72;
      const at = 0.29 - (0.08 * (y + 0.18)) / h;
      stacks.cyl(at + 0.012, 0.36, x, 0.12 + y, z, p.red, { r2: at + 0.004 });
    }
    stacks.cyl(0.42, 0.22, x, 0.12, z, p.indigo);
  }

  const silos = new Kit();
  for (const z of [0.55, 1.45]) {
    silos.cyl(0.4, 1.5, 2.75, 0.5, z, p.sky);
    silos.cone(0.42, 0.34, 2.75, 2.0, z, p.white, { seg: 20 });
    silos.cyl(0.43, 0.08, 2.75, 1.05, z, p.cobalt);
    for (const [dx, dz] of [[-0.26, -0.26], [0.26, -0.26], [-0.26, 0.26], [0.26, 0.26]] as const) silos.box(0.07, 0.4, 0.07, 2.75 + dx, 0.12, z + dz, p.indigo);
  }
  silos.bar([2.75, 1.7, 0.55], [2.15, 1.3, 0.2], 0.09, p.red);

  const belt = new Kit();
  belt.box(5.6, 0.1, 0.62, -0.75, 0.62, 1.55, p.indigo, { r: 0.04 });
  belt.box(5.7, 0.06, 0.06, -0.75, 0.72, 1.24, p.red).box(5.7, 0.06, 0.06, -0.75, 0.72, 1.86, p.red);
  for (let i = 0; i < 6; i++) belt.box(0.08, 0.52, 0.5, -3.3 + i * 1.02, 0.12, 1.55, p.cobalt);
  // Scanner gate: every parcel is checked on the way through.
  belt.box(0.5, 0.16, 0.95, 0.2, 1.42, 1.55, p.white, { r: 0.05 }).box(0.5, 0.8, 0.1, 0.2, 0.62, 1.07, p.white).box(0.5, 0.8, 0.1, 0.2, 0.62, 2.03, p.white);
  belt.box(0.3, 0.05, 0.6, 0.2, 1.385, 1.55, p.gold, { kind: "screen" });

  const { root, pieces } = assemble(mat, [[0, slab], [0.18, hall], [0.4, roof], [0.52, stacks], [0.6, silos], [0.66, belt]]);

  const colors = [p.red, p.white, p.gold, p.sky, p.white, p.red, p.cobalt];
  const parcels = colors.map((c, i) => {
    const s = 0.34 + (i % 3) * 0.05;
    const g = new Kit().box(s, s, s, 0, 0, 0, c, { r: 0.03 }).box(s + 0.01, 0.05, s + 0.01, 0, s * 0.45, 0, p.indigo).build(mat);
    pieces[5]!.group.add(g);
    return g;
  });

  const puffs = Array.from({ length: 10 }, () => {
    const g = new Kit().ball(0.34, 0, 0, 0, p.white, 2).build(mat);
    root.add(g);
    return g;
  });

  const animate: Animate = (t) => {
    parcels.forEach((g, i) => {
      const f = wrap(t * 0.055 + i / parcels.length);
      const end = Math.min(1, Math.min(f, 1 - f) * 18);
      g.position.set(-3.4 + f * 5.3, 0.72, 1.55);
      g.scale.setScalar(Math.max(0.001, end));
    });
    puffs.forEach((g, i) => {
      const tall = i % 2 === 0;
      const f = wrap(t * 0.13 + i / puffs.length);
      // No smoke before the chimneys have landed.
      const s = Math.sin(Math.min(1, f * 1.15) * Math.PI) * (0.7 + f * 0.75) * smooth((t - 1.9) / 0.8);
      g.scale.setScalar(Math.max(0.001, s));
      g.position.set(2.55 - f * f * 2.6, (tall ? 4.3 : 3.6) + f * 1.9, (tall ? -1.75 : -0.85) + f * 0.3);
    });
  };
  return { root, pieces, animate };
}

/* --------------------------------------------------------------- University */

/** Steep two-slope gable, slightly hollow like a Thai temple roof. */
const gable = (w: number, h: number, lift = 0): [number, number][] => [
  [-w / 2, lift], [-w * 0.27, h * 0.36 + lift], [0, h + lift], [w * 0.27, h * 0.36 + lift], [w / 2, lift],
];

export function university(mat: Materials): Building {
  const slab = new Kit().box(7.2, 0.12, 6.2, 0, 0, 0, p.concrete, { r: 0.05 });
  slab.box(3.1, 0.05, 2.6, 0, 0.12, 1.35, p.leaf, { r: 0.02 }).box(0.7, 0.06, 2.7, 0, 0.125, 1.35, p.white);

  // Two teaching wings around the lawn.
  const wings = new Kit();
  for (const s of [-1, 1]) {
    const x = s * 2.65;
    wings.box(1.45, 2.0, 4.6, x, 0.12, 0.3, p.white);
    for (let f = 0; f < 3; f++) {
      wings.box(1.53, 0.07, 4.68, x, 0.72 + f * 0.66, 0.3, p.cobalt);
      wings.windows(6, 1, 0.42, 0.38, 0.72, 1, x + 0.735, 0.27 + f * 0.66, 0.3, true);
      wings.windows(6, 1, 0.42, 0.38, 0.72, 1, x - 0.735, 0.27 + f * 0.66, 0.3, true);
      wings.windows(2, 1, 0.42, 0.38, 0.64, 1, x, 0.27 + f * 0.66, 2.615);
    }
  }
  const wingRoofs = new Kit();
  for (const s of [-1, 1]) {
    wingRoofs.prism(gable(1.85, 0.8), 4.9, s * 2.65, 2.12, 0.3, p.red);
    wingRoofs.prism(gable(1.98, 0.86, -0.06), 4.78, s * 2.65, 2.1, 0.3, p.leaf);
  }

  // The great hall: podium, columns, and three nested gables with gilded ends.
  const podium = new Kit().box(3.4, 0.2, 2.5, 0, 0.12, -1.7, p.white, { r: 0.03 }).box(3.1, 0.18, 2.3, 0, 0.32, -1.7, p.concrete, { r: 0.03 });
  for (let i = 0; i < 4; i++) podium.box(1.7, 0.1, 0.18, 0, 0.12 + i * 0.095, -0.12 - i * 0.14, p.white);
  const hall = new Kit().box(2.3, 2.0, 1.6, 0, 0.5, -1.95, p.white);
  hall.box(0.62, 1.15, 0.04, 0, 0.5, -1.13, p.glass, { kind: "glass" }).windows(2, 1, 0.34, 0.9, 1.35, 1, 0, 0.75, -1.13);
  for (let i = 0; i < 6; i++) hall.cyl(0.095, 1.95, -1.3 + i * 0.52, 0.5, -0.78, p.white, { seg: 14 }).box(0.26, 0.09, 0.26, -1.3 + i * 0.52, 2.4, -0.78, p.gold).box(0.24, 0.08, 0.24, -1.3 + i * 0.52, 0.5, -0.78, p.gold);
  hall.box(3.1, 0.14, 2.2, 0, 2.48, -1.7, p.white);

  const roofs = new Kit();
  for (const [w, h, len, y] of [[3.3, 1.5, 2.3, 2.6], [2.75, 1.55, 1.75, 3.1], [2.15, 1.5, 1.2, 3.62]] as const) {
    roofs.prism(gable(w, h), len, 0, y, -1.7, p.red);
    roofs.prism(gable(w + 0.16, h + 0.08, -0.08), len - 0.12, 0, y, -1.7, p.leaf);
    // Gilded gable front with a curved finial at the ridge.
    roofs.prism(gable(w * 0.8, h * 0.8, 0.05), 0.05, 0, y, -1.7 + len / 2, p.gold);
    roofs.prism(gable(w * 0.56, h * 0.56, 0.09), 0.05, 0, y, -1.7 + len / 2 + 0.03, p.white);
    for (const s of [-1, 1]) {
      roofs.cone(0.055, 0.46, 0, y + h - 0.04, -1.7 + (s * len) / 2, p.gold, { rx: s * 0.42, seg: 8 });
      for (const side of [-1, 1]) roofs.cone(0.045, 0.3, (side * w) / 2, y - 0.02, -1.7 + (s * len) / 2, p.gold, { rz: -side * 0.7, seg: 8 });
    }
  }
  roofs.cyl(0.13, 0.5, 0, 5.02, -1.7, p.gold, { r2: 0.08 }).cone(0.09, 0.95, 0, 5.48, -1.7, p.gold);

  const garden = new Kit();
  for (const [x, z, s] of [[-1.15, 0.6, 1], [1.15, 0.6, 1.05], [-1.15, 1.6, 1.15], [1.15, 1.7, 0.95], [-1.1, 2.55, 0.9], [1.12, 2.6, 1.1]] as const) tree(garden, x, z, s, 0.16);
  garden.cyl(0.035, 2.6, 0, 0.16, 2.95, p.white, { seg: 8 }).ball(0.07, 0, 2.8, 2.95, p.gold);

  const { root, pieces } = assemble(mat, [[0.04, slab], [0.22, wings], [0.36, wingRoofs], [0.3, podium], [0.44, hall], [0.6, roofs], [0.72, garden]]);

  const flag = new Kit().box(0.95, 0.12, 0.02, 0.5, 0, 0, p.red).box(0.95, 0.12, 0.02, 0.5, 0.12, 0, p.white).box(0.95, 0.2, 0.02, 0.5, 0.24, 0, p.cobalt).box(0.95, 0.12, 0.02, 0.5, 0.44, 0, p.white).box(0.95, 0.12, 0.02, 0.5, 0.56, 0, p.red).build(mat);
  flag.position.set(0, 2.02, 2.95);
  pieces[6]!.group.add(flag);

  return { root, pieces, animate: (t) => { flag.rotation.y = -0.35 + Math.sin(t * 1.3) * 0.28; } };
}

/* ----------------------------------------------------------------- Platform */

export function platform(mat: Materials): Building {
  const slab = new Kit().box(6.6, 0.12, 5.6, 0, 0, 0, p.concrete, { r: 0.05 });

  // Under the deck: the machinery nobody sees, racks with status lights.
  const legs = new Kit();
  for (const x of [-2.7, -0.9, 0.9, 2.7]) for (const z of [-2.1, 0, 2.1]) legs.cyl(0.13, 1.25, x, 0.12, z, p.white, { seg: 14 });
  for (const [x, z] of [[-1.8, 1.2], [0, 1.2], [1.8, 1.2], [1.8, -1], [0, -1]] as const) {
    legs.box(1.05, 0.95, 0.62, x, 0.12, z, p.indigo, { r: 0.04 });
    for (let r = 0; r < 4; r++) legs.box(0.8, 0.06, 0.02, x, 0.3 + r * 0.18, z + 0.32, r % 2 ? p.gold : p.sky, { kind: "screen" });
  }
  const deck = new Kit().box(6.2, 0.26, 5.1, 0, 1.37, 0, p.cobalt, { r: 0.06 }).box(6.26, 0.07, 5.16, 0, 1.44, 0, p.white);
  for (let i = 0; i < 9; i++) deck.box(1.1, 0.09, 0.2, -1.9, 0.12 + i * 0.155, 4.0 - i * 0.18, p.white);

  // Stacked units: every tenant plugs into the same deck.
  const plan: readonly (readonly [number, number, readonly string[]])[] = [
    [-2.2, -1.6, [p.white, p.sky, p.white]], [-0.9, -1.6, [p.sky, p.white, p.red, p.white]], [0.4, -1.6, [p.white, p.cobalt]], [1.7, -1.6, [p.white, p.sky, p.white, p.sky, p.white]],
    [-2.2, -0.2, [p.red]], [-0.9, -0.2, [p.white, p.sky]], [1.7, -0.2, [p.sky, p.white, p.red]],
    [-2.2, 1.35, [p.white]], [0.4, 1.35, [p.sky]], [1.7, 1.35, [p.white, p.sky]],
  ];
  const layers: Kit[] = [new Kit(), new Kit(), new Kit()];
  plan.forEach(([x, z, stack], c) => {
    stack.forEach((color, f) => {
      const k = layers[Math.min(2, f)]!;
      const shift = f % 2 ? (c % 2 ? 0.14 : -0.14) : 0;
      const y = 1.63 + f * 0.92;
      k.box(1.18, 0.88, 1.18, x + shift, y, z, color, { r: 0.05 });
      k.box(0.78, 0.46, 0.03, x + shift, y + 0.2, z + 0.595, p.glass, { kind: "glass" });
      k.box(0.03, 0.46, 0.78, x + shift + 0.595, y + 0.2, z, p.glass, { kind: "glass" });
      if (f === 0 && z > 0) {
        // Striped awnings over the ground-floor counters.
        for (let i = 0; i < 6; i++) k.box(0.2, 0.05, 0.46, x - 0.5 + i * 0.2, y + 0.72, z + 0.78, i % 2 ? p.white : p.red, { rx: 0.42 });
      }
      if (f === stack.length - 1 && f > 0) k.box(0.4, 0.14, 0.4, x + shift - 0.2, y + 0.88, z - 0.15, p.indigo, { r: 0.03 });
    });
  });
  layers[0]!.cyl(0.3, 0.12, -0.5, 1.63, 1.35, p.white);
  tree(layers[0]!, -0.5, 1.35, 0.95, 1.72);
  tree(layers[0]!, 0.4, -0.2, 1.05, 1.63);

  const shaft = new Kit();
  for (const [x, z] of [[2.62, -0.95], [3.12, -0.95], [2.62, -0.45], [3.12, -0.45]] as const) shaft.box(0.06, 6.3, 0.06, x, 0.12, z, p.indigo);
  shaft.box(0.62, 0.1, 0.62, 2.87, 6.42, -0.7, p.indigo).cyl(0.025, 1.0, 2.87, 6.5, -0.7, p.red, { seg: 8 }).ball(0.08, 2.87, 7.5, -0.7, p.red);

  const { root, pieces } = assemble(mat, [[0.08, slab], [0.2, legs], [0.32, deck], [0.46, layers[0]!], [0.58, layers[1]!], [0.7, layers[2]!], [0.76, shaft]]);

  const lift = new Kit().box(0.44, 0.62, 0.44, 0, 0, 0, p.gold, { kind: "screen" }).box(0.5, 0.06, 0.5, 0, 0.62, 0, p.red).box(0.5, 0.06, 0.5, 0, -0.06, 0, p.red).build(mat);
  pieces[6]!.group.add(lift);

  return {
    root,
    pieces,
    animate: (t) => {
      const f = wrap(t / 11);
      const k = f < 0.5 ? smooth((f - 0.06) / 0.38) : 1 - smooth((f - 0.56) / 0.38);
      lift.position.set(2.87, 0.24 + k * 5.4, -0.7);
    },
  };
}

/* ------------------------------------------------- Company tower and crane */

/** Card positions on the web page that forms the tower's front, relative to the panel centre. */
const slots: readonly (readonly [number, number])[] = [[-0.72, 1.62], [0.72, 1.62], [-0.72, 0.62], [0.72, 0.62]];
const CARD = [1.28, 0.82] as const;

export function tower(mat: Materials): Building {
  const W = 3.5, H = 7.4, D = 2.5, front = D / 2;
  const slab = new Kit().box(6.4, 0.12, 5.6, 0.3, 0, 0.2, p.concrete, { r: 0.05 });
  const body = new Kit().box(W, H, D, 0, 0.12, 0, p.white, { r: 0.05 });
  body.box(W + 0.12, 0.62, D + 0.12, 0, 0.12, 0, p.indigo, { r: 0.04 });
  for (let f = 0; f < 10; f++) {
    body.windows(4, 1, 0.42, 0.4, 0.56, 1, W / 2 + 0.005, 0.95 + f * 0.64, 0, true);
    body.windows(4, 1, 0.42, 0.4, 0.56, 1, -W / 2 - 0.005, 0.95 + f * 0.64, 0, true);
    body.box(0.03, 0.06, D + 0.04, W / 2 + 0.01, 1.42 + f * 0.64, 0, p.sky);
  }
  const crown = new Kit().box(W - 0.5, 0.42, D - 0.5, 0, H + 0.12, 0, p.sky, { r: 0.04 }).box(1.0, 0.36, 0.8, -0.7, H + 0.54, -0.2, p.white, { r: 0.04 });

  // The front of the building is a web page: address bar, headline, picture, text, and four cards.
  const page = new Kit();
  page.box(3.28, 6.5, 0.1, 0, 0.86, front + 0.05, p.indigo, { r: 0.05 });
  page.box(3.12, 5.86, 0.06, 0, 0.94, front + 0.1, p.white, { kind: "screen" });
  page.box(3.12, 0.36, 0.06, 0, 6.88, front + 0.1, p.indigo);
  for (const [i, c] of [p.red, p.gold, p.leaf].entries()) page.cyl(0.075, 0.05, -1.36 + i * 0.22, 7.035, front + 0.14, c, { rx: Math.PI / 2, kind: "screen", seg: 16 });
  page.box(1.7, 0.17, 0.04, 0.35, 6.975, front + 0.13, p.white, { r: 0.02, kind: "screen" });
  page.box(1.75, 0.27, 0.05, -0.5, 6.32, front + 0.13, p.indigo).box(1.2, 0.27, 0.05, -0.775, 5.95, front + 0.13, p.indigo);
  page.box(0.62, 0.26, 0.07, 1.06, 6.14, front + 0.14, p.red, { r: 0.03, kind: "screen" });
  page.box(2.72, 1.25, 0.06, 0, 4.5, front + 0.13, p.cobalt, { kind: "screen" });
  page.prism([[-1.3, 0], [-0.6, 0.78], [-0.05, 0.22], [0.5, 0.94], [1.3, 0]], 0.03, 0, 4.52, front + 0.175, p.sky, { kind: "screen" });
  page.cyl(0.17, 0.03, 0.98, 5.25, front + 0.175, p.gold, { rx: Math.PI / 2, kind: "screen" });
  for (const [i, w] of [2.72, 2.72, 1.8].entries()) page.box(w, 0.09, 0.04, -(2.72 - w) / 2, 4.16 - i * 0.2, front + 0.13, p.sky, { kind: "screen" });
  page.box(2.72, 0.34, 0.05, 0, 1.06, front + 0.13, p.indigo);
  // Empty bays show where the crane still has to deliver.
  for (const [x, y] of slots) page.box(CARD[0], CARD[1], 0.02, x, y + 0.02, front + 0.125, p.concrete);

  // Tower crane standing beside the building, jib running parallel to the page.
  const mastX = 2.75, mastZ = front + 0.95, top = 9.35;
  const crane = new Kit().box(1.15, 0.26, 1.15, mastX, 0.12, mastZ, p.indigo, { r: 0.04 });
  const h = 0.21;
  for (const sx of [-h, h]) for (const sz of [-h, h]) crane.box(0.07, top - 0.38, 0.07, mastX + sx, 0.38, mastZ + sz, p.red);
  for (let i = 0; i < 15; i++) {
    const y0 = 0.5 + i * 0.59, y1 = y0 + 0.59, s = i % 2 ? 1 : -1;
    crane.bar([mastX - h * s, y0, mastZ + h], [mastX + h * s, y1, mastZ + h], 0.045, p.red).bar([mastX + h, y0, mastZ - h * s], [mastX + h, y1, mastZ + h * s], 0.045, p.red);
  }
  const jib = new Kit();
  jib.box(0.62, 0.3, 0.62, mastX, top, mastZ, p.indigo, { r: 0.03 }).box(0.5, 0.6, 0.46, mastX - 0.02, top - 0.56, mastZ + 0.5, p.white, { r: 0.05 }).box(0.4, 0.3, 0.03, mastX - 0.02, top - 0.36, mastZ + 0.735, p.glass, { kind: "glass" });
  const x0 = mastX, xL = -3.4, xR = mastX + 2.3, yb = top + 0.34, yt = yb + 0.42;
  for (const z of [-0.17, 0.17]) jib.bar([xL, yb, mastZ + z], [xR, yb, mastZ + z], 0.06, p.red);
  jib.bar([xL + 0.3, yt, mastZ], [x0, yt, mastZ], 0.06, p.red);
  for (let i = 0; i < 12; i++) {
    const a = xL + (i * (x0 - xL)) / 12, b = a + (x0 - xL) / 24, c = a + (x0 - xL) / 12;
    jib.bar([a, yb, mastZ + 0.17], [b, yt, mastZ], 0.04, p.red).bar([b, yt, mastZ], [c, yb, mastZ + 0.17], 0.04, p.red);
  }
  jib.bar([x0, yb, mastZ], [x0, top + 1.7, mastZ], 0.1, p.red).bar([x0, top + 1.7, mastZ], [xL + 1.6, yt, mastZ], 0.03, p.indigo).bar([x0, top + 1.7, mastZ], [xR - 0.4, yb, mastZ], 0.03, p.indigo);
  jib.box(0.7, 0.8, 0.5, xR - 0.45, yb - 0.72, mastZ, p.indigo, { r: 0.04 });

  // Cards waiting on the ground.
  const pile = new Kit();
  for (const [i, c] of [p.sky, p.white, p.red].entries()) pile.box(CARD[0], 0.12, CARD[1], 0.2 + i * 0.04, 0.12 + i * 0.13, front + 1.15, c, { r: 0.02, ry: i * 0.08 });
  tree(pile, -2.4, 1.9, 1.15);
  tree(pile, -2.45, 0.7, 0.9);

  const { root, pieces } = assemble(mat, [[0.02, slab], [0.24, body], [0.46, crown], [0.54, page], [0.38, crane], [0.66, jib], [0.74, pile]]);

  const colors = [p.red, p.cobalt, p.gold, p.leaf];
  const cards = colors.map((c, i) => {
    const k = new Kit().box(CARD[0], CARD[1], 0.09, 0, -CARD[1] / 2, 0, c, { r: 0.03, kind: "screen" });
    k.box(0.72, 0.09, 0.03, -0.18, 0.12, 0.05, p.white, { kind: "screen" }).box(0.46, 0.09, 0.03, -0.31, -0.08, 0.05, p.white, { kind: "screen" });
    if (i % 2) k.cyl(0.11, 0.03, 0.4, 0.12, 0.05, p.white, { rx: Math.PI / 2, kind: "screen" });
    const g = k.build(mat);
    pieces[3]!.group.add(g);
    return g;
  });
  const cable = new Kit().box(0.035, 1, 0.035, 0, -1, 0, p.indigo).build(mat);
  const hook = new Kit().box(0.3, 0.14, 0.2, 0, 0, 0, p.indigo, { r: 0.03 }).build(mat);
  const trolley = new Kit().box(0.42, 0.14, 0.46, 0, -0.1, 0, p.white, { r: 0.03 }).build(mat);
  pieces[5]!.group.add(cable, hook, trolley);

  const pickX = 0.24, pickY = 0.95;
  const CYCLE = 6.4;
  const animate: Animate = (t) => {
    const n = Math.floor(t / CYCLE);
    const f = t / CYCLE - n;
    const cur = n % 4;
    const [sx, sy] = slots[cur]!;
    const seat = front + 0.17;
    // Lift, travel at height, lower into the bay, press in, return.
    const up = smooth(f / 0.26), over = smooth((f - 0.18) / 0.26), down = smooth((f - 0.4) / 0.26), press = smooth((f - 0.64) / 0.08), back = smooth((f - 0.74) / 0.24);
    const cy = sy + 0.02 + CARD[1] / 2;
    const high = 7.7;
    const loadY = pickY + (high - pickY) * up + (cy - high) * down;
    const loadX = pickX + (sx - pickX) * over;
    cards.forEach((g, i) => {
      const [x, y] = slots[i]!;
      if (i === cur) {
        g.position.set(loadX, loadY, mastZ + (seat - mastZ) * press);
        g.scale.setScalar(1);
      } else {
        // Three bays stay filled; the one next in line empties just before its card arrives.
        const next = (cur + 1) % 4;
        const s = i === next ? 1 - smooth((f - 0.86) / 0.12) : 1;
        g.position.set(x, y + 0.02 + CARD[1] / 2, seat);
        g.scale.setScalar(Math.max(0.001, s));
      }
    });
    const hx = loadX + (pickX - loadX) * back;
    const hy = loadY + CARD[1] / 2 + 0.12 + (pickY + CARD[1] / 2 + 0.12 - loadY - CARD[1] / 2 - 0.12) * back + Math.sin(back * Math.PI) * (high - cy) * 0.9;
    trolley.position.set(hx, yb, mastZ);
    hook.position.set(hx, hy, mastZ);
    cable.position.set(hx, yb - 0.05, mastZ);
    cable.scale.y = Math.max(0.01, yb - 0.05 - hy - 0.1);
  };
  return { root, pieces, animate };
}

/* ----------------------------------------------------------------- Vehicles */

export function truck(mat: Materials, cab: string, load: string) {
  const k = new Kit().box(1.0, 0.5, 0.5, -0.18, 0.16, 0, load, { r: 0.04 }).box(0.36, 0.4, 0.48, 0.54, 0.16, 0, cab, { r: 0.06 });
  k.box(0.03, 0.18, 0.38, 0.72, 0.32, 0, p.glass, { kind: "glass" }).box(1.5, 0.07, 0.42, 0.02, 0.1, 0, p.indigo);
  for (const x of [-0.45, 0.02, 0.5]) for (const z of [-0.23, 0.23]) k.cyl(0.11, 0.08, x, 0.07, z, p.indigo, { rx: Math.PI / 2, seg: 14 });
  return k.build(mat);
}
