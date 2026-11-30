// Small building blocks shared by the admin pages.
import { useState } from "react";
import { AlertTriangle, CheckCircle2, Image as ImageIcon, Upload } from "lucide-react";
import { assetUrl } from "../lib/api";

export const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10";

export function Field({ label, hint, required, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-800">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-xs leading-5 text-slate-400">{hint}</p>}
    </div>
  );
}

export function IconButton({ label, onClick, disabled, danger, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`rounded-lg border border-slate-200 bg-white p-2.5 text-slate-600 transition disabled:cursor-not-allowed disabled:opacity-30 ${
        danger ? "hover:border-red-200 hover:bg-red-50 hover:text-red-600" : "hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
      }`}
    >
      {children}
    </button>
  );
}

/*
  Image upload box with a recommended size.
  size = { width, height, label }  e.g. { width: 1600, height: 900, label: "16:9 landscape" }
  After choosing a file it shows the image's real size and warns when it is too small
  or a very different shape (it would be cropped on the site).
*/
export function ImageUpload({ value, onChange, upload, size, round = false, removable = true }) {
  const [uploading, setUploading] = useState(false);
  const [actual, setActual] = useState(null); // { width, height }

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      alert("Please choose a PNG, JPG or WebP image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert("The image must be smaller than 5 MB.");
      return;
    }
    setUploading(true);
    try {
      const { path } = await upload(file);
      onChange(path);
    } catch (err) {
      alert(err.message || "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const check = actual && size ? checkSize(actual, size) : null;

  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-4">
      {value ? (
        <img
          src={assetUrl(value)}
          alt=""
          onLoad={(e) => setActual({ width: e.currentTarget.naturalWidth, height: e.currentTarget.naturalHeight })}
          className={`mb-3 border border-slate-200 object-cover ${round ? "h-28 w-28 rounded-full" : "max-h-64 w-full rounded-lg"}`}
          style={!round && size ? { aspectRatio: `${size.width} / ${size.height}` } : undefined}
        />
      ) : (
        <div className={`mb-3 flex items-center justify-center bg-white text-slate-400 ${round ? "h-28 w-28 rounded-full" : "h-32 rounded-lg"}`}>
          <ImageIcon size={28} strokeWidth={1.5} />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800">
          <Upload size={16} />
          {uploading ? "Uploading…" : value ? "Change image" : "Choose image"}
          <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={handleFile} disabled={uploading} />
        </label>
        {value && removable && (
          <button
            type="button"
            onClick={() => {
              onChange("");
              setActual(null);
            }}
            className="rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            Remove
          </button>
        )}
      </div>

      {size && (
        <p className="mt-3 text-xs leading-5 text-slate-500">
          <strong className="text-slate-700">
            Recommended: {size.width} × {size.height} px
          </strong>{" "}
          ({size.label}). PNG, JPG or WebP, up to 5 MB.
          {size.note && <> {size.note}</>}
        </p>
      )}
      {value && check && (
        <p className={`mt-2 flex items-start gap-1.5 text-xs leading-5 ${check.ok ? "text-green-700" : "text-amber-700"}`}>
          {check.ok ? <CheckCircle2 size={15} className="mt-0.5 shrink-0" /> : <AlertTriangle size={15} className="mt-0.5 shrink-0" />}
          <span>
            This image is {actual.width} × {actual.height} px. {check.message}
          </span>
        </p>
      )}
    </div>
  );
}

function checkSize(actual, size) {
  const want = size.width / size.height;
  const ratio = actual.width / actual.height;
  const minWidth = size.minWidth ?? Math.round(size.width * 0.75);
  if (actual.width < minWidth) {
    return { ok: false, message: `It may look blurry. Use at least ${minWidth} px wide.` };
  }
  if (Math.abs(ratio - want) / want > 0.15) {
    return { ok: false, message: `It's a different shape from ${size.label}, so the edges will be cropped on the site.` };
  }
  return { ok: true, message: "Good size." };
}
