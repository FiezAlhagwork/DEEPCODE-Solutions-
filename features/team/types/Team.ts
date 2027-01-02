import type { Messages } from "next-intl";

/** `key` resolves against the `team.members` message namespace. */
export type TeamMember = {
  key: keyof Messages["team"]["members"];
  image: string;
  /** The line over the person's panel, and the panel itself under the mouse. */
  color: string;
  /** The photo's size in its column. Below 1 for a photo cropped closer than
   *  the others, so that everyone looks the same size. */
  scale: number;
  /** The line of code that types itself. */
  code: string;
};

export type TeamLineupProps = {
  members: TeamMember[];
};
