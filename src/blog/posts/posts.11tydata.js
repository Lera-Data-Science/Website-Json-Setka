// Ustawienia wspólne dla wszystkich wpisów w src/blog/posts/.
// Adres wpisu = /blog/<nazwa-pliku-bez-.md>/ albo /blog/<slug>/, jeśli w front matter podano pole slug.
export default {
  layout: "layouts/post.njk",
  pageType: "blog_post",
  eleventyComputed: {
    permalink: (data) => {
      if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") return false;
      return `/blog/${data.slug || data.page.fileSlug}/`;
    },
    jsonld: (data) => {
      const site = data.site;
      const url = site.url + `/blog/${data.slug || data.page.fileSlug}/`;
      const image = new URL(data.ogImage || data.image || site.ogImage, site.url).href;
      const words = String(data.page.rawInput || "").replace(/[#>*_`\[\]()!-]/g, " ").split(/\s+/).filter(Boolean).length;
      const author = {
        "@type": "Person",
        "@id": site.url + "/#person",
        name: site.author.name,
        jobTitle: site.author.jobTitle,
        url: site.author.url,
        image: new URL(site.author.image, site.url).href,
        worksFor: { "@id": site.url + "/#organization" },
      };
      if (site.author.linkedin) author.sameAs = [site.author.linkedin];
      const iso = (d) => (d instanceof Date ? d : new Date(d)).toISOString();
      return {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BlogPosting",
            "@id": url + "#article",
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            headline: data.seoTitle || data.title,
            description: data.description,
            image: [image],
            datePublished: iso(data.page.date),
            dateModified: iso(data.updated || data.page.date),
            inLanguage: "pl-PL",
            keywords: (data.tags || []).join(", "),
            articleSection: (data.tags || [])[0],
            wordCount: words,
            author,
            publisher: {
              "@type": "Organization",
              "@id": site.url + "/#organization",
              name: site.name,
              url: site.url + "/",
              logo: { "@type": "ImageObject", url: site.url + "/favicon.svg" },
            },
            isPartOf: { "@type": "Blog", "@id": site.url + "/blog/#blog", name: "Blog " + site.name },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: site.name, item: site.url + "/" },
              { "@type": "ListItem", position: 2, name: "Blog", item: site.url + "/blog/" },
              { "@type": "ListItem", position: 3, name: data.title, item: url },
            ],
          },
        ],
      };
    },
  },
};
