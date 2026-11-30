export interface StudioNoteIssue {
  issue: string;
  title: string;
  description: string;
  publishedAt: string;
  href: string;
  cover: string;
  coverWidth: number;
  coverHeight: number;
}

// Add each published issue here; its existing permanent URL remains unchanged.
export const studioNoteIssues: StudioNoteIssue[] = [
  {
    issue: "02",
    title: "Inside the machine: how OPC Issue 02 got built",
    description:
      "A 173-second studio release rendered in code: five client windows, six bots, a 5,000-template meme index, six versions and the rules they left behind.",
    publishedAt: "2026-11-30",
    href: "/studio-notes/opc-issue-02-build",
    cover: "/studio-notes/opc-02/cover.webp",
    coverWidth: 1672,
    coverHeight: 941,
  },
  {
    issue: "01",
    title: "been building, forgot to write about it",
    description:
      "A few months of MCH, client work and the things still held together with WIP.",
    publishedAt: "2026-09-15",
    href: "/studio-notes-september-2026",
    cover: "/studio-notes/01-cover.webp",
    coverWidth: 1672,
    coverHeight: 941,
  },
];
