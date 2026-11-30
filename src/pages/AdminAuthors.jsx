import { useEffect, useState } from "react";
import { Pencil, Plus, Save, Trash2, UserRound } from "lucide-react";
import AdminHeader from "../components/AdminHeader";
import { Field, IconButton, ImageUpload, inputClass } from "../components/AdminUI";
import { assetUrl, authorApi } from "../lib/api";

const emptyAuthor = { name: "", role: "", bio: "", photo: "", linkedin_url: "" };

const AUTHOR_PHOTO_SIZE = {
  width: 400,
  height: 400,
  minWidth: 200,
  label: "square",
  note: "Shown as a circle, so keep the face in the centre.",
};

const toForm = (a) => ({
  name: a.name || "",
  role: a.role || "",
  bio: a.bio || "",
  photo: a.photo || "",
  linkedin_url: a.linkedin_url || "",
});

export default function AdminAuthors() {
  const [authors, setAuthors] = useState([]);
  const [form, setForm] = useState(emptyAuthor);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = () =>
    authorApi
      .adminList()
      .then((res) => setAuthors(Array.isArray(res.data) ? res.data : []))
      .catch((err) => alert(err.message || "Unable to load authors."));

  useEffect(() => {
    let active = true;
    authorApi
      .adminList()
      .then((res) => active && setAuthors(Array.isArray(res.data) ? res.data : []))
      .catch((err) => alert(err.message || "Unable to load authors."));
    return () => {
      active = false;
    };
  }, []);

  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const resetForm = () => {
    setForm(emptyAuthor);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      alert("Please enter the author's name.");
      return;
    }
    setSaving(true);
    try {
      if (editingId) await authorApi.update(editingId, form);
      else await authorApi.create(form);
      alert(editingId ? "Author updated." : "Author added.");
      resetForm();
      await load();
    } catch (err) {
      alert(err.message || "Unable to save author.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (author) => {
    setForm(toForm(author));
    setEditingId(author.id);
    document.getElementById("author-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleDelete = async (author) => {
    if (!window.confirm(`Delete the author "${author.name}"?`)) return;
    try {
      await authorApi.remove(author.id);
      if (editingId === author.id) resetForm();
      await load();
    } catch (err) {
      alert(err.message || "Unable to delete author.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-800">
      <AdminHeader />

      <main className="mx-auto max-w-5xl space-y-10 px-5 py-8 md:px-8 md:py-10">
        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-semibold tracking-wider text-teal-700">BLOG</p>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">Authors</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                Pick an author when writing a blog. Their photo, role and bio appear in an &ldquo;About the
                author&rdquo; box at the end of the article.
              </p>
            </div>
            <a
              href="#author-form"
              onClick={resetForm}
              className="flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
            >
              <Plus size={18} />
              Add Author
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {authors.length === 0 ? (
              <p className="px-6 py-12 text-center text-sm text-slate-500">No authors yet. Add your first one below.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {authors.map((a) => (
                  <li key={a.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                    {a.photo ? (
                      <img src={assetUrl(a.photo)} alt="" className="h-12 w-12 shrink-0 rounded-full object-cover" />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                        <UserRound size={22} />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-800">{a.name}</p>
                      <p className="truncate text-xs text-slate-400">
                        {a.role || "No role added"} · {a.post_count} post{Number(a.post_count) === 1 ? "" : "s"}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <IconButton label="Edit" onClick={() => handleEdit(a)}>
                        <Pencil size={16} />
                      </IconButton>
                      <IconButton
                        label={Number(a.post_count) ? "Change the author on their posts before deleting" : "Delete"}
                        onClick={() => handleDelete(a)}
                        disabled={Number(a.post_count) > 0}
                        danger
                      >
                        <Trash2 size={16} />
                      </IconButton>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section id="author-form" className="scroll-mt-8">
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            {editingId ? "Edit Author" : "Add a New Author"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid gap-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_35px_rgba(15,23,42,0.04)] md:grid-cols-[260px_1fr] md:p-9"
          >
            <Field label="Photo">
              <ImageUpload value={form.photo} onChange={(v) => set("photo", v)} upload={authorApi.uploadImage} size={AUTHOR_PHOTO_SIZE} round />
            </Field>

            <div className="space-y-5">
              <Field label="Name" required>
                <input className={inputClass} value={form.name} maxLength={255} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Abhishek Tiwari" />
              </Field>
              <Field label="Role / title">
                <input className={inputClass} value={form.role} maxLength={255} onChange={(e) => set("role", e.target.value)} placeholder="e.g. Co-Founder & COO, Circulogy" />
              </Field>
              <Field label="Short bio" hint="2–3 sentences shown under the article.">
                <textarea rows={4} className={inputClass} value={form.bio} maxLength={1500} onChange={(e) => set("bio", e.target.value)} />
              </Field>
              <Field label="LinkedIn profile (optional)">
                <input className={inputClass} value={form.linkedin_url} onChange={(e) => set("linkedin_url", e.target.value)} placeholder="https://www.linkedin.com/in/…" />
              </Field>

              <div className="flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
                {editingId && (
                  <button type="button" onClick={resetForm} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">
                    Cancel Edit
                  </button>
                )}
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 disabled:opacity-60"
                >
                  <Save size={17} />
                  {saving ? "Saving…" : editingId ? "Update Author" : "Add Author"}
                </button>
              </div>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
