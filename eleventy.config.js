import { feedPlugin } from "@11ty/eleventy-plugin-rss";
import markdownItAnchor from "markdown-it-anchor";

const SITE_URL = "https://jsonsetka.com";

export default function (eleventyConfig) {
  // ---------- pliki strony głównej kopiowane bez zmian ----------
  eleventyConfig.addPassthroughCopy({ "index.html": "index.html" });
  eleventyConfig.addPassthroughCopy({ "favicon.ico": "favicon.ico" });
  eleventyConfig.addPassthroughCopy({ "favicon.svg": "favicon.svg" });
  eleventyConfig.addPassthroughCopy({ "robots.txt": "robots.txt" });
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/blog/img": "blog/img" });
  eleventyConfig.addPassthroughCopy({ "img": "img" });

  // ---------- markdown: kotwice nagłówków, lazy loading obrazów ----------
  eleventyConfig.amendLibrary("md", (md) => {
    md.set({ html: true, typographer: false });
    md.use(markdownItAnchor, {
      level: [2, 3],
      slugify: slugifyPl,
      permalink: markdownItAnchor.permalink.headerLink({ safariReaderFix: true }),
    });
    const defaultImage = md.renderer.rules.image;
    md.renderer.rules.image = (tokens, idx, options, env, self) => {
      tokens[idx].attrSet("loading", "lazy");
      tokens[idx].attrSet("decoding", "async");
      return defaultImage(tokens, idx, options, env, self);
    };
    const defaultLinkOpen =
      md.renderer.rules.link_open ||
      ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));
    md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
      const href = tokens[idx].attrGet("href") || "";
      if (/^https?:\/\//.test(href) && !href.startsWith(SITE_URL)) {
        tokens[idx].attrSet("target", "_blank");
        tokens[idx].attrSet("rel", "noopener");
      }
      return defaultLinkOpen(tokens, idx, options, env, self);
    };
  });

  // ---------- szkice nie trafiają do builda produkcyjnego ----------
  eleventyConfig.addPreprocessor("drafts", "md", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") return false;
  });

  // ---------- kolekcje (rosnąco wg daty; lista bloga odwraca kolejność) ----------
  eleventyConfig.addCollection("posts", (api) =>
    api
      .getFilteredByGlob("src/blog/posts/*.md")
      .filter((p) => !p.data.draft || process.env.ELEVENTY_RUN_MODE !== "build")
      .sort((a, b) => a.date - b.date)
  );

  // ---------- filtry ----------
  eleventyConfig.addFilter("toAbsUrl", (path) => new URL(path, SITE_URL).href);
  eleventyConfig.addFilter("isoDate", (d) => toDate(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("isoDateTime", (d) => toDate(d).toISOString());
  eleventyConfig.addFilter("plDate", (d) =>
    new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Warsaw" }).format(toDate(d))
  );
  eleventyConfig.addFilter("readingTime", (html) => {
    const words = String(html || "").replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  });
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v).replace(/</g, "\\u003c"));
  eleventyConfig.addFilter("related", (posts, page, tags, limit = 3) => {
    const own = new Set(tags || []);
    return posts
      .filter((p) => p.url !== page.url)
      .map((p) => ({ p, score: (p.data.tags || []).filter((t) => own.has(t)).length }))
      .sort((a, b) => b.score - a.score || b.p.date - a.p.date)
      .slice(0, limit)
      .map((x) => x.p);
  });
  eleventyConfig.addFilter("lastModified", (posts) => {
    if (!posts || !posts.length) return new Date();
    return posts.reduce((max, p) => {
      const d = toDate(p.data.updated || p.date);
      return d > max ? d : max;
    }, new Date(0));
  });

  // ---------- RSS / Atom ----------
  eleventyConfig.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/blog/feed.xml",
    collection: { name: "posts", limit: 20 },
    metadata: {
      language: "pl",
      title: "Blog json.setka",
      subtitle: "Analityka cyfrowa, GA4, GTM, ecommerce i UX/UI w praktyce.",
      base: SITE_URL + "/",
      author: { name: "json.setka" },
    },
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["md", "njk"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}

function toDate(d) {
  return d instanceof Date ? d : new Date(d);
}

function slugifyPl(s) {
  const map = { ą: "a", ć: "c", ę: "e", ł: "l", ń: "n", ó: "o", ś: "s", ź: "z", ż: "z" };
  return String(s)
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (c) => map[c])
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
