/**
 * Dynamically updates page SEO tags (title, description, canonical link).
 * @param {string} title - The document title
 * @param {string} description - The meta description content
 */
export function updateSEO(title, description) {
  if (title) {
    document.title = title
  }

  // Meta Description
  let descTag = document.querySelector('meta[name="description"]')
  if (!descTag) {
    descTag = document.createElement('meta')
    descTag.setAttribute('name', 'description')
    document.head.appendChild(descTag)
  }
  if (description) {
    descTag.setAttribute('content', description)
  }

  // Canonical Link
  let canonicalTag = document.querySelector('link[rel="canonical"]')
  if (!canonicalTag) {
    canonicalTag = document.createElement('link')
    canonicalTag.setAttribute('rel', 'canonical')
    document.head.appendChild(canonicalTag)
  }
  canonicalTag.setAttribute('href', window.location.href)
}
