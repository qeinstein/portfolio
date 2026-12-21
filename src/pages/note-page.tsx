import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Link, useParams } from "react-router-dom";
import remarkGfm from "remark-gfm";

import { getNoteBySlug, getNoteMetaBySlug, type ResearchNote } from "@/lib/notes";
import { portfolio } from "@/lib/portfolio-data";
import { usePageMetadata } from "@/lib/seo";

function NoteNotFound() {
  usePageMetadata({
    title: `Note not found | ${portfolio.meta.name}`,
    description: "The requested note could not be found.",
    pathname: "/notes",
    robots: "noindex, nofollow",
  });

  return (
    <main id="main-content" className="page-content">
      <section className="intro-section page-heading">
        <h1>This note is not available.</h1>
        <div className="bio-copy">
          <p>The link may have moved, expired, or been mistyped.</p>
          <p><Link to="/">Back to the home page</Link></p>
        </div>
      </section>
    </main>
  );
}

export function NotePage() {
  const { slug } = useParams();
  const meta = getNoteMetaBySlug(slug);
  const [note, setNote] = useState<ResearchNote | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(meta));

  usePageMetadata(
    meta
      ? {
          title: `${meta.title} | ${portfolio.meta.name}`,
          description: meta.excerpt,
          pathname: `/notes/${meta.slug}`,
          type: "article",
          robots: meta.unlisted ? "noindex, nofollow" : undefined,
        }
      : {
          title: `Note not found | ${portfolio.meta.name}`,
          description: "The requested note could not be found.",
          pathname: "/notes",
          robots: "noindex, nofollow",
        }
  );

  useEffect(() => {
    let cancelled = false;

    if (!meta) {
      setNote(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    getNoteBySlug(slug)
      .then((loaded) => {
        if (!cancelled) {
          setNote(loaded ?? null);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [meta, slug]);

  if (!meta) {
    return <NoteNotFound />;
  }

  return (
    <main id="main-content" className="page-content">
      <article>
        <header className="intro-section page-heading">
          <p className="publication-kind">{meta.eyebrow} <span> / </span> {meta.date}</p>
          <h1>{meta.title}</h1>
          <p className="publication-authors">
            {portfolio.meta.name} · {meta.target} · {meta.status}
          </p>
        </header>

        <div className="note-prose">
          {isLoading || !note ? (
            <p>Loading note…</p>
          ) : (
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                table: ({ children }) => (
                  <div
                    className="note-table-wrap"
                    role="region"
                    aria-label="Scrollable data table"
                    tabIndex={0}
                  >
                    <table className="note-table">{children}</table>
                  </div>
                ),
                th: ({ children, style, ...rest }) => (
                  <th
                    {...rest}
                    style={style}
                    data-align={style?.textAlign ?? "left"}
                  >
                    {children}
                  </th>
                ),
                td: ({ children, style, ...rest }) => (
                  <td
                    {...rest}
                    style={style}
                    data-align={style?.textAlign ?? "left"}
                  >
                    {children}
                  </td>
                ),
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target={href?.startsWith("http") ? "_blank" : undefined}
                    rel={href?.startsWith("http") ? "noreferrer" : undefined}
                  >
                    {children}
                  </a>
                ),
              }}
            >
              {note.content}
            </ReactMarkdown>
          )}
        </div>

        <footer className="content-section note-footer">
          <p>
            Questions or compute support? Email me at{" "}
            <a href={`mailto:${portfolio.meta.email}`}>{portfolio.meta.email}</a>, or{" "}
            <Link to="/">see the rest of my work</Link>.
          </p>
        </footer>
      </article>
    </main>
  );
}

export default NotePage;
