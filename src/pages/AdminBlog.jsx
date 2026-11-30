import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  CalendarClock,
  FileText,
  Image as ImageIcon,
  Pencil,
  Plus,
  Save,
  Search,
  Send,
  Trash2,
} from "lucide-react";
import AdminHeader from "../components/AdminHeader";
import { Field, IconButton, ImageUpload, inputClass } from "../components/AdminUI";
import RichTextEditor from "../components/RichTextEditor";
import { assetUrl, authorApi, blogApi, categoryApi } from "../lib/api";
import { parseTags } from "../lib/textUtils";

// Blog cover images are shown wide on the blog page (cards, featured post and article header).
const BLOG_IMAGE_SIZE = {
  width: 1600,
  height: 900,
  minWidth: 1200,
  label: "16:9 landscape",
  note: "Keep important content in the middle: small cards crop the top and bottom a little.",
};

const TIME_ZONE = Intl.DateTimeFormat().resolvedOptions().timeZone || "your time zone";

// ================= DATE HELPERS =================

const pad = (n) => String(n).padStart(2, "0");
const localDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => localDate(new Date());

// "2026-11-20 04:30:00" (UTC, from the server) -> Date
const fromUtc = (value) => (value ? new Date(`${String(value).replace(" ", "T")}Z`) : null);

// Date -> "2026-11-20T10:00" for <input type="datetime-local">
const toLocalInput = (d) => (d ? `${localDate(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}` : "");

// A sensible default: tomorrow at 10:00.
const defaultScheduleTime = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  d.setHours(10, 0, 0, 0);
  return toLocalInput(d);
};

const formatDateTime = (d) =>
  d ? d.toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }) : "";

// Dates from the backend (YYYY-MM-DD, ISO, or "Oct 24, 2026") -> YYYY-MM-DD
const toDateInput = (value) => {
  if (!value) return today();
  const v = String(value);
  if (/^\d{4}-\d{2}-\d{2}/.test(v)) return v.substring(0, 10);
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? today() : localDate(d);
};

const formatDate = (value) => {
  if (!value) return "—";
  const [y, m, d] = toDateInput(value).split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
};

const makeSlug = (title) =>
  title
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Same rules as the server: split on commas, new lines or "#", spaces inside a tag removed.
const tagsFromInput = (text) => {
  const seen = new Set();
  return String(text || "")
    .split(/[,#\n]+/)
    .map((t) => t.replace(/[^\p{L}\p{M}\p{N}_-]/gu, ""))
    .filter((t) => t && t.length <= 40 && !seen.has(t.toLowerCase()) && seen.add(t.toLowerCase()))
    .slice(0, 20);
};

// ================= FORM =================

const emptyArticle = () => ({
  id: null,
  slug: "",
  title: "",
  category: "",
  author_profile_id: "",
  author: "",
  date: today(),
  description: "",
  content: "",
  tags: "",
  image: "",
  publishMode: "publish", // "draft" | "publish" | "schedule"
  scheduleAt: defaultScheduleTime(),
});

const toForm = (blog) => {
  const scheduled = blog.status === "scheduled";
  return {
    id: blog.id ?? null,
    slug: blog.slug || "",
    title: blog.title || "",
    category: blog.category || "",
    author_profile_id: blog.author_profile_id ? String(blog.author_profile_id) : "",
    author: blog.author || "",
    date: toDateInput(blog.publication_date || blog.published_at || blog.created_at),
    description: blog.description || blog.excerpt || "",
    content: blog.content || "",
    tags: parseTags(blog.tags).map((t) => `#${t}`).join(" "),
    image: blog.image || blog.cover_image || "",
    publishMode: scheduled ? "schedule" : blog.status === "draft" ? "draft" : "publish",
    scheduleAt: scheduled ? toLocalInput(fromUtc(blog.publish_at)) : defaultScheduleTime(),
  };
};

const STATUS_FILTERS = [
  { value: "all", label: "All" },
  { value: "published", label: "Published" },
  { value: "scheduled", label: "Scheduled" },
  { value: "draft", label: "Drafts" },
];

const STATUS_STYLES = {
  published: "bg-green-50 text-green-700",
  scheduled: "bg-sky-50 text-sky-700",
  draft: "bg-amber-50 text-amber-700",
};

// ================= PAGE =================

export default function AdminBlog() {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [form, setForm] = useState(emptyArticle);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [saving, setSaving] = useState(false);

  const editingId = form.id;

  const loadBlogs = () =>
    blogApi
      .adminList({ limit: 500 })
      .then((res) => setBlogs(Array.isArray(res.data) ? res.data : []))
      .catch((err) => alert(err.message || "Unable to load blogs."));
  const loadCategories = () => categoryApi.adminList().then((res) => setCategories(res.data || []));
  const loadAuthors = () => authorApi.adminList().then((res) => setAuthors(res.data || []));

  useEffect(() => {
    let active = true;
    Promise.all([blogApi.adminList({ limit: 500 }), categoryApi.adminList(), authorApi.adminList()])
      .then(([b, c, a]) => {
        if (!active) return;
        setBlogs(Array.isArray(b.data) ? b.data : []);
        setCategories(c.data || []);
        setAuthors(a.data || []);
      })
      .catch((err) => alert(err.message || "Unable to load the dashboard."));
    return () => {
      active = false;
    };
  }, []);

  const set = (field, value) =>
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "title" && prev.id === null) next.slug = makeSlug(value);
      // The date shown on the post follows the scheduled day.
      if (field === "scheduleAt" && value) next.date = value.slice(0, 10);
      if (field === "publishMode" && value === "schedule" && prev.scheduleAt) next.date = prev.scheduleAt.slice(0, 10);
      return next;
    });

  const resetForm = () => setForm(emptyArticle());

  // ---------- quick-add from the dropdowns ----------

  const handleCategoryChange = async (value) => {
    if (value !== "__new__") return set("category", value);
    const name = window.prompt("Name of the new category:");
    if (!name?.trim()) return;
    try {
      const res = await categoryApi.create(name.trim());
      await loadCategories();
      set("category", res.data.name);
    } catch (err) {
      alert(err.message || "Unable to add category.");
    }
  };

  const handleAuthorChange = async (value) => {
    if (value !== "__new__") return set("author_profile_id", value);
    const name = window.prompt("Author's full name (you can add a photo and bio later in the Authors tab):");
    if (!name?.trim()) return;
    try {
      const res = await authorApi.create({ name: name.trim() });
      await loadAuthors();
      set("author_profile_id", String(res.data.id));
    } catch (err) {
      alert(err.message || "Unable to add author.");
    }
  };

  // ---------- save ----------

  const handleSubmit = async (e) => {
    e.preventDefault();
    const mode = form.publishMode;

    if (!form.title.trim()) return alert("Please enter a blog title.");
    if (!form.category.trim()) return alert("Please choose a category.");
    if (mode !== "draft" && !form.content.trim()) return alert("Please write the blog content, or save it as a draft.");

    let publishAt = null;
    if (mode === "schedule") {
      const when = form.scheduleAt ? new Date(form.scheduleAt) : null;
      if (!when || Number.isNaN(when.getTime())) return alert("Please pick the date and time to publish.");
      if (when.getTime() < Date.now() + 60 * 1000) return alert("The scheduled time must be in the future. Choose a later time, or pick “Publish now”.");
      publishAt = when.toISOString();
    }

    const payload = {
      title: form.title.trim(),
      slug: form.slug || makeSlug(form.title),
      category: form.category,
      author_profile_id: form.author_profile_id || null,
      ...(form.author_profile_id ? {} : { author: form.author }),
      publication_date: form.date,
      description: form.description,
      content: form.content,
      tags: tagsFromInput(form.tags).join(","),
      image: form.image,
      status: mode === "schedule" ? "scheduled" : mode === "draft" ? "draft" : "published",
      publish_at: publishAt,
    };

    setSaving(true);
    try {
      const res = editingId !== null ? await blogApi.update(editingId, payload) : await blogApi.create(payload);
      const when = mode === "schedule" ? ` It will go live on ${formatDateTime(new Date(publishAt))}.` : "";
      alert((res.message || "Saved.") + when);
      await Promise.all([loadBlogs(), loadCategories(), loadAuthors()]);
      resetForm();
    } catch (err) {
      const details = err.fields ? "\n" + Object.values(err.fields).join("\n") : "";
      alert((err.message || "Unable to save blog.") + details);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = async (blog) => {
    try {
      const res = await blogApi.adminGet(blog.id);
      setForm(toForm(res.data));
      document.getElementById("create-article")?.scrollIntoView({ behavior: "smooth" });
    } catch (err) {
      alert(err.message || "Unable to load blog details.");
    }
  };

  const handleDelete = async (blog) => {
    if (!window.confirm(`Delete "${blog.title}"? This cannot be undone.`)) return;
    try {
      await blogApi.remove(blog.id);
      if (editingId === blog.id) resetForm();
      await Promise.all([loadBlogs(), loadCategories(), loadAuthors()]);
    } catch (err) {
      alert(err.message || "Unable to delete blog.");
    }
  };

  // ---------- list ----------

  const counts = useMemo(() => {
    const c = { all: blogs.length, published: 0, scheduled: 0, draft: 0 };
    blogs.forEach((b) => (c[b.status] = (c[b.status] || 0) + 1));
    return c;
  }, [blogs]);

  const visibleBlogs = blogs.filter((blog) => {
    if (statusFilter !== "all" && blog.status !== statusFilter) return false;
    const q = search.toLowerCase();
    return [blog.title, blog.author, blog.category, blog.description, blog.tags].some((v) => (v || "").toLowerCase().includes(q));
  });

  // The selected category may not be in the list (e.g. renamed elsewhere); keep it selectable.
  const categoryOptions = categories.map((c) => c.name);
  if (form.category && !categoryOptions.some((n) => n.toLowerCase() === form.category.toLowerCase())) categoryOptions.push(form.category);
  const selectedCategory = categoryOptions.find((n) => n.toLowerCase() === form.category.toLowerCase()) || "";

  const previewTags = tagsFromInput(form.tags);
  const submitLabel =
    form.publishMode === "draft" ? "Save Draft" : form.publishMode === "schedule" ? "Schedule Post" : editingId !== null ? "Update & Publish" : "Publish Now";
  const SubmitIcon = form.publishMode === "draft" ? Save : form.publishMode === "schedule" ? CalendarClock : Send;

  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-800">
      <AdminHeader />

      <main className="mx-auto max-w-7xl space-y-12 px-5 py-8 md:px-8 md:py-10">
        {/* ================= BLOG LIST ================= */}
        <section id="articles">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-semibold tracking-wider text-teal-700">CONTENT MANAGEMENT</p>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">Your Blogs</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Scheduled posts go live automatically at their time. Times are in {TIME_ZONE}.
              </p>
            </div>
            <a
              href="#create-article"
              onClick={resetForm}
              className="flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
            >
              <Plus size={18} />
              Create Blog
            </a>
          </div>

          <div className="mb-5 flex flex-col gap-3 lg:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5">
              <Search size={19} className="text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, author, category or hashtag..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </div>
            <div className="flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1">
              {STATUS_FILTERS.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setStatusFilter(f.value)}
                  className={`shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    statusFilter === f.value ? "bg-teal-700 text-white" : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {f.label} <span className="opacity-70">{counts[f.value] || 0}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {visibleBlogs.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[950px] text-left">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-5 py-4 font-semibold">Article</th>
                      <th className="px-5 py-4 font-semibold">Author</th>
                      <th className="px-5 py-4 font-semibold">Category</th>
                      <th className="px-5 py-4 font-semibold">Date</th>
                      <th className="px-5 py-4 font-semibold">Status</th>
                      <th className="px-5 py-4 text-right font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {visibleBlogs.map((blog) => (
                      <tr key={blog.id} className={`transition hover:bg-slate-50/70 ${editingId === blog.id ? "bg-teal-50/50" : ""}`}>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            {blog.image ? (
                              <img src={assetUrl(blog.image)} alt="" className="h-12 w-[86px] shrink-0 rounded-lg object-cover" />
                            ) : (
                              <div className="flex h-12 w-[86px] shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                                <ImageIcon size={20} />
                              </div>
                            )}
                            <div className="max-w-xs">
                              <p className="font-semibold text-slate-800">{blog.title || "Untitled"}</p>
                              <p className="mt-1 truncate text-xs text-slate-400">
                                {parseTags(blog.tags).length
                                  ? parseTags(blog.tags).map((t) => `#${t}`).join(" ")
                                  : blog.description || "No description"}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-sm text-slate-600">{blog.author || "—"}</td>
                        <td className="px-5 py-4">
                          <span className="inline-block rounded-full bg-teal-50 px-3 py-1.5 text-xs font-medium text-teal-800">
                            {blog.category || "Uncategorized"}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-sm text-slate-500">{formatDate(blog.publication_date || blog.created_at)}</td>
                        <td className="px-5 py-4">
                          <span className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${STATUS_STYLES[blog.status] || STATUS_STYLES.draft}`}>
                            {blog.status || "draft"}
                          </span>
                          {blog.status === "scheduled" && (
                            <p className="mt-1.5 whitespace-nowrap text-xs text-sky-700">{formatDateTime(fromUtc(blog.publish_at))}</p>
                          )}
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-2">
                            <IconButton label={`Edit ${blog.title}`} onClick={() => handleEdit(blog)}>
                              <Pencil size={16} />
                            </IconButton>
                            <IconButton label={`Delete ${blog.title}`} onClick={() => handleDelete(blog)} danger>
                              <Trash2 size={16} />
                            </IconButton>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="px-6 py-16 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  <BookOpen size={25} />
                </div>
                <h3 className="font-semibold text-slate-900">No articles to display</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  {search || statusFilter !== "all" ? "Nothing matches this filter." : "Create your first article with the editor below."}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* ================= EDITOR ================= */}
        <section id="create-article" className="scroll-mt-8">
          <div className="mb-6">
            <p className="mb-2 text-sm font-semibold tracking-wider text-teal-700">CONTENT EDITOR</p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              {editingId !== null ? "Edit Article" : "Create a New Article"}
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-7 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_35px_rgba(15,23,42,0.04)] md:p-9"
          >
            <Field label="Blog title" required>
              <input
                type="text"
                value={form.title}
                maxLength={255}
                onChange={(e) => set("title", e.target.value)}
                placeholder="Give your blog a compelling title"
                className={inputClass}
              />
            </Field>

            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Author" hint="Manage photos and bios in the Authors tab.">
                <select className={inputClass} value={form.author_profile_id} onChange={(e) => handleAuthorChange(e.target.value)}>
                  <option value="">{form.author && !form.author_profile_id ? `${form.author} (no profile)` : "— Choose an author —"}</option>
                  {authors.map((a) => (
                    <option key={a.id} value={String(a.id)}>
                      {a.name}
                    </option>
                  ))}
                  <option value="__new__">+ Add a new author…</option>
                </select>
              </Field>

              <Field label="Category" required hint="Manage and reorder categories in the Categories tab.">
                <select className={inputClass} value={selectedCategory} onChange={(e) => handleCategoryChange(e.target.value)}>
                  <option value="" disabled>
                    — Choose a category —
                  </option>
                  {categoryOptions.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                  <option value="__new__">+ Add a new category…</option>
                </select>
              </Field>
            </div>

            <Field label="Short description" hint="Shown on the blog page under the title, and at the top of the article.">
              <textarea
                rows={3}
                value={form.description}
                maxLength={1000}
                onChange={(e) => set("description", e.target.value)}
                placeholder="Write a short introduction to your blog..."
                className={`${inputClass} resize-y leading-6`}
              />
            </Field>

            <Field label="Blog content" required>
              <RichTextEditor value={form.content} onChange={(v) => set("content", v)} placeholder="Start writing your blog..." />
            </Field>

            <Field
              label="Hashtags"
              hint="Separate with spaces after #, or with commas. Shown under the article; visitors can click one to see every post with it."
            >
              <input
                type="text"
                value={form.tags}
                onChange={(e) => set("tags", e.target.value)}
                placeholder="#CriticalMinerals #UrbanMining #RareEarths"
                className={inputClass}
              />
              {previewTags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {previewTags.map((t) => (
                    <span key={t} className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
                      #{t}
                    </span>
                  ))}
                </div>
              )}
            </Field>

            <Field label="Cover image">
              <ImageUpload value={form.image} onChange={(v) => set("image", v)} upload={blogApi.uploadImage} size={BLOG_IMAGE_SIZE} />
            </Field>

            {/* ---------- publishing ---------- */}
            <div className="rounded-xl border border-slate-200 p-5">
              <p className="mb-4 text-sm font-semibold text-slate-800">Publishing</p>
              <div className="grid gap-3 md:grid-cols-3">
                {[
                  { value: "draft", icon: FileText, title: "Save as draft", text: "Only visible here in the dashboard." },
                  { value: "publish", icon: Send, title: "Publish now", text: "Goes live on the website straight away." },
                  { value: "schedule", icon: CalendarClock, title: "Schedule", text: "Goes live automatically at a future date and time." },
                ].map((opt) => (
                  <label
                    key={opt.value}
                    className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition ${
                      form.publishMode === opt.value ? "border-teal-600 bg-teal-50/60 ring-2 ring-teal-600/15" : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="publishMode"
                      value={opt.value}
                      checked={form.publishMode === opt.value}
                      onChange={() => set("publishMode", opt.value)}
                      className="sr-only"
                    />
                    <opt.icon size={20} className="mt-0.5 shrink-0 text-teal-700" />
                    <span>
                      <span className="block text-sm font-semibold text-slate-800">{opt.title}</span>
                      <span className="mt-0.5 block text-xs leading-5 text-slate-500">{opt.text}</span>
                    </span>
                  </label>
                ))}
              </div>

              <div className="mt-5 grid gap-6 md:grid-cols-2">
                {form.publishMode === "schedule" && (
                  <Field label="Publish on" required hint={`Your time zone: ${TIME_ZONE}.`}>
                    <input
                      type="datetime-local"
                      value={form.scheduleAt}
                      min={toLocalInput(new Date())}
                      onChange={(e) => set("scheduleAt", e.target.value)}
                      className={inputClass}
                    />
                  </Field>
                )}
                <Field label="Date shown on the post" hint="The date visitors see on the article.">
                  <input type="date" value={form.date} onChange={(e) => set("date", e.target.value)} className={inputClass} />
                </Field>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
              {editingId !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel Edit
                </button>
              )}
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 disabled:opacity-60"
              >
                <SubmitIcon size={17} />
                {saving ? "Saving…" : submitLabel}
              </button>
            </div>
          </form>
        </section>

        <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} Circulogy. Admin Dashboard.
        </footer>
      </main>
    </div>
  );
}
