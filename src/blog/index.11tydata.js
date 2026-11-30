export default {
  eleventyComputed: {
    title: (data) =>
      data.pagination && data.pagination.pageNumber > 0
        ? `Blog — strona ${data.pagination.pageNumber + 1}`
        : "Blog: analityka cyfrowa, GA4, GTM i ecommerce",
    description: (data) =>
      data.pagination && data.pagination.pageNumber > 0
        ? `${data.site.blog.description} Strona ${data.pagination.pageNumber + 1}.`
        : data.site.blog.description,
    // Pusta lista wpisów nie jest indeksowana (thin content).
    noindex: (data) => !(data.collections.posts && data.collections.posts.length),
    prevUrl: (data) => data.pagination && data.pagination.href && data.pagination.href.previous,
    nextUrl: (data) => data.pagination && data.pagination.href && data.pagination.href.next,
    jsonld: (data) => {
      const site = data.site;
      const url = site.url + (data.page.url || "/blog/");
      const items = (data.posts || []).map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: site.url + p.url,
        name: p.data.title,
      }));
      return {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Blog",
            "@id": site.url + "/blog/#blog",
            url: site.url + "/blog/",
            name: "Blog " + site.name,
            description: site.blog.description,
            inLanguage: "pl-PL",
            author: { "@type": "Person", "@id": site.url + "/#person", name: site.author.name },
            publisher: { "@type": "Organization", "@id": site.url + "/#organization", name: site.name, url: site.url + "/" },
          },
          {
            "@type": "CollectionPage",
            "@id": url + "#webpage",
            url,
            name: data.title,
            isPartOf: { "@id": site.url + "/blog/#blog" },
            mainEntity: { "@type": "ItemList", itemListElement: items },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: site.name, item: site.url + "/" },
              { "@type": "ListItem", position: 2, name: "Blog", item: site.url + "/blog/" },
            ],
          },
        ],
      };
    },
  },
};
