import type { TimelineTone } from "./timeline";

export interface PodcastItemMeta {
  id: string;
  index: string;
  year: string;
  url: string | null;
  assetHint: string;
  tone: TimelineTone;
  duration: string;
}

export const PODCAST_ITEMS: PodcastItemMeta[] = [
  {
    id: "disgusting",
    index: "01",
    year: "2020",
    url: "https://www.youtube.com/watch?v=S-F-V5wIhZk",
    assetHint: "/media/media-01-disgusting-men.jpg",
    tone: "tokyo",
    duration: "AUDIO · VIDEO",
  },
  {
    id: "svd",
    index: "02",
    year: "2022",
    url: "https://www.youtube.com/watch?v=D0NkRrihhqI",
    assetHint: "/media/media-02-svd-podcast.jpg",
    tone: "charcoal",
    duration: "PODCAST",
  },
  {
    id: "ushataika",
    index: "03",
    year: "2023",
    url: "https://www.youtube.com/watch?v=E8fWDwZqqfY",
    assetHint: "/media/media-03-ushataika.jpg",
    tone: "mat",
    duration: "INTERVIEW",
  },
  {
    id: "vs",
    index: "04",
    year: "2023",
    url: "https://www.youtube.com/watch?v=6I2M5pIBU-o",
    assetHint: "/media/media-04-vs-podcast.jpg",
    tone: "bronze",
    duration: "PODCAST",
  },
  {
    id: "gym",
    index: "05",
    year: "2022",
    url: "https://www.youtube.com/watch?v=FU2TRpEk3JQ",
    assetHint: "/media/media-05-gym-opening.jpg",
    tone: "mountain",
    duration: "REPORTAGE",
  },
];
