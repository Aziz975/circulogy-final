import { useRef, useState } from "react";
import { Bold, Eye, Hash, Heading2, Heading3, Italic, Link2, List, ListOrdered, Pencil } from "lucide-react";
import { RichText } from "../lib/richText";

const TOOLS = [
  { id: "bold", label: "Bold (Ctrl/Cmd+B)", icon: Bold },
  { id: "italic", label: "Italic (Ctrl/Cmd+I)", icon: Italic },
  { id: "h2", label: "Heading", icon: Heading2 },
  { id: "h3", label: "Small heading", icon: Heading3 },
  { id: "ul", label: "Bullet list", icon: List },
  { id: "ol", label: "Numbered list", icon: ListOrdered },
  { id: "link", label: "Link (Ctrl/Cmd+K)", icon: Link2 },
  { id: "hashtag", label: "Hashtag", icon: Hash },
];

/*
  Blog content box with a formatting toolbar.
  Select text and press a button (or Ctrl/Cmd+B, Ctrl/Cmd+I). The text gets simple marks
  such as **bold** that the website shows as formatted text. "Preview" shows the result.
*/
export default function RichTextEditor({ value, onChange, rows = 16, placeholder }) {
  const ref = useRef(null);
  const [preview, setPreview] = useState(false);

  // Replace the selection, then re-select the edited part.
  const replaceSelection = (build) => {
    const el = ref.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const { text, selectFrom, selectTo } = build(value.slice(start, end), start, end);
    const next = value.slice(0, start) + text + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + selectFrom, start + selectTo);
    });
  };

  // **text** / *text*: wraps the selection, or removes the marks if it is already wrapped.
  const wrap = (mark, placeholderText) =>
    replaceSelection((selected) => {
      const inner = selected || placeholderText;
      if (selected.startsWith(mark) && selected.endsWith(mark) && selected.length > mark.length * 2) {
        const plain = selected.slice(mark.length, -mark.length);
        return { text: plain, selectFrom: 0, selectTo: plain.length };
      }
      // Keep spaces outside the marks ("**word **" would not display as bold).
      const lead = inner.match(/^\s*/)[0];
      const trail = inner.match(/\s*$/)[0];
      const core = inner.trim() || placeholderText;
      const text = `${lead}${mark}${core}${mark}${trail}`;
      return { text, selectFrom: lead.length + mark.length, selectTo: lead.length + mark.length + core.length };
    });

  // "## " / "- " / "1. " at the start of every selected line (toggles off when all lines have it).
  const prefixLines = (prefix, numbered = false) => {
    const el = ref.current;
    if (!el) return;
    const lineStart = value.lastIndexOf("\n", el.selectionStart - 1) + 1;
    const nextBreak = value.indexOf("\n", Math.max(el.selectionEnd - (el.selectionEnd > el.selectionStart ? 1 : 0), el.selectionStart));
    const lineEnd = nextBreak === -1 ? value.length : nextBreak;
    const lines = value.slice(lineStart, lineEnd).split("\n");
    const pattern = numbered ? /^\d+[.)]\s+/ : new RegExp(`^${prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`);
    const allHave = lines.every((l) => pattern.test(l));
    const updated = lines
      .map((l, i) => {
        const clean = l.replace(/^(#{2,3}\s+|[-*•]\s+|\d+[.)]\s+)/, "");
        if (allHave) return clean;
        return (numbered ? `${i + 1}. ` : prefix) + clean;
      })
      .join("\n");
    const next = value.slice(0, lineStart) + updated + value.slice(lineEnd);
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(lineStart, lineStart + updated.length);
    });
  };

  const addLink = () => {
    const url = window.prompt("Link address (https://… or a page on this site like /about):", "https://");
    if (!url || url === "https://") return;
    replaceSelection((selected) => {
      const label = selected.trim() || "link text";
      const text = `[${label}](${url.trim()})`;
      return { text, selectFrom: 1, selectTo: 1 + label.length };
    });
  };

  const addHashtag = () =>
    replaceSelection((selected) => {
      const tag = selected.trim().replace(/^#/, "").replace(/\s+/g, "") || "Hashtag";
      const text = `#${tag}`;
      return { text, selectFrom: 1, selectTo: text.length };
    });

  const handleKeyDown = (e) => {
    if (!(e.metaKey || e.ctrlKey)) return;
    const key = e.key.toLowerCase();
    if (key === "b") {
      e.preventDefault();
      wrap("**", "bold text");
    } else if (key === "i") {
      e.preventDefault();
      wrap("*", "italic text");
    } else if (key === "k") {
      e.preventDefault();
      addLink();
    }
  };

  const runTool = (id) => {
    if (id === "bold") wrap("**", "bold text");
    else if (id === "italic") wrap("*", "italic text");
    else if (id === "h2") prefixLines("## ");
    else if (id === "h3") prefixLines("### ");
    else if (id === "ul") prefixLines("- ");
    else if (id === "ol") prefixLines("", true);
    else if (id === "link") addLink();
    else if (id === "hashtag") addHashtag();
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white focus-within:border-teal-600 focus-within:ring-4 focus-within:ring-teal-600/10">
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 px-2 py-1.5">
        {TOOLS.map(({ id, label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            title={label}
            aria-label={label}
            disabled={preview}
            onMouseDown={(e) => e.preventDefault()} // keep the text selection
            onClick={() => runTool(id)}
            className="rounded-md p-2 text-slate-600 transition hover:bg-white hover:text-teal-700 disabled:opacity-30"
          >
            <Icon size={17} />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPreview((p) => !p)}
          className="ml-auto inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold text-teal-700 transition hover:bg-white"
        >
          {preview ? <Pencil size={15} /> : <Eye size={15} />}
          {preview ? "Edit" : "Preview"}
        </button>
      </div>

      {preview ? (
        <div className="max-h-[560px] min-h-[200px] overflow-y-auto px-5 py-4">
          {value.trim() ? (
            <RichText text={value} className="text-[15px] leading-[1.9] text-[#52645f]" />
          ) : (
            <p className="text-sm text-slate-400">Nothing to preview yet.</p>
          )}
        </div>
      ) : (
        <textarea
          ref={ref}
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="block w-full resize-y px-4 py-3.5 font-mono text-[13px] leading-7 text-slate-800 outline-none placeholder:font-sans placeholder:text-slate-400"
        />
      )}

      <p className="border-t border-slate-100 bg-slate-50 px-4 py-2 text-xs leading-5 text-slate-500">
        <code className="text-slate-700">**bold**</code> · <code className="text-slate-700">*italic*</code> ·{" "}
        <code className="text-slate-700">## Heading</code> · <code className="text-slate-700">- list</code> ·{" "}
        <code className="text-slate-700">[text](https://…)</code> · <code className="text-slate-700">#hashtag</code> · leave an
        empty line between paragraphs.
      </p>
    </div>
  );
}
