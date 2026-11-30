import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import AdminHeader from "../components/AdminHeader";
import { settingsApi } from "../lib/api";
import { DEFAULT_FOOTER, SOCIAL_TYPES, loadSettings } from "../lib/siteSettings";

const MAX_COLUMNS = 3; // the footer layout has room for three link columns

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10";

const clone = (value) => JSON.parse(JSON.stringify(value));

export default function AdminFooter() {
  const [footer, setFooter] = useState(null);
  const [usingDefaults, setUsingDefaults] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    settingsApi
      .adminGet()
      .then((res) => {
        const saved = res.data?.footer;
        setUsingDefaults(!saved);
        setFooter(clone({ ...DEFAULT_FOOTER, ...(saved || {}) }));
      })
      .catch((err) => alert(err.message || "Unable to load footer settings."));
  }, []);

  if (!footer) {
    return (
      <div className="min-h-screen bg-[#f8faf9]">
        <AdminHeader />
        <p className="p-10 text-center text-sm text-slate-500">Loading…</p>
      </div>
    );
  }

  const set = (field, value) => setFooter((prev) => ({ ...prev, [field]: value }));

  // Small helpers for editing the nested lists immutably.
  const editSocial = (index, patch) =>
    set("social", footer.social.map((s, i) => (i === index ? { ...s, ...patch } : s)));
  const editColumn = (index, patch) =>
    set("columns", footer.columns.map((c, i) => (i === index ? { ...c, ...patch } : c)));
  const editLink = (col, index, patch) =>
    editColumn(col, { links: footer.columns[col].links.map((l, i) => (i === index ? { ...l, ...patch } : l)) });
  const moveLink = (col, index, step) => {
    const links = [...footer.columns[col].links];
    const to = index + step;
    if (to < 0 || to >= links.length) return;
    [links[index], links[to]] = [links[to], links[index]];
    editColumn(col, { links });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await settingsApi.save("footer", footer);
      setFooter(clone({ ...DEFAULT_FOOTER, ...res.data }));
      setUsingDefaults(false);
      loadSettings(true);
      alert("Footer saved. It is now live on the website.");
    } catch (err) {
      alert(err.message || "Unable to save footer.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm("Reset the footer to the original website content? Your changes will be lost.")) return;
    try {
      await settingsApi.reset("footer");
      setFooter(clone(DEFAULT_FOOTER));
      setUsingDefaults(true);
      loadSettings(true);
    } catch (err) {
      alert(err.message || "Unable to reset footer.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-800">
      <AdminHeader />

      <main className="mx-auto max-w-5xl px-5 py-8 md:px-8 md:py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold tracking-wider text-teal-700">SITE CONTENT</p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">Footer</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {usingDefaults
                ? "The website is showing the original footer. Edit anything below and save to change it."
                : "Changes appear on every page of the website as soon as you save."}
            </p>
          </div>
          {!usingDefaults && (
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              <RotateCcw size={16} />
              Reset to original
            </button>
          )}
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <Card title="Company & contact details">
            <Field label="Short description under the logo">
              <textarea rows={2} maxLength={300} className={inputClass} value={footer.tagline} onChange={(e) => set("tagline", e.target.value)} />
            </Field>
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Address">
                <textarea rows={2} maxLength={300} className={inputClass} value={footer.address} onChange={(e) => set("address", e.target.value)} />
              </Field>
              <Field label="Google Maps link for the address" hint="Optional. Opens when visitors click the address.">
                <input className={inputClass} value={footer.mapUrl} onChange={(e) => set("mapUrl", e.target.value)} placeholder="https://maps.google.com/?q=…" />
              </Field>
              <Field label="Email">
                <input type="email" maxLength={255} className={inputClass} value={footer.email} onChange={(e) => set("email", e.target.value)} />
              </Field>
              <Field label="Phone">
                <input maxLength={50} className={inputClass} value={footer.phone} onChange={(e) => set("phone", e.target.value)} />
              </Field>
            </div>
            <p className="text-xs text-slate-400">Leave address, email or phone empty to hide that line.</p>
          </Card>

          <Card title="Social media icons">
            {footer.social.map((s, i) => (
              <div key={i} className="flex flex-wrap gap-3 sm:flex-nowrap">
                <select
                  aria-label="Network"
                  className={`${inputClass} sm:w-44`}
                  value={s.type}
                  onChange={(e) => editSocial(i, { type: e.target.value })}
                >
                  {SOCIAL_TYPES.map((t) => (
                    <option key={t.type} value={t.type}>
                      {t.label}
                    </option>
                  ))}
                </select>
                <input
                  aria-label="Profile link"
                  className={inputClass}
                  value={s.url}
                  onChange={(e) => editSocial(i, { url: e.target.value })}
                  placeholder="https://…"
                />
                <RowButton label="Remove" danger onClick={() => set("social", footer.social.filter((_, j) => j !== i))}>
                  <Trash2 size={16} />
                </RowButton>
              </div>
            ))}
            <AddButton onClick={() => set("social", [...footer.social, { type: "linkedin", url: "" }])}>Add social icon</AddButton>
          </Card>

          {footer.columns.map((column, c) => (
            <Card
              key={c}
              title={`Link column ${c + 1}`}
              action={
                <button
                  type="button"
                  onClick={() => window.confirm(`Remove the "${column.title}" column?`) && set("columns", footer.columns.filter((_, j) => j !== c))}
                  className="text-sm font-semibold text-red-600 hover:text-red-700"
                >
                  Remove column
                </button>
              }
            >
              <Field label="Column heading">
                <input maxLength={60} className={inputClass} value={column.title} onChange={(e) => editColumn(c, { title: e.target.value })} />
              </Field>
              <div className="space-y-3">
                <p className="text-sm font-semibold text-slate-800">Links</p>
                {column.links.map((link, i) => (
                  <div key={i} className="flex flex-wrap gap-3 sm:flex-nowrap">
                    <input aria-label="Link text" maxLength={80} className={`${inputClass} sm:w-56`} value={link.label} onChange={(e) => editLink(c, i, { label: e.target.value })} placeholder="Text" />
                    <input aria-label="Link address" className={inputClass} value={link.url} onChange={(e) => editLink(c, i, { url: e.target.value })} placeholder="/about or https://…" />
                    <div className="flex gap-2">
                      <RowButton label="Move up" onClick={() => moveLink(c, i, -1)} disabled={i === 0}>
                        <ArrowUp size={16} />
                      </RowButton>
                      <RowButton label="Move down" onClick={() => moveLink(c, i, 1)} disabled={i === column.links.length - 1}>
                        <ArrowDown size={16} />
                      </RowButton>
                      <RowButton label="Remove" danger onClick={() => editColumn(c, { links: column.links.filter((_, j) => j !== i) })}>
                        <Trash2 size={16} />
                      </RowButton>
                    </div>
                  </div>
                ))}
                <AddButton onClick={() => editColumn(c, { links: [...column.links, { label: "", url: "/" }] })}>Add link</AddButton>
              </div>
            </Card>
          ))}
          {footer.columns.length < MAX_COLUMNS && (
            <AddButton onClick={() => set("columns", [...footer.columns, { title: "NEW COLUMN", links: [] }])}>Add link column</AddButton>
          )}

          <Card title="Bottom bar">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Copyright text">
                <input maxLength={200} className={inputClass} value={footer.copyright} onChange={(e) => set("copyright", e.target.value)} />
              </Field>
              <Field label="Slogan">
                <input maxLength={200} className={inputClass} value={footer.slogan} onChange={(e) => set("slogan", e.target.value)} />
              </Field>
            </div>
          </Card>

          <div className="sticky bottom-0 -mx-5 flex justify-end border-t border-slate-200 bg-[#f8faf9]/95 px-5 py-4 backdrop-blur md:mx-0 md:rounded-2xl md:border">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 disabled:opacity-60"
            >
              <Save size={17} />
              {saving ? "Saving…" : "Save footer"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

function Card({ title, action, children }) {
  return (
    <section className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_35px_rgba(15,23,42,0.04)] md:p-8">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        {action}
      </div>
      {children}
    </section>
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

function RowButton({ label, onClick, disabled, danger, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`shrink-0 rounded-lg border border-slate-200 bg-white p-3 text-slate-600 transition disabled:cursor-not-allowed disabled:opacity-30 ${
        danger ? "hover:border-red-200 hover:bg-red-50 hover:text-red-600" : "hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
      }`}
    >
      {children}
    </button>
  );
}

function AddButton({ onClick, children }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800">
      <Plus size={17} />
      {children}
    </button>
  );
}
