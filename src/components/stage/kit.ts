import {
  BoxGeometry,
  BufferAttribute,
  Color,
  ConeGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  IcosahedronGeometry,
  Matrix4,
  Mesh,
  Shape,
  type BufferGeometry,
  type Material,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** Paint used on the model. Workwear blues and white against the marigold ground, red for what moves or matters. */
export const paint = {
  white: "#ffffff",
  concrete: "#e6ebf6",
  sky: "#a8c8f7",
  cobalt: "#2f5fe3",
  indigo: "#182a66",
  red: "#e8432a",
  leaf: "#1f8f5f",
  leafDark: "#17734c",
  gold: "#ffd35c",
  glass: "#7fa6ea",
} as const;

export interface Materials {
  /** Painted surfaces: one material, colour per vertex, so a whole building is one draw call. */
  solid: Material;
  /** Window glass: lights up at night. */
  glass: Material;
  /** Screens: glow in their own colour at night. */
  screen: Material;
}
type Kind = keyof Materials;

interface Opts {
  kind?: Kind;
  /** Corner radius; 0 gives a plain box. */
  r?: number;
  ry?: number;
  rx?: number;
  rz?: number;
}

/**
 * Collects primitives and merges them into one mesh per material.
 * Coordinates: x right, z front, and y is the *bottom* of each primitive.
 */
export class Kit {
  private readonly lists: Record<Kind, BufferGeometry[]> = { solid: [], glass: [], screen: [] };

  private add(geometry: BufferGeometry, color: string, matrix: Matrix4, kind: Kind) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    for (const name of Object.keys(g.attributes)) if (name !== "position" && name !== "normal") g.deleteAttribute(name);
    g.applyMatrix4(matrix);
    const c = new Color(color);
    const n = g.getAttribute("position").count;
    const colors = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) colors.set([c.r, c.g, c.b], i * 3);
    g.setAttribute("color", new BufferAttribute(colors, 3));
    this.lists[kind].push(g);
    return this;
  }

  private static place(x: number, y: number, z: number, o: Opts) {
    const m = new Matrix4();
    if (o.ry) m.multiply(new Matrix4().makeRotationY(o.ry));
    if (o.rx) m.multiply(new Matrix4().makeRotationX(o.rx));
    if (o.rz) m.multiply(new Matrix4().makeRotationZ(o.rz));
    m.setPosition(x, y, z);
    return m;
  }

  box(w: number, h: number, d: number, x: number, y: number, z: number, color: string, o: Opts = {}) {
    const r = o.r ?? 0;
    const g = r > 0 ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2)) : new BoxGeometry(w, h, d);
    return this.add(g, color, Kit.place(x, y + h / 2, z, o), o.kind ?? "solid");
  }

  cyl(r: number, h: number, x: number, y: number, z: number, color: string, o: Opts & { r2?: number; seg?: number } = {}) {
    return this.add(new CylinderGeometry(o.r2 ?? r, r, h, o.seg ?? 20), color, Kit.place(x, y + h / 2, z, o), o.kind ?? "solid");
  }

  cone(r: number, h: number, x: number, y: number, z: number, color: string, o: Opts & { seg?: number } = {}) {
    return this.add(new ConeGeometry(r, h, o.seg ?? 16), color, Kit.place(x, y + h / 2, z, o), o.kind ?? "solid");
  }

  ball(r: number, x: number, y: number, z: number, color: string, detail = 2) {
    return this.add(new IcosahedronGeometry(r, detail), color, Kit.place(x, y, z, {}), "solid");
  }

  /** Extrudes a profile drawn in (across, up) along `depth`, centred on its length. `ry` turns the ridge. */
  prism(profile: readonly (readonly [number, number])[], depth: number, x: number, y: number, z: number, color: string, o: Opts = {}) {
    const shape = new Shape();
    profile.forEach(([px, py], i) => (i ? shape.lineTo(px, py) : shape.moveTo(px, py)));
    shape.closePath();
    const g = new ExtrudeGeometry(shape, { depth, bevelEnabled: false });
    g.translate(0, 0, -depth / 2);
    return this.add(g, color, Kit.place(x, y, z, o), o.kind ?? "solid");
  }

  /** Straight bar between two points: crane lattice, rails, cables. */
  bar(a: readonly [number, number, number], b: readonly [number, number, number], t: number, color: string) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const len = Math.hypot(dx, dy, dz);
    const m = new Matrix4()
      .makeTranslation((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2)
      .multiply(new Matrix4().makeRotationY(Math.atan2(dx, dz)))
      .multiply(new Matrix4().makeRotationX(-Math.asin(dy / len)));
    return this.add(new BoxGeometry(t, t, len), color, m, "solid");
  }

  /** A grid of windows on the front (+z) of a wall, or on its side when `ry` is a quarter turn. */
  windows(cols: number, rows: number, w: number, h: number, gapX: number, gapY: number, x: number, y: number, z: number, side = false) {
    for (let c = 0; c < cols; c++)
      for (let r = 0; r < rows; r++) {
        const off = (c - (cols - 1) / 2) * gapX;
        this.box(side ? 0.03 : w, h, side ? w : 0.03, side ? x : x + off, y + r * gapY, side ? z + off : z, paint.glass, { kind: "glass" });
      }
    return this;
  }

  build(materials: Materials, shadows = true): Group {
    const group = new Group();
    for (const kind of Object.keys(this.lists) as Kind[]) {
      const list = this.lists[kind];
      if (!list.length) continue;
      const merged = mergeGeometries(list, false);
      list.forEach((g) => g.dispose());
      const mesh = new Mesh(merged, materials[kind]);
      mesh.castShadow = shadows && kind === "solid";
      mesh.receiveShadow = kind === "solid";
      group.add(mesh);
    }
    return group;
  }
}
