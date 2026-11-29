import { Link } from "react-router-dom";
import { isExternal } from "./links";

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

  if (isExternal(href)) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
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
