import { Link } from "react-router-dom";

const isHttp = (href) =>
  href.startsWith("http://") || href.startsWith("https://");

const isMailto = (href) => href.startsWith("mailto:");

/**
 * Internal hashes/paths use React Router. http(s) opens a new tab.
 * mailto stays in-place so the mail client can take over.
 */
const ResourceLink = ({ href, className, children, ...props }) => {
  if (isMailto(href)) {
    return (
      <a href={href} className={className} {...props}>
        {children}
      </a>
    );
  }

  if (isHttp(href)) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={href} className={className} {...props}>
      {children}
    </Link>
  );
};

export default ResourceLink;
