import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Check, Pencil, Plus, Tags, Trash2, X } from "lucide-react";
import AdminHeader from "../components/AdminHeader";
import { IconButton, inputClass } from "../components/AdminUI";
import { categoryApi } from "../lib/api";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  const load = () =>
    categoryApi
      .adminList()
      .then((res) => setCategories(Array.isArray(res.data) ? res.data : []))
      .catch((err) => alert(err.message || "Unable to load categories."));

  useEffect(() => {
    let active = true;
    categoryApi
      .adminList()
      .then((res) => active && setCategories(Array.isArray(res.data) ? res.data : []))
      .catch((err) => alert(err.message || "Unable to load categories."));
    return () => {
      active = false;
    };
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    try {
      await categoryApi.create(newName.trim());
      setNewName("");
      await load();
    } catch (err) {
      alert(err.message || "Unable to add category.");
    }
  };

  const saveRename = async (category) => {
    const name = editName.trim();
    if (!name || name === category.name) {
      setEditingId(null);
      return;
    }
    if (category.post_count > 0 && !window.confirm(`Rename "${category.name}" to "${name}"? Its ${category.post_count} post(s) will move with it.`)) return;
    try {
      await categoryApi.update(category.id, { name });
      setEditingId(null);
      await load();
    } catch (err) {
      alert(err.message || "Unable to rename category.");
    }
  };

  const handleDelete = async (category) => {
    if (!window.confirm(`Delete the category "${category.name}"?`)) return;
    try {
      await categoryApi.remove(category.id);
      await load();
    } catch (err) {
      alert(err.message || "Unable to delete category.");
    }
  };

  // Swap with the neighbour, then save the new order for everything that moved.
  const move = async (index, step) => {
    const to = index + step;
    if (to < 0 || to >= categories.length) return;
    const reordered = [...categories];
    [reordered[index], reordered[to]] = [reordered[to], reordered[index]];
    try {
      await Promise.all(
        reordered.map((c, i) => (c.sort_order !== i ? categoryApi.update(c.id, { sort_order: i }) : null)).filter(Boolean)
      );
      await load();
    } catch (err) {
      alert(err.message || "Unable to reorder categories.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-800">
      <AdminHeader />

      <main className="mx-auto max-w-3xl space-y-8 px-5 py-8 md:px-8 md:py-10">
        <div>
          <p className="mb-2 text-sm font-semibold tracking-wider text-teal-700">BLOG</p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">Categories</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Categories appear as filter buttons on the blog page, in this order. A category only shows on the
            website once it has at least one published post.
          </p>
        </div>

        <form onSubmit={handleAdd} className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row">
          <input className={inputClass} value={newName} maxLength={100} onChange={(e) => setNewName(e.target.value)} placeholder="New category name, e.g. Battery Recycling" />
          <button type="submit" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800">
            <Plus size={17} />
            Add category
          </button>
        </form>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {categories.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-slate-500">
              <Tags className="mx-auto mb-3 text-teal-700" size={26} />
              No categories yet. Add your first one above.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {categories.map((c, i) => (
                <li key={c.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
                  {editingId === c.id ? (
                    <input
                      autoFocus
                      className={`${inputClass} flex-1 py-2`}
                      value={editName}
                      maxLength={100}
                      onChange={(e) => setEditName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") saveRename(c);
                        if (e.key === "Escape") setEditingId(null);
                      }}
                    />
                  ) : (
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-800">{c.name}</p>
                      <p className="text-xs text-slate-400">
                        {c.post_count} post{c.post_count === 1 ? "" : "s"}
                      </p>
                    </div>
                  )}
                  <div className="flex gap-2">
                    {editingId === c.id ? (
                      <>
                        <IconButton label="Save" onClick={() => saveRename(c)}>
                          <Check size={16} />
                        </IconButton>
                        <IconButton label="Cancel" onClick={() => setEditingId(null)}>
                          <X size={16} />
                        </IconButton>
                      </>
                    ) : (
                      <>
                        <IconButton label="Move up" onClick={() => move(i, -1)} disabled={i === 0}>
                          <ArrowUp size={16} />
                        </IconButton>
                        <IconButton label="Move down" onClick={() => move(i, 1)} disabled={i === categories.length - 1}>
                          <ArrowDown size={16} />
                        </IconButton>
                        <IconButton
                          label="Rename"
                          onClick={() => {
                            setEditingId(c.id);
                            setEditName(c.name);
                          }}
                        >
                          <Pencil size={16} />
                        </IconButton>
                        <IconButton
                          label={c.post_count ? "Move its posts to another category before deleting" : "Delete"}
                          onClick={() => handleDelete(c)}
                          disabled={c.post_count > 0}
                          danger
                        >
                          <Trash2 size={16} />
                        </IconButton>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
