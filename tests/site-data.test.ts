import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { academicProfile } from "../lib/academic-profile";
import { mediumPosts } from "../lib/blog-posts";
import { researchNotes } from "../lib/notes";
import { portfolio } from "../lib/portfolio-data";

describe("site data", () => {
  it("only references local images that exist", () => {
    const html = readFileSync("index.html", "utf8");
    const home = readFileSync("src/pages/home-page.tsx", "utf8");
    const images = [
      academicProfile.education.logo,
      ...mediumPosts.map((post) => post.image),
      ...portfolio.publications.flatMap((item) => item.preview ?? []),
      ...[...home.matchAll(/src="(\/[^"]+)"/g)].map((match) => match[1]),
      ...[...html.matchAll(/toheebogunade\.cv(\/[^"]+\.png)/g)].map((match) => match[1])
    ];

    expect(images.length).toBeGreaterThan(8);
    expect(images.filter((image) => !existsSync(`public${image}`))).toEqual([]);
  });

  it("uses https for every project and publication link", () => {
    const links = [
      ...portfolio.projects.flatMap((item) => [item.repo, ...(item.links ?? []).map((link) => link.href)]),
      ...portfolio.publications.flatMap((item) => [item.link, item.pdfLink ?? [], item.codeLink ?? []].flat())
    ];

    expect(links.filter((link) => !link.startsWith("https://"))).toEqual([]);
  });

  it("has a source file for every note and keeps unlisted notes out of page links", () => {
    const pages = ["src/pages/home-page.tsx", "src/pages/projects-page.tsx", "components/site-header.tsx", "components/site-footer.tsx"]
      .map((file) => readFileSync(file, "utf8"))
      .join("\n");

    for (const note of researchNotes) {
      expect(existsSync(`.${note.sourcePath}`)).toBe(true);
      if (note.unlisted) expect(pages).not.toContain(note.slug);
    }
  });
});
