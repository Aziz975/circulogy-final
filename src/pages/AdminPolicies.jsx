import { useEffect, useState } from "react";
import { ExternalLink, RotateCcw, Save } from "lucide-react";
import AdminHeader from "../components/AdminHeader";
import { Field, inputClass } from "../components/AdminUI";
import RichTextEditor from "../components/RichTextEditor";
import { settingsApi } from "../lib/api";
import { DEFAULT_POLICIES, POLICY_ORDER } from "../lib/policyDefaults";

const pad = (n) => String(n).padStart(2, "0");
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export default function AdminPolicies() {
  const [saved, setSaved] = useState(null); // pages the admin has customised, by key
  const [active, setActive] = useState(POLICY_ORDER[0]);
  const [form, setForm] = useState(DEFAULT_POLICIES[POLICY_ORDER[0]]);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let alive = true;
    settingsApi
      .adminGet()
      .then((res) => {
        if (!alive) return;
        const policies = res.data?.policies || {};
        setSaved(policies);
        setForm({ ...DEFAULT_POLICIES[POLICY_ORDER[0]], ...(policies[POLICY_ORDER[0]] || {}) });
      })
      .catch((err) => alert(err.message || "Unable to load policies."));
    return () => {
      alive = false;
    };
  }, []);

  const open = (key) => {
    if (key === active) return;
    if (dirty && !window.confirm("You have unsaved changes on this page. Leave without saving?")) return;
    setActive(key);
    setForm({ ...DEFAULT_POLICIES[key], ...(saved?.[key] || {}) });
    setDirty(false);
  };

  const update = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
      // Editing the text moves "Last updated" to today (it can still be changed by hand).
      ...(field === "content" ? { updated: today() } : {}),
    }));
    setDirty(true);
  };

  const persist = async (next, message) => {
    setSaving(true);
    try {
      const res = await settingsApi.save("policies", next);
      setSaved(res.data || {});
      setDirty(false);
      alert(message);
    } catch (err) {
      alert(err.message || "Unable to save.");
    } finally {
      setSaving(false);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.content.trim()) {
      alert('The page text cannot be empty. Use "Reset to standard text" instead.');
      return;
    }
    persist({ ...saved, [active]: form }, `${form.title} saved. It is now live on the website.`);
  };

  const handleReset = () => {
    if (!window.confirm(`Replace "${form.title}" with the standard text? Your edits to this page will be lost.`)) return;
    const next = { ...saved };
    delete next[active];
    setForm(DEFAULT_POLICIES[active]);
    persist(next, `${DEFAULT_POLICIES[active].title} reset to the standard text.`);
  };

  const isCustom = Boolean(saved?.[active]);

  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-800">
      <AdminHeader />

      <main className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-10">
        <div className="mb-6">
          <p className="mb-2 text-sm font-semibold tracking-wider text-teal-700">SITE CONTENT</p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">Policies</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
            These pages are linked from the footer. Each one starts with standard text; edit it to match how Circulogy
            works and have it checked by your legal adviser.
          </p>
        </div>

        <div className="mb-6 flex gap-2 overflow-x-auto">
          {POLICY_ORDER.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => open(key)}
              className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                key === active ? "bg-teal-700 text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {saved?.[key]?.title || DEFAULT_POLICIES[key].title}
              {saved?.[key] && <span className="ml-2 text-xs opacity-75">edited</span>}
            </button>
          ))}
        </div>

        <form onSubmit={handleSave} className="space-y-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_35px_rgba(15,23,42,0.04)] md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">
              {isCustom ? "Showing your edited version." : "Showing the standard text."}{" "}
              <a href={`/policies/${active}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline">
                View page <ExternalLink size={14} />
              </a>
            </p>
            {isCustom && (
              <button
                type="button"
                onClick={handleReset}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Reset to standard text
              </button>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-[1fr_220px]">
            <Field label="Page title">
              <input className={inputClass} value={form.title} maxLength={120} onChange={(e) => update("title", e.target.value)} />
            </Field>
            <Field label="Last updated">
              <input type="date" className={inputClass} value={form.updated || ""} onChange={(e) => update("updated", e.target.value)} />
            </Field>
          </div>

          <Field label="Page text">
            <RichTextEditor value={form.content} onChange={(v) => update("content", v)} rows={24} />
          </Field>

          <div className="flex justify-end border-t border-slate-100 pt-6">
            <button
              type="submit"
              disabled={saving || saved === null}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 disabled:opacity-60"
            >
              <Save size={17} />
              {saving ? "Saving…" : "Save page"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
