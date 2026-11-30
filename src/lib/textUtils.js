// Plain text without the marks, for previews and search.
export const stripMarks = (text) =>
  String(text || "")
    .replace(/\*\*([^*\n]+?)\*\*/g, "$1")
    .replace(/\*([^*\n]+?)\*/g, "$1")
    .replace(/\[([^\]\n]+)\]\([^)\s]+\)/g, "$1")
    .replace(/^#{2,3}\s+/gm, "");

// "EV,CriticalMinerals" -> ["EV", "CriticalMinerals"]
export const parseTags = (tags) =>
  (Array.isArray(tags) ? tags : String(tags || "").split(","))
    .map((t) => String(t).trim().replace(/^#/, ""))
    .filter(Boolean);
