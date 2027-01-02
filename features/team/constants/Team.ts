import type { TeamMember } from "../types/Team";

// Names and roles live in messages/<locale>.json under `team.members`. `code`
// is the same in both languages, so it is here.
export const teamMembers: TeamMember[] = [
  {
    key: "nawar",
    image: "/rgrrhrh.webp",
    color: "#8d22d3",
    scale: 1,
    code: "<Hero />",
  },
  {
    key: "abdulrahman",
    image: "/gegrgeg.webp",
    color: "#2c72e0",
    scale: 1,
    code: "POST /api 201",
  },
  {
    key: "fiez",
    image: "/egwegg4.webp",
    color: "#ffd24a",
    scale: 1,
    code: "app.launch()",
  },
  {
    key: "jeeda",
    image: "/eegweg.webp",
    color: "#e8415d",
    scale: 0.86,
    code: "logo.svg",
  },
];
