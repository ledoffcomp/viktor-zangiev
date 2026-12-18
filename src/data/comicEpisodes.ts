import type { TimelineTone } from "./timeline";

export interface ComicEpisodeMeta {
  id: string;
  episode: string;
  year: string;
  assetHint: string;
  tone: TimelineTone;
}

export const COMIC_EPISODES: ComicEpisodeMeta[] = [
  {
    id: "ep1",
    episode: "EP. 01",
    year: "1974",
    assetHint: "/media/comic-01-school-mat.jpg",
    tone: "bronze",
  },
  {
    id: "ep2",
    episode: "EP. 02",
    year: "1989",
    assetHint: "/media/comic-02-tokyo-hall.jpg",
    tone: "tokyo",
  },
  {
    id: "ep3",
    episode: "EP. 03",
    year: "1990",
    assetHint: "/media/comic-03-thousand-posters.jpg",
    tone: "mat",
  },
  {
    id: "ep4",
    episode: "EP. 04",
    year: "1991",
    assetHint: "/media/comic-04-stolen-name.jpg",
    tone: "charcoal",
  },
  {
    id: "ep5",
    episode: "EP. 05",
    year: "2026",
    assetHint: "/media/comic-05-disciples.jpg",
    tone: "mountain",
  },
];
