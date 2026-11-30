import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Pencil,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import AdminHeader from "../components/AdminHeader";
import { assetUrl, bannerApi } from "../lib/api";

const PLACEMENTS = {
  top: "Top of home page (above the hero)",
  after_hero: "Below the hero section",
};

const emptyBanner = {
  title: "",
  subtitle: "",
  image: "",
  mobile_image: "",
  link_url: "",
  link_label: "",
  placement: "after_hero",
  is_active: true,
  starts_on: "",
  ends_on: "",
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10";

const toForm = (b) => ({
  title: b.title || "",
  subtitle: b.subtitle || "",
  image: b.image || "",
  mobile_image: b.mobile_image || "",
  link_url: b.link_url || "",
  link_label: b.link_label || "",
  placement: b.placement || "after_hero",
  is_active: Boolean(b.is_active),
  starts_on: b.starts_on || "",
  ends_on: b.ends_on || "",
});

const today = () => new Date().toISOString().slice(0, 10);

// Is the banner showing on the site right now?
const liveStatus = (b) => {
  if (!b.is_active) return { label: "Hidden", className: "bg-slate-100 text-slate-600" };
  if (b.starts_on && b.starts_on > today()) return { label: `Starts ${b.starts_on}`, className: "bg-amber-50 text-amber-700" };
  if (b.ends_on && b.ends_on < today()) return { label: "Ended", className: "bg-slate-100 text-slate-600" };
  return { label: "Live", className: "bg-green-50 text-green-700" };
};

function ImagePicker({ label, hint, value, onChange, required }) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      alert("Please select a PNG, JPG, or WebP image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      return;
    }
    setUploading(true);
    try {
      const { path } = await bannerApi.uploadImage(file);
      onChange(path);
    } catch (err) {
      alert(err.message || "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-800">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-4">
        {value ? (
          <img src={assetUrl(value)} alt="" className="mb-3 max-h-48 w-full rounded-lg border border-slate-200 object-cover" />
        ) : (
          <div className="mb-3 flex h-28 items-center justify-center rounded-lg bg-white text-slate-400">
            <ImageIcon size={28} strokeWidth={1.5} />
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800">
            <Upload size={16} />
            {uploading ? "Uploading…" : value ? "Change image" : "Choose image"}
            <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={handleFile} disabled={uploading} />
          </label>
          {value && !required && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
            >
              Remove
            </button>
          )}
        </div>
        <p className="mt-2 text-xs text-slate-500">{hint}</p>
      </div>
    </div>
  );
}

export default function AdminBanners() {
  const [banners, setBanners] = useState([]);
  const [form, setForm] = useState(emptyBanner);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const res = await bannerApi.adminList();
      setBanners(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      alert(err.message || "Unable to load banners.");
    }
  };

  useEffect(() => {
    let active = true;
    bannerApi
      .adminList()
      .then((res) => active && setBanners(Array.isArray(res.data) ? res.data : []))
      .catch((err) => alert(err.message || "Unable to load banners."));
    return () => {
      active = false;
    };
  }, []);

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const resetForm = () => {
    setForm(emptyBanner);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.image) {
      alert("Please upload a banner image.");
      return;
    }
    setSaving(true);
    try {
      if (editingId) await bannerApi.update(editingId, form);
      else await bannerApi.create(form);
      await load();
      resetForm();
      alert(editingId ? "Banner updated." : "Banner added.");
    } catch (err) {
      alert(err.message || "Unable to save banner.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (banner) => {
    setForm(toForm(banner));
    setEditingId(banner.id);
    document.getElementById("banner-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleDelete = async (banner) => {
    if (!window.confirm(`Delete the banner "${banner.title || "Untitled"}"?`)) return;
    try {
      await bannerApi.remove(banner.id);
      if (editingId === banner.id) resetForm();
      await load();
    } catch (err) {
      alert(err.message || "Unable to delete banner.");
    }
  };

  const toggleActive = async (banner) => {
    try {
      await bannerApi.update(banner.id, { is_active: !banner.is_active });
      await load();
    } catch (err) {
      alert(err.message || "Unable to update banner.");
    }
  };

  // Move a banner up/down within its placement, then save the new order.
  const move = async (banner, step) => {
    const group = banners.filter((b) => b.placement === banner.placement);
    const from = group.findIndex((b) => b.id === banner.id);
    const to = from + step;
    if (to < 0 || to >= group.length) return;
    const reordered = [...group];
    [reordered[from], reordered[to]] = [reordered[to], reordered[from]];
    try {
      await Promise.all(
        reordered
          .map((b, i) => ({ b, i }))
          .filter(({ b, i }) => b.sort_order !== i)
          .map(({ b, i }) => bannerApi.update(b.id, { sort_order: i }))
      );
      await load();
    } catch (err) {
      alert(err.message || "Unable to reorder banners.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-800">
      <AdminHeader />

      <main className="mx-auto max-w-7xl space-y-12 px-5 py-8 md:px-8 md:py-10">
        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-semibold tracking-wider text-teal-700">HOME PAGE</p>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">Banners</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                Banners appear as a slideshow on the home page. Hidden banners, and banners outside their start/end
                dates, are not shown to visitors.
              </p>
            </div>
            <a
              href="#banner-form"
              onClick={resetForm}
              className="flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
            >
              <Plus size={18} />
              Add Banner
            </a>
          </div>

          {Object.entries(PLACEMENTS).map(([placement, placementLabel]) => {
            const group = banners.filter((b) => b.placement === placement);
            return (
              <div key={placement} className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                  <h3 className="font-semibold text-slate-900">{placementLabel}</h3>
                  <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800">
                    {group.length} banner{group.length === 1 ? "" : "s"}
                  </span>
                </div>

                {group.length === 0 ? (
                  <p className="px-5 py-8 text-center text-sm text-slate-500">No banners here yet.</p>
                ) : (
                  <ul className="divide-y divide-slate-100">
                    {group.map((b, i) => {
                      const status = liveStatus(b);
                      return (
                        <li key={b.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                          <img src={assetUrl(b.image)} alt="" className="h-16 w-28 shrink-0 rounded-lg object-cover" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-semibold text-slate-800">{b.title || "Untitled banner"}</p>
                            <p className="mt-1 truncate text-xs text-slate-400">
                              {b.link_url ? `Links to ${b.link_url}` : "No link"}
                              {(b.starts_on || b.ends_on) && ` · ${b.starts_on || "…"} → ${b.ends_on || "…"}`}
                            </p>
                          </div>
                          <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${status.className}`}>{status.label}</span>
                          <div className="flex gap-2">
                            <IconButton label="Move up" onClick={() => move(b, -1)} disabled={i === 0}>
                              <ArrowUp size={16} />
                            </IconButton>
                            <IconButton label="Move down" onClick={() => move(b, 1)} disabled={i === group.length - 1}>
                              <ArrowDown size={16} />
                            </IconButton>
                            <IconButton label={b.is_active ? "Hide" : "Show"} onClick={() => toggleActive(b)}>
                              {b.is_active ? <EyeOff size={16} /> : <Eye size={16} />}
                            </IconButton>
                            <IconButton label="Edit" onClick={() => handleEdit(b)}>
                              <Pencil size={16} />
                            </IconButton>
                            <IconButton label="Delete" onClick={() => handleDelete(b)} danger>
                              <Trash2 size={16} />
                            </IconButton>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </section>

        <section id="banner-form" className="scroll-mt-8">
          <div className="mb-6">
            <p className="mb-2 text-sm font-semibold tracking-wider text-teal-700">BANNER EDITOR</p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              {editingId ? "Edit Banner" : "Add a New Banner"}
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_35px_rgba(15,23,42,0.04)] md:p-9"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <ImagePicker
                label="Banner image"
                hint="Wide image, about 1800 × 600 px. PNG, JPG or WebP, max 5 MB."
                value={form.image}
                onChange={(v) => update("image", v)}
                required
              />
              <ImagePicker
                label="Mobile image (optional)"
                hint="Shown on phones instead. About 1000 × 750 px."
                value={form.mobile_image}
                onChange={(v) => update("mobile_image", v)}
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Heading (optional)">
                <input className={inputClass} value={form.title} maxLength={255} onChange={(e) => update("title", e.target.value)} placeholder="e.g. Our Meerut refinery is coming" />
              </Field>
              <Field label="Where to show it">
                <select className={inputClass} value={form.placement} onChange={(e) => update("placement", e.target.value)}>
                  {Object.entries(PLACEMENTS).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Text below the heading (optional)">
              <textarea rows={2} className={inputClass} value={form.subtitle} maxLength={500} onChange={(e) => update("subtitle", e.target.value)} />
            </Field>

            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Link (optional)" hint="A page on this site like /about, or a full https:// address.">
                <input className={inputClass} value={form.link_url} onChange={(e) => update("link_url", e.target.value)} placeholder="/about" />
              </Field>
              <Field label="Button text (optional)" hint="Leave empty to make the whole banner clickable.">
                <input className={inputClass} value={form.link_label} maxLength={100} onChange={(e) => update("link_label", e.target.value)} placeholder="Learn more" />
              </Field>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <Field label="Show from (optional)">
                <input type="date" className={inputClass} value={form.starts_on} onChange={(e) => update("starts_on", e.target.value)} />
              </Field>
              <Field label="Show until (optional)">
                <input type="date" className={inputClass} value={form.ends_on} min={form.starts_on || undefined} onChange={(e) => update("ends_on", e.target.value)} />
              </Field>
              <label className="flex items-center gap-3 self-end rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800">
                <input type="checkbox" className="h-4 w-4 accent-teal-700" checked={form.is_active} onChange={(e) => update("is_active", e.target.checked)} />
                Visible on the website
              </label>
            </div>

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
                {saving ? "Saving…" : editingId ? "Update Banner" : "Add Banner"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

function Field({ label, hint, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-800">{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  );
}

function IconButton({ label, onClick, disabled, danger, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`rounded-lg border border-slate-200 p-2.5 text-slate-600 transition disabled:cursor-not-allowed disabled:opacity-30 ${
        danger ? "hover:border-red-200 hover:bg-red-50 hover:text-red-600" : "hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
      }`}
    >
      {children}
    </button>
  );
}
