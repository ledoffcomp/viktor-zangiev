export type TimelineTone = "charcoal" | "mat" | "bronze" | "tokyo" | "mountain";

export interface TimelineChapterMeta {
  id: string;
  index: string;
  yearDisplay: string;
  locationKey: string;
  assetHint: string;
  tone: TimelineTone;
  stats: string;
}

export const TIMELINE_CHAPTERS: TimelineChapterMeta[] = [
  {
    id: "origins",
    index: "01",
    yearDisplay: "1962–1982",
    locationKey: "origins",
    assetHint: "/media/timeline-01-ordzhonikidze.jpg",
    tone: "bronze",
    stats: "1981 WC · 1982 EC · 6× RSFSR",
  },
  {
    id: "tokyo",
    index: "02",
    yearDisplay: "1989",
    locationKey: "tokyo",
    assetHint: "/media/timeline-02-tokyo-dome.jpg",
    tone: "tokyo",
    stats: "22.02.1989 · NJPW · IWGP",
  },
  {
    id: "starrcade",
    index: "03",
    yearDisplay: "1990",
    locationKey: "starrcade",
    assetHint: "/media/timeline-03-starrcade-uwfi.jpg",
    tone: "mat",
    stats: "LUZHNIKI · STARRCADE · UWFi",
  },
  {
    id: "myth",
    index: "04",
    yearDisplay: "1991",
    locationKey: "myth",
    assetHint: "/media/timeline-04-icon.jpg",
    tone: "charcoal",
    stats: "PWI #71 · THE REAL RED CYCLONE",
  },
  {
    id: "return",
    index: "05",
    yearDisplay: "2022",
    locationKey: "return",
    assetHint: "/media/timeline-05-vladikavkaz-2022.jpg",
    tone: "mountain",
    stats: "SILHOUETTE · NFR 20 · MAY 2022",
  },
  {
    id: "today",
    index: "06",
    yearDisplay: "2025–2026",
    locationKey: "today",
    assetHint: "/media/timeline-06-mentor-today.jpg",
    tone: "bronze",
    stats: "600K+ X VIEWS · MENTORSHIP",
  },
];
