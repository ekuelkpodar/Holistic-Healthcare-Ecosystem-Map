import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Diagram } from "@/components/diagrams";
import { DIAGRAM_NAMES, type DiagramName } from "@/lib/diagram-names";

/**
 * Renders trusted-repo Markdown. react-markdown does not render raw HTML, so content cannot inject script.
 * Extensions: [[ref-id]] inline citations and {{diagram:name}} blocks.
 */
export function Markdown({ body, refNumbers }: { body: string; refNumbers?: Map<string, number> }) {
  const withCites = body.replace(/\s*\[\[(ref-[a-z0-9-]+)\]\]/g, (_m, id: string) => {
    const n = refNumbers?.get(id);
    return n ? `[\\[${n}\\]](#${id})` : "";
  });
  const parts = withCites.split(/^\{\{diagram:([a-z0-9-]+)\}\}\s*$/m);
  return (
    <div className="prose-atlas">
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          (DIAGRAM_NAMES as readonly string[]).includes(part) ? <Diagram key={i} name={part as DiagramName} /> : null
        ) : (
          <ReactMarkdown
            key={i}
            remarkPlugins={[remarkGfm]}
            components={{
              a({ href, children }) {
                const h = href ?? "";
                if (h.startsWith("#ref-")) return <a href={h} className="cite" aria-label={`Reference ${String(children)}`}>{children}</a>;
                if (h.startsWith("/") || h.startsWith("#")) return <Link href={h}>{children}</Link>;
                if (/^https?:\/\//.test(h)) return <a href={h} target="_blank" rel="noopener noreferrer nofollow">{children}</a>;
                return <span>{children}</span>;
              },
              h1: ({ children }) => <h3>{children}</h3>,
              h2: ({ children }) => <h3>{children}</h3>,
            }}
          >
            {part}
          </ReactMarkdown>
        ),
      )}
    </div>
  );
}
