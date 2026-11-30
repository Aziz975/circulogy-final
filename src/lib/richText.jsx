// Turns blog content written with simple marks into formatted text:
//   **bold**   *italic*   ## Heading   ### Smaller heading
//   - list item   1. numbered item   [link text](https://...)   #hashtag
// Builds React elements (never raw HTML), so content can't inject scripts.
// Plain text without marks displays exactly as before: blank line = new paragraph,
// single line break = line break.

const INLINE =
  /\*\*([^*\n]+?)\*\*|\*([^*\s\n](?:[^*\n]*?[^*\s\n])?)\*|\[([^\]\n]+)\]\(([^)\s]+)\)|(^|[\s(])#([\p{L}\p{M}\p{N}_-]*[\p{L}\p{M}][\p{L}\p{M}\p{N}_-]*)/gu;

const safeHref = (url) => (/^(https?:\/\/|mailto:|\/(?!\/))/i.test(url) ? url : null);

function renderInline(text, options, keyPrefix) {
  const out = [];
  let last = 0;
  let i = 0;
  INLINE.lastIndex = 0;
  for (const match of text.matchAll(INLINE)) {
    const [whole, bold, italic, linkText, linkUrl, hashLead, hashtag] = match;
    let start = match.index;
    if (hashtag !== undefined) start += hashLead.length; // keep the space before "#tag"
    if (start > last) out.push(text.slice(last, start));
    const key = `${keyPrefix}-${i++}`;

    if (bold !== undefined) {
      out.push(<strong key={key} className="font-bold text-[#193c38]">{renderInline(bold, options, key)}</strong>);
    } else if (italic !== undefined) {
      out.push(<em key={key}>{italic}</em>);
    } else if (linkText !== undefined) {
      const href = safeHref(linkUrl);
      out.push(
        href ? (
          <a key={key} href={href} target={href.startsWith("/") ? undefined : "_blank"} rel="noopener noreferrer" className="font-semibold text-[#079b96] underline underline-offset-2 hover:text-[#087f7d]">
            {linkText}
          </a>
        ) : (
          linkText
        )
      );
    } else if (hashtag !== undefined) {
      out.push(
        options.onHashtag ? (
          <button key={key} type="button" onClick={() => options.onHashtag(hashtag)} className="font-semibold text-[#079b96] hover:underline">
            #{hashtag}
          </button>
        ) : (
          <span key={key} className="font-semibold text-[#079b96]">#{hashtag}</span>
        )
      );
    }
    last = match.index + whole.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const HEADING = /^(#{2,3})\s+(.+)$/;
const BULLET = /^\s*[-*•]\s+(.+)$/;
const NUMBERED = /^\s*\d+[.)]\s+(.+)$/;

function renderBlock(block, options, key) {
  const lines = block.split("\n");
  const parts = [];
  let paragraph = [];
  let list = null; // { type: "ul" | "ol", items: [] }

  const flushParagraph = () => {
    if (!paragraph.length) return;
    const k = `${key}-p${parts.length}`;
    parts.push(
      <p key={k} className="mb-5 last:mb-0">
        {paragraph.map((line, j) => (
          <span key={j}>
            {j > 0 && <br />}
            {renderInline(line, options, `${k}-${j}`)}
          </span>
        ))}
      </p>
    );
    paragraph = [];
  };
  const flushList = () => {
    if (!list) return;
    const k = `${key}-l${parts.length}`;
    const Tag = list.type;
    parts.push(
      <Tag key={k} className={`mb-5 space-y-2 pl-6 last:mb-0 ${Tag === "ol" ? "list-decimal" : "list-disc"} marker:text-[#079b96]`}>
        {list.items.map((item, j) => (
          <li key={j}>{renderInline(item, options, `${k}-${j}`)}</li>
        ))}
      </Tag>
    );
    list = null;
  };

  for (const line of lines) {
    const heading = line.match(HEADING);
    const bullet = line.match(BULLET);
    const numbered = !bullet && line.match(NUMBERED);

    if (heading) {
      flushParagraph();
      flushList();
      const k = `${key}-h${parts.length}`;
      parts.push(
        heading[1].length === 2 ? (
          <h3 key={k} className="mb-3 mt-8 text-[22px] font-bold leading-tight tracking-[-0.03em] text-[#050607] first:mt-0 sm:text-[26px]">
            {renderInline(heading[2], options, k)}
          </h3>
        ) : (
          <h4 key={k} className="mb-2 mt-6 text-[18px] font-bold leading-tight text-[#193c38] first:mt-0 sm:text-[20px]">
            {renderInline(heading[2], options, k)}
          </h4>
        )
      );
    } else if (bullet || numbered) {
      flushParagraph();
      const type = bullet ? "ul" : "ol";
      if (list && list.type !== type) flushList();
      list ??= { type, items: [] };
      list.items.push((bullet || numbered)[1]);
    } else if (line.trim() === "") {
      flushParagraph();
      flushList();
    } else {
      flushList();
      paragraph.push(line);
    }
  }
  flushParagraph();
  flushList();
  return parts;
}

export function RichText({ text, onHashtag, className = "" }) {
  const blocks = String(text || "")
    .replace(/\r\n?/g, "\n")
    .trim()
    .split(/\n{2,}/);
  return (
    <div className={className}>
      {blocks.map((block, i) => renderBlock(block, { onHashtag }, `b${i}`))}
    </div>
  );
}
