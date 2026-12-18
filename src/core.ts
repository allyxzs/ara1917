// Grilling and Fire Notebook core: minutes per side, pull temp, rest.

export interface GrillRequest {
  cut: string;
  thickness_cm: number;
  doneness: string;
  grill_temp_c: number;
  weight_g: number;
}

export interface Row { label: string; value: string; note: string; }

export interface GrillResult {
  headline: string;
  hero_pct: number;
  hero_label: string;
  kpi_values: string[];
  rows: Row[];
  chart: { label: string; value: number }[];
  minutes_per_side: number;
  total_min: number;
  pull_temp_c: number;
  target_temp_c: number;
  rest_min: number;
}

export function demoRequest(): GrillRequest {
  return { cut: "ribeye", thickness_cm: 3.2, doneness: "medium-rare", grill_temp_c: 260, weight_g: 380 };
}

const TARGET: Record<string, number> = {
  "rare": 50, "medium-rare": 55, "medium": 60, "medium-well": 65, "well": 71,
};
const FACTOR: Record<string, number> = {
  "rare": 0.8, "medium-rare": 0.95, "medium": 1.1, "medium-well": 1.28, "well": 1.5,
};

export function planGrill(req: GrillRequest): GrillResult {
  if (!req.cut) throw new Error("cut is required");
  if (!(req.thickness_cm > 0 && req.thickness_cm <= 12)) throw new Error("thickness_cm must be 0-12");
  if (!(req.doneness in TARGET)) throw new Error("doneness must be rare|medium-rare|medium|medium-well|well");
  if (!(req.grill_temp_c >= 120 && req.grill_temp_c <= 400)) throw new Error("grill_temp_c must be 120-400");
  if (!(req.weight_g > 0 && req.weight_g <= 5000)) throw new Error("weight_g must be 0-5000");
  const target = TARGET[req.doneness];
  const carryover = req.thickness_cm >= 3 ? 4 : 3;
  const pull = target - carryover;
  const perSide = Math.pow(req.thickness_cm, 1.6) * FACTOR[req.doneness] * (230 / req.grill_temp_c);
  const total = perSide * 2;
  const rest = Math.min(20, Math.max(5, req.weight_g / 45));
  const flipEvery = Math.max(1, Math.round(perSide / 2 * 10) / 10);
  const rows: Row[] = [
    { label: "Temper", value: "30-45 min out of the fridge", note: "Cold centre + hot grate = grey band. Pat dry, salt well." },
    { label: "Ember check", value: req.grill_temp_c + " °C grate", note: "Hand test: 2-3 seconds at grate height for searing heat." },
    { label: "Side A", value: perSide.toFixed(1) + " min", note: "Lay away from you, do not press. Flip every " + flipEvery + " min for even cooking." },
    { label: "Side B", value: perSide.toFixed(1) + " min", note: "Watch the edges: fat flare-ups get a move to the cool zone, not water." },
    { label: "Pull", value: pull + " °C internal", note: "Carryover adds ~" + carryover + " °C while resting, landing at " + target + " °C (" + req.doneness + ")." },
    { label: "Rest", value: rest.toFixed(0) + " min, tented", note: "Juices redistribute; slicing early spills them on the board." },
    { label: "Slice", value: "against the grain", note: "Ground meat 71 °C and poultry 74 °C are safety floors, not preferences." },
  ];
  return {
    headline: req.cut + " " + req.thickness_cm + " cm — " + req.doneness + " in " + total.toFixed(1) + " min + " + rest.toFixed(0) + " min rest",
    hero_pct: Math.min(100, req.grill_temp_c / 320 * 100),
    hero_label: "grate " + req.grill_temp_c + " °C · pull at " + pull + " °C · rest " + rest.toFixed(0) + " min",
    kpi_values: [perSide.toFixed(1) + " min", total.toFixed(1) + " min", pull + " °C", rest.toFixed(0) + " min"],
    rows,
    chart: [
      { label: "grate heat %", value: Math.min(100, req.grill_temp_c / 320 * 100) },
      { label: "thickness score", value: Math.min(100, req.thickness_cm / 6 * 100) },
      { label: "doneness score", value: (target - 45) / 30 * 100 },
      { label: "rest score", value: rest / 20 * 100 },
    ],
    minutes_per_side: perSide,
    total_min: total,
    pull_temp_c: pull,
    target_temp_c: target,
    rest_min: rest,
  };
}
