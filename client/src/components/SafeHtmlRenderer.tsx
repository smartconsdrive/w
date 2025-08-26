import DOMPurify from 'dompurify';

interface SafeHtmlRendererProps {
  html: string;
  className?: string;
}

export function SafeHtmlRenderer({ html, className = "" }: SafeHtmlRendererProps) {
  // Configure DOMPurify to allow only safe tags and attributes
  const cleanHtml = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['a', 'strong', 'em', 'b', 'i', 'span'],
    ALLOWED_ATTR: ['href', 'rel', 'target'],
    ALLOW_DATA_ATTR: false
  });

  // Post-process the cleaned HTML to add proper attributes to external links
  const processedHtml = cleanHtml.replace(
    /<a\s+href="([^"]+)"[^>]*>/g,
    (match, href) => {
      // Check if it's an external link (starts with http/https)
      if (href.startsWith('http://') || href.startsWith('https://')) {
        return `<a href="${href}" target="_blank" rel="noopener nofollow">`;
      }
      // Internal links stay as they are
      return `<a href="${href}">`;
    }
  );

  return (
    <span 
      className={className}
      dangerouslySetInnerHTML={{ __html: processedHtml }}
    />
  );
}