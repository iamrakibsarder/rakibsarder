import { useEffect, useMemo, useState } from "react";
import type { Project } from "../data/site";

type Cat = "all" | Project["category"];

const FILTERS: { id: Cat; label: string }[] = [
  { id: "all", label: "All" },
  { id: "webflow", label: "Webflow" },
  { id: "wordpress", label: "WordPress" },
  { id: "shopify", label: "Shopify" },
  { id: "wix", label: "Wix" },
];

const LABEL: Record<Project["category"], string> = {
  webflow: "Webflow",
  wordpress: "WordPress",
  shopify: "Shopify",
  wix: "Wix",
};

export default function WorkGrid({ projects, imgBase }: { projects: Project[]; imgBase: string }) {
  const [cat, setCat] = useState<Cat>("all");

  // Sync with URL hash (#webflow etc.), so links from the home page deep-link to a filter.
  useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1) as Cat;
      setCat(FILTERS.some((f) => f.id === h) ? h : "all");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const pick = (c: Cat) => {
    setCat(c);
    history.replaceState(null, "", `#${c}`);
  };

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projects.length };
    projects.forEach((p) => (c[p.category] = (c[p.category] || 0) + 1));
    return c;
  }, [projects]);

  const shown = cat === "all" ? projects : projects.filter((p) => p.category === cat);

  return (
    <>
      <div className="filters" role="toolbar" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button key={f.id} className="filter" aria-pressed={cat === f.id} onClick={() => pick(f.id)}>
            {f.label}
            <sup>{counts[f.id] ?? 0}</sup>
          </button>
        ))}
      </div>

      <div className="grid" key={cat}>
        {shown.map((p, i) => (
          <a
            key={p.title}
            href={p.url}
            target="_blank"
            rel="noopener"
            className="tile tile-enter"
           
            style={{ animationDelay: `${Math.min(i, 9) * 50}ms` }}
          >
            <div className="tile__img">
              <img src={imgBase + p.image} alt={`${p.title} website`} loading="lazy" />
            </div>
            <div className="tile__meta">
              <h3>{p.title}</h3>
              <span className="tag-chip">{LABEL[p.category]}</span>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
