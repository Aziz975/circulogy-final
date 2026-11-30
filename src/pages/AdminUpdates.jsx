import { useEffect, useState } from "react";
import { CalendarDays, Eye, EyeOff, Newspaper, Pencil, Plus, Save, Trash2 } from "lucide-react";
import AdminHeader from "../components/AdminHeader";
import { Field, IconButton, ImageUpload, inputClass } from "../components/AdminUI";
import { assetUrl, updatesApi } from "../lib/api";
import { formatRange, isUpcoming } from "../lib/updateDates";

const today = () => new Date().toISOString().slice(0, 10);

const emptyItem = (type) => ({
  type,
  title: "",
  summary: "",
  source: "",
  item_date: today(),
  end_date: "",
  location: "",
  link_url: "",
  link_label: "",
  image: "",
  is_published: true,
});

const toForm = (item) => ({
  type: item.type,
  title: item.title || "",
  summary: item.summary || "",
  source: item.source || "",
  item_date: item.item_date || today(),
  end_date: item.end_date || "",
  location: item.location || "",
  link_url: item.link_url || "",
  link_label: item.link_label || "",
  image: item.image || "",
  is_published: Boolean(item.is_published),
});

const IMAGE_SIZE = { width: 1200, height: 675, minWidth: 800, label: "16:9 landscape" };

const TABS = [
  { type: "news", label: "News & Press", icon: Newspaper, page: "/news-press" },
  { type: "event", label: "Events", icon: CalendarDays, page: "/events" },
];

export default function AdminUpdates() {
  const [items, setItems] = useState([]);
  const [type, setType] = useState("news");
  const [form, setForm] = useState(emptyItem("news"));
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = () =>
    updatesApi
      .adminList()
      .then((res) => setItems(Array.isArray(res.data) ? res.data : []))
      .catch((err) => alert(err.message || "Unable to load items."));

  useEffect(() => {
    let active = true;
    updatesApi
      .adminList()
      .then((res) => active && setItems(Array.isArray(res.data) ? res.data : []))
      .catch((err) => alert(err.message || "Unable to load items."));
    return () => {
      active = false;
    };
  }, []);

  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const switchType = (next) => {
    setType(next);
    setForm(emptyItem(next));
    setEditingId(null);
  };

  const resetForm = () => {
    setForm(emptyItem(type));
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3) return alert("Please enter a title.");
    if (!form.item_date) return alert("Please pick a date.");
    setSaving(true);
    try {
      if (editingId) await updatesApi.update(editingId, form);
      else await updatesApi.create(form);
      alert(form.is_published ? "Saved. It is now on the website." : "Saved as hidden.");
      resetForm();
      await load();
    } catch (err) {
      alert(err.message || "Unable to save.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item) => {
    setForm(toForm(item));
    setEditingId(item.id);
    document.getElementById("update-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.title}"?`)) return;
    try {
      await updatesApi.remove(item.id);
      if (editingId === item.id) resetForm();
      await load();
    } catch (err) {
      alert(err.message || "Unable to delete.");
    }
  };

  const togglePublished = async (item) => {
    try {
      await updatesApi.update(item.id, { is_published: !item.is_published });
      await load();
    } catch (err) {
      alert(err.message || "Unable to update.");
    }
  };

  const tab = TABS.find((t) => t.type === type);
  const list = items.filter((i) => i.type === type);
  const isEvent = type === "event";

  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-800">
      <AdminHeader />

      <main className="mx-auto max-w-6xl space-y-10 px-5 py-8 md:px-8 md:py-10">
        <section>
          <div className="mb-6">
            <p className="mb-2 text-sm font-semibold tracking-wider text-teal-700">COMPANY PAGES</p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">News & Events</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
              Items appear on the{" "}
              <a href="/news-press" target="_blank" rel="noreferrer" className="font-semibold text-teal-700 hover:underline">
                News & Press
              </a>{" "}
              and{" "}
              <a href="/events" target="_blank" rel="noreferrer" className="font-semibold text-teal-700 hover:underline">
                Events
              </a>{" "}
              pages. Events move to &ldquo;Past events&rdquo; automatically after their date.
            </p>
          </div>

          <div className="mb-5 flex gap-2">
            {TABS.map((t) => (
              <button
                key={t.type}
                type="button"
                onClick={() => switchType(t.type)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  t.type === type ? "bg-teal-700 text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <t.icon size={16} />
                {t.label}
                <span className="opacity-70">{items.filter((i) => i.type === t.type).length}</span>
              </button>
            ))}
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {list.length === 0 ? (
              <p className="px-6 py-12 text-center text-sm text-slate-500">Nothing here yet. Add the first one below.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {list.map((item) => (
                  <li key={item.id} className={`flex flex-wrap items-center gap-4 px-5 py-4 ${editingId === item.id ? "bg-teal-50/50" : ""}`}>
                    {item.image ? (
                      <img src={assetUrl(item.image)} alt="" className="h-12 w-20 shrink-0 rounded-lg object-cover" />
                    ) : (
                      <div className="flex h-12 w-20 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                        <tab.icon size={20} />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-slate-800">{item.title}</p>
                      <p className="truncate text-xs text-slate-400">
                        {formatRange(item.item_date, item.end_date)}
                        {item.source && ` · ${item.source}`}
                        {item.location && ` · ${item.location}`}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        !item.is_published ? "bg-slate-100 text-slate-600" : isEvent && !isUpcoming(item) ? "bg-amber-50 text-amber-700" : "bg-green-50 text-green-700"
                      }`}
                    >
                      {!item.is_published ? "Hidden" : isEvent ? (isUpcoming(item) ? "Upcoming" : "Past") : "Live"}
                    </span>
                    <div className="flex gap-2">
                      <IconButton label={item.is_published ? "Hide" : "Show"} onClick={() => togglePublished(item)}>
                        {item.is_published ? <EyeOff size={16} /> : <Eye size={16} />}
                      </IconButton>
                      <IconButton label="Edit" onClick={() => handleEdit(item)}>
                        <Pencil size={16} />
                      </IconButton>
                      <IconButton label="Delete" onClick={() => handleDelete(item)} danger>
                        <Trash2 size={16} />
                      </IconButton>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section id="update-form" className="scroll-mt-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              {editingId ? "Edit" : "Add"} {isEvent ? "event" : "news item"}
            </h2>
            {!editingId && (
              <span className="inline-flex items-center gap-1.5 text-sm text-slate-500">
                <Plus size={16} /> Shows on {tab.label}
              </span>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_35px_rgba(15,23,42,0.04)] md:p-9">
            <Field label={isEvent ? "Event name" : "Headline"} required>
              <input
                className={inputClass}
                value={form.title}
                maxLength={255}
                onChange={(e) => set("title", e.target.value)}
                placeholder={isEvent ? "e.g. India Critical Minerals Summit 2026" : "e.g. Circulogy signs MoU with the Government of Uttar Pradesh"}
              />
            </Field>

            <div className="grid gap-6 md:grid-cols-3">
              <Field label={isEvent ? "Start date" : "Date"} required>
                <input type="date" className={inputClass} value={form.item_date} onChange={(e) => set("item_date", e.target.value)} />
              </Field>
              {isEvent ? (
                <>
                  <Field label="End date" hint="Leave empty for a one-day event.">
                    <input type="date" className={inputClass} value={form.end_date} min={form.item_date} onChange={(e) => set("end_date", e.target.value)} />
                  </Field>
                  <Field label="Location">
                    <input className={inputClass} value={form.location} maxLength={255} onChange={(e) => set("location", e.target.value)} placeholder="e.g. Bharat Mandapam, New Delhi" />
                  </Field>
                </>
              ) : (
                <Field label="Publication / source" hint="e.g. The Economic Times. Leave empty for our own announcements.">
                  <input className={inputClass} value={form.source} maxLength={255} onChange={(e) => set("source", e.target.value)} />
                </Field>
              )}
            </div>

            <Field label="Short summary">
              <textarea rows={4} className={inputClass} value={form.summary} maxLength={2000} onChange={(e) => set("summary", e.target.value)} />
            </Field>

            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Link (optional)" hint={isEvent ? "Event or registration page." : "Link to the article or announcement."}>
                <input className={inputClass} value={form.link_url} onChange={(e) => set("link_url", e.target.value)} placeholder="https://…" />
              </Field>
              <Field label="Link text (optional)">
                <input
                  className={inputClass}
                  value={form.link_label}
                  maxLength={100}
                  onChange={(e) => set("link_label", e.target.value)}
                  placeholder={isEvent ? "Event details" : "Read more"}
                />
              </Field>
            </div>

            <Field label="Image (optional)">
              <ImageUpload value={form.image} onChange={(v) => set("image", v)} upload={updatesApi.uploadImage} size={IMAGE_SIZE} />
            </Field>

            <label className="flex items-center gap-3 text-sm font-semibold text-slate-800">
              <input type="checkbox" className="h-4 w-4 accent-teal-700" checked={form.is_published} onChange={(e) => set("is_published", e.target.checked)} />
              Show on the website
            </label>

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
                {saving ? "Saving…" : "Save"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
