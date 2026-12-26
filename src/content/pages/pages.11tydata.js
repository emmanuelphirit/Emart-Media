export default {
  layout: 'page.njk',
  eleventyComputed: {
    permalink: (data) => `/${data.page.fileSlug}/`,
    pageTitle: (data) => `${data.title} | Emart Digital Media`,
    pageDescription: (data) => data.description,
  },
};
