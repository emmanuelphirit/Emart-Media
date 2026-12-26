export default {
  layout: 'project.njk',
  tags: [],
  eleventyComputed: {
    permalink: (data) => `/work/${data.page.fileSlug}/`,
    pageTitle: (data) => `${data.title} | Emart Digital Media`,
    pageDescription: (data) => data.summary,
  },
};
