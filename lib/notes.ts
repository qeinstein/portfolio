export type ResearchNoteMeta = {
  slug: string;
  title: string;
  eyebrow: string;
  date: string;
  target: string;
  status: string;
  excerpt: string;
  sourcePath: string;
  unlisted: boolean;
};

export type ResearchNote = ResearchNoteMeta & {
  content: string;
};

type MarkdownLoader = () => Promise<string>;

const noteLoaders = import.meta.glob("/content/notes/*.md", {
  query: "?raw",
  import: "default",
}) as Record<string, MarkdownLoader>;

function stripFrontmatter(raw: string) {
  return raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "").trim();
}

export const researchNotes: ResearchNoteMeta[] = [
  {
    slug: "portable-rl",
    title: "Offline Compilation of Portable RLVR Adapters Across Base Model Generations",
    eyebrow: "Research Note · Work in Progress",
    date: "December 2026",
    target: "ICML 2027 Target",
    status: "Unlisted · Private repo",
    excerpt:
      "Preliminary results and compute plan for compiling RLVR reasoning policy shifts offline into portable ~16 MB rank-1 adapters across base model generations.",
    sourcePath: "/content/notes/portable-rl.md",
    unlisted: true,
  },
];

export function getNoteMetaBySlug(slug: string | undefined) {
  return researchNotes.find((note) => note.slug === slug);
}

export async function getNoteBySlug(
  slug: string | undefined
): Promise<ResearchNote | undefined> {
  const meta = getNoteMetaBySlug(slug);

  if (!meta) {
    return undefined;
  }

  const load = noteLoaders[meta.sourcePath];

  if (!load) {
    throw new Error(`Missing note loader for ${meta.sourcePath}`);
  }

  const raw = await load();

  return {
    ...meta,
    content: stripFrontmatter(raw),
  };
}
