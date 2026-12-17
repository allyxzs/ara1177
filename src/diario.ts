// diario.ts — core of ARA 1177 Neurodiversity Diary. Zero dependencies.
export interface Entry {
  date: string; mood: number; energy: number; sensory: number;
  sleep_hours: number; tags: string[];
}
export interface Summary {
  count: number; score: number; level: string;
  kpis: { key: string; value: string }[];
  items: { name: string; tag: string; value: number; detail: string }[];
  tips: string[];
  averages: { mood: number; energy: number; sensory: number; sleep: number };
  trend: number; topTags: string[]; bestDay: string; hardestDay: string;
}
export class DiaryError extends Error {}
const r2 = (x: number): number => Math.round(x * 100) / 100;

export function demoEntries(): Entry[] {
  return [
    { date: "2026-12-10", mood: 5, energy: 4, sensory: 8, sleep_hours: 6.0, tags: ["office", "noise"] },
    { date: "2026-12-11", mood: 6.5, energy: 6, sensory: 5, sleep_hours: 7.0, tags: ["home", "walk"] },
    { date: "2026-12-12", mood: 4.5, energy: 3, sensory: 9, sleep_hours: 5.5, tags: ["office", "meeting"] },
    { date: "2026-12-13", mood: 7, energy: 7, sensory: 3, sleep_hours: 8.0, tags: ["home", "drawing"] },
    { date: "2026-12-14", mood: 6, energy: 5, sensory: 6, sleep_hours: 7.0, tags: ["walk", "friends"] },
    { date: "2026-12-15", mood: 7.5, energy: 8, sensory: 4, sleep_hours: 7.5, tags: ["home", "drawing"] },
  ];
}
function validate(raw: unknown): Entry[] {
  const list = Array.isArray(raw) ? raw
    : (raw as { entries?: unknown })?.entries;
  if (!Array.isArray(list) || list.length === 0)
    throw new DiaryError("expected {entries:[...]} with at least one entry");
  return list.map((e, i) => {
    const o = e as Record<string, unknown>;
    if (typeof o.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(o.date))
      throw new DiaryError(`entry ${i}: date must be YYYY-MM-DD`);
    for (const k of ["mood", "energy", "sensory"] as const) {
      if (typeof o[k] !== "number" || (o[k] as number) < 0 || (o[k] as number) > 10)
        throw new DiaryError(`entry ${i}: ${k} must be 0-10`);
    }
    if (typeof o.sleep_hours !== "number" || o.sleep_hours < 0 || o.sleep_hours > 24)
      throw new DiaryError(`entry ${i}: sleep_hours must be 0-24`);
    const tags = Array.isArray(o.tags) ? o.tags.filter((t) => typeof t === "string") as string[] : [];
    return { date: o.date, mood: o.mood as number, energy: o.energy as number,
             sensory: o.sensory as number, sleep_hours: o.sleep_hours, tags };
  });
}
export function level(trend: number): string {
  return trend > 0.4 ? "rising" : trend < -0.4 ? "dipping" : "steady";
}
export function analyze(raw: unknown): Summary {
  const entries = validate(raw).slice().sort((a, b) => a.date.localeCompare(b.date));
  const avg = (f: (e: Entry) => number): number =>
    r2(entries.reduce((s, e) => s + f(e), 0) / entries.length);
  const averages = { mood: avg((e) => e.mood), energy: avg((e) => e.energy),
                     sensory: avg((e) => e.sensory), sleep: avg((e) => e.sleep_hours) };
  const half = Math.max(1, Math.floor(entries.length / 2));
  const moodAvg = (xs: Entry[]): number => xs.reduce((s, e) => s + e.mood, 0) / xs.length;
  const trend = r2(moodAvg(entries.slice(-half)) - moodAvg(entries.slice(0, half)));
  const score = Math.max(0, Math.min(100, Math.round(
    averages.mood * 6 + averages.energy * 2 + Math.min(averages.sleep, 9) * 2
    - Math.max(0, averages.sensory - 5) * 3)));
  const tagCount = new Map<string, number>();
  for (const e of entries) for (const t of e.tags) tagCount.set(t, (tagCount.get(t) ?? 0) + 1);
  const topTags = [...tagCount.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 3).map(([t]) => t);
  const byMood = entries.slice().sort((a, b) => b.mood - a.mood);
  const tips: string[] = [];
  if (averages.sleep < 7) tips.push("protect_sleep");
  if (entries.filter((e) => e.sensory >= 8).length >= 2) tips.push("sensory_pattern");
  if (byMood[0].mood >= 7) tips.push("note_good_days");
  if (entries.length < 14) tips.push("keep_logging");
  return {
    count: entries.length, score, level: level(trend),
    kpis: [{ key: "k_count", value: String(entries.length) },
           { key: "k_mood", value: averages.mood.toFixed(2) },
           { key: "k_sleep", value: averages.sleep.toFixed(2) }],
    items: entries.map((e) => ({
      name: e.date, tag: e.mood >= 6.5 ? "rising" : e.mood <= 5 ? "dipping" : "steady",
      value: e.mood,
      detail: `E${e.energy} S${e.sensory} ${e.sleep_hours}h ${e.tags.join(",")}`,
    })),
    tips, averages, trend, topTags,
    bestDay: byMood[0].date, hardestDay: byMood[byMood.length - 1].date,
  };
}
export function demoSummary(): Summary {
  return analyze({ entries: demoEntries() });
}
