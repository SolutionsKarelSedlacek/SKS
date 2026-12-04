export type StoryItem = {
  text?: string;
  name?: string;
  section?: string;
  image?: string;
  youtubeId?: string;
  sound?: string;
  bg?: boolean;
  // Show the whole image on wide screens instead of cropping it to fill them.
  wholeImage?: boolean;
  // Also keep the full width visible in narrower windows (e.g. half of an HD screen); phones excluded.
  wholeWidth?: boolean;
};
