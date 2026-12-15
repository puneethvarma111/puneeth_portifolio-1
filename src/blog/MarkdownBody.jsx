import { parseInlines, parseMarkdown, stripMarkers, tableOfContents } from "./parseMarkdown";

function safeHref(href) {
  if (/^https?:\/\//i.test(href) || href.startsWith("#") || href.startsWith("/")) {
    return href;
  }
  return "#";
}

function Inline({ text }) {
  return parseInlines(text).map((node, index) => {
    if (node.type === "code") {
      return <code key={index}>{node.text}</code>;
    }
    if (node.type === "strong") {
      return <strong key={index}>{node.text}</strong>;
    }
    if (node.type === "link") {
      const href = safeHref(node.href);
      const external = /^https?:\/\//i.test(href);
      return (
        <a
          key={index}
          href={href}
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {node.text}
        </a>
      );
    }
    return <span key={index}>{node.text}</span>;
  });
}

function contentsLabel(text) {
  return stripMarkers(text).replace(/^\d+\.\s+/, "");
}

function imageSrc(src) {
  if (src.includes("wfh-choose-location")) {
    return `${import.meta.env.BASE_URL}assets/blog/wfh-choose-location-ios.png`;
  }
  return src;
}

const MarkdownBody = ({ source, slug }) => {
  const blocks = parseMarkdown(source);
  const toc = tableOfContents(blocks);

  return (
    <>
      <nav className="blog-toc" aria-label="Contents">
        <p>Contents</p>
        <ol>
          {toc.map((item) => (
            <li key={item.id}>
              <a href={`#/blog/${slug}/${item.id}`}>{contentsLabel(item.text)}</a>
              {item.children.length > 0 && (
                <ol>
                  {item.children.map((child) => (
                    <li key={child.id}>
                      <a href={`#/blog/${slug}/${child.id}`}>
                        {contentsLabel(child.text)}
                      </a>
                    </li>
                  ))}
                </ol>
              )}
            </li>
          ))}
        </ol>
      </nav>
      {blocks.map((block, index) => {
        if (block.type === "heading" && block.level === 1) return null;
        if (block.type === "heading") {
          const Tag = block.level === 2 ? "h2" : "h3";
          return (
            <Tag key={block.id} id={block.id}>
              <Inline text={block.text} />
            </Tag>
          );
        }
        if (block.type === "paragraph") {
          return (
            <p key={index}>
              <Inline text={block.text} />
            </p>
          );
        }
        if (block.type === "list") {
          const Tag = block.ordered ? "ol" : "ul";
          return (
            <Tag key={index}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <Inline text={item} />
                </li>
              ))}
            </Tag>
          );
        }
        if (block.type === "code") {
          return (
            <pre key={index} tabIndex={0} aria-label={block.lang ? `${block.lang} sample` : "Code sample"}>
              <code>{block.value}</code>
            </pre>
          );
        }
        if (block.type === "image") {
          return (
            <figure key={index}>
              <img
                src={imageSrc(block.src)}
                alt={block.alt}
                width={1284}
                height={2778}
                loading="lazy"
                className="blog-shot"
              />
            </figure>
          );
        }
        return null;
      })}
    </>
  );
};

export default MarkdownBody;
