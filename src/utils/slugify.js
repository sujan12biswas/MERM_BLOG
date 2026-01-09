/**
 * Converts a string into a URL-friendly slug
 * Example: "Hello World" → "hello-world"
 */
module.exports = (text) => {
  if (!text || typeof text !== 'string') {
    throw new Error('Slugify failed: title is missing or invalid');
  }

  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')       // spaces → hyphen
    .replace(/[^\w\-]+/g, '')   // remove non-word chars
    .replace(/\-\-+/g, '-');    // multiple hyphens → single
};
