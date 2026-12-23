import Link from "next/link";
import type { ReactNode } from "react";
import { PageHero } from "@/components/core/PageHero";
import { site } from "@/lib/site";

type LegalList = { items: string[]; ordered?: boolean };
type LegalTable = {
  columns: [string, string];
  rows: { label: string; lines: string[] }[];
};

/** A string is a paragraph. Text may use **bold**, victaman.com URLs and emails. */
export type LegalBlock = string | LegalList | LegalTable;

export type LegalSection = {
  heading: string;
  body: LegalBlock[];
};

const linkClass =
  "font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink";

const INLINE_RE =
  /(\*\*[^*]+\*\*|https:\/\/www\.victaman\.com(?:\/[a-z0-9-]*)*|[a-z0-9._-]+@victaman\.com)/g;

/** Render **bold**, link site URLs to their internal path, and link emails. */
function renderInline(text: string): ReactNode[] {
  return text.split(INLINE_RE).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith(site.url)) {
      return (
        <Link
          key={i}
          href={part.slice(site.url.length) || "/"}
          className={linkClass}
        >
          {part}
        </Link>
      );
    }
    if (/^[a-z0-9._-]+@victaman\.com$/.test(part)) {
      return (
        <a key={i} href={`mailto:${part}`} className={linkClass}>
          {part}
        </a>
      );
    }
    return part;
  });
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") {
    return (
      <p className="mt-3 leading-relaxed text-muted">{renderInline(block)}</p>
    );
  }

  if ("rows" in block) {
    return (
      <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-sand">
              {block.columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="px-3 py-3 font-semibold text-ink sm:px-5"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr
                key={row.label}
                className="border-b border-line align-top last:border-b-0"
              >
                <th
                  scope="row"
                  className="w-1/3 px-3 py-4 font-semibold text-ink sm:px-5"
                >
                  {row.label}
                </th>
                <td className="px-3 py-4 leading-relaxed text-muted sm:px-5">
                  {row.lines.map((line, i) => (
                    <span key={i} className="mt-2 block first:mt-0">
                      {renderInline(line)}
                    </span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  const List = block.ordered ? "ol" : "ul";
  return (
    <List
      className={`mt-3 space-y-2 pl-6 leading-relaxed text-muted ${
        block.ordered ? "list-decimal" : "list-disc"
      }`}
    >
      {block.items.map((item, i) => (
        <li key={i} className="pl-1">
          {renderInline(item)}
        </li>
      ))}
    </List>
  );
}

export function LegalPage({
  eyebrow,
  h1,
  lead,
  effectiveDate,
  sections,
}: {
  eyebrow: string;
  h1: string;
  lead: string;
  effectiveDate: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero
        variant="compact"
        tint="sky"
        eyebrow={eyebrow}
        h1={h1}
        lead={lead}
      />

      <article className="mx-auto max-w-3xl px-4 py-16 wrap-break-word sm:px-6">
        <p className="text-sm text-muted">Effective date: {effectiveDate}</p>

        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mt-10 text-2xl font-bold text-ink">
              {section.heading}
            </h2>
            {section.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </section>
        ))}

        <p className="mt-10 text-sm text-muted">
          {site.legalName} · CIN: {site.cin} · Bengaluru, India
        </p>
      </article>
    </>
  );
}
