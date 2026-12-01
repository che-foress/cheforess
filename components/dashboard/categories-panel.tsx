"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import type {
  CapabilityStatus,
  CategoryMaturity,
  ExpertiseCapability,
  ExpertiseCategory,
} from "@/lib/expertise-types";
import { cn } from "@/lib/utils";

const ICON_OPTIONS = [
  "layers",
  "server",
  "workflow",
  "sparkles",
  "code",
  "database",
  "cpu",
  "compass",
];

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function CategoriesPanel({
  categories,
  onChange,
}: {
  categories: ExpertiseCategory[];
  onChange: (next: ExpertiseCategory[]) => void;
}) {
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [newCatTitle, setNewCatTitle] = useState("");
  const [newCatTagline, setNewCatTagline] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");
  const [newCatIcon, setNewCatIcon] = useState("layers");
  const [newCatMaturity, setNewCatMaturity] =
    useState<CategoryMaturity>("production");

  // Capability form state keyed by categoryId
  const [addingCapFor, setAddingCapFor] = useState<string | null>(null);
  const [capTitle, setCapTitle] = useState("");
  const [capDesc, setCapDesc] = useState("");
  const [capStatus, setCapStatus] = useState<CapabilityStatus>("implemented");
  const [capDeliverables, setCapDeliverables] = useState("");
  const [editingCap, setEditingCap] = useState<{
    catId: string;
    capId: string;
  } | null>(null);

  const sorted = [...categories].sort((a, b) => a.order - b.order);

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatTitle.trim()) return;
    const nextOrder =
      sorted.length > 0 ? Math.max(...sorted.map((c) => c.order)) + 1 : 1;
    const created: ExpertiseCategory = {
      id: createId("cat"),
      title: newCatTitle.trim(),
      tagline: newCatTagline.trim() || "Practical software capability",
      description: newCatDesc.trim(),
      icon: newCatIcon,
      maturity: newCatMaturity,
      order: nextOrder,
      published: true,
      capabilities: [],
    };
    onChange([...categories, created]);
    setNewCatTitle("");
    setNewCatTagline("");
    setNewCatDesc("");
  };

  const updateCategory = (
    id: string,
    patch: Partial<ExpertiseCategory>
  ) => {
    onChange(categories.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const deleteCategory = (id: string) => {
    onChange(categories.filter((c) => c.id !== id));
  };

  const moveCategory = (id: string, dir: -1 | 1) => {
    const idx = sorted.findIndex((c) => c.id === id);
    const swapIdx = idx + dir;
    if (idx < 0 || swapIdx < 0 || swapIdx >= sorted.length) return;
    const updated = [...sorted];
    const [moved] = updated.splice(idx, 1);
    updated.splice(swapIdx, 0, moved);
    onChange(updated.map((c, i) => ({ ...c, order: i + 1 })));
  };

  const openAddCap = (catId: string) => {
    setEditingCap(null);
    setAddingCapFor(catId);
    setCapTitle("");
    setCapDesc("");
    setCapStatus("implemented");
    setCapDeliverables("");
  };

  const openEditCap = (catId: string, cap: ExpertiseCapability) => {
    setAddingCapFor(null);
    setEditingCap({ catId, capId: cap.id });
    setCapTitle(cap.title);
    setCapDesc(cap.description);
    setCapStatus(cap.status);
    setCapDeliverables(cap.deliverables.join(", "));
  };

  const saveCap = (catId: string) => {
    if (!capTitle.trim()) return;
    const deliverables = capDeliverables
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    onChange(
      categories.map((cat) => {
        if (cat.id !== catId) return cat;
        if (editingCap && editingCap.catId === catId) {
          return {
            ...cat,
            capabilities: cat.capabilities.map((cap) =>
              cap.id === editingCap.capId
                ? {
                    ...cap,
                    title: capTitle.trim(),
                    description: capDesc.trim(),
                    status: capStatus,
                    deliverables,
                  }
                : cap
            ),
          };
        }
        const nextCap: ExpertiseCapability = {
          id: createId("cap"),
          title: capTitle.trim(),
          description: capDesc.trim(),
          status: capStatus,
          deliverables,
          published: true,
        };
        return { ...cat, capabilities: [...cat.capabilities, nextCap] };
      })
    );

    setAddingCapFor(null);
    setEditingCap(null);
  };

  const toggleCapPublish = (catId: string, capId: string) => {
    onChange(
      categories.map((cat) =>
        cat.id === catId
          ? {
              ...cat,
              capabilities: cat.capabilities.map((cap) =>
                cap.id === capId ? { ...cap, published: !cap.published } : cap
              ),
            }
          : cat
      )
    );
  };

  const deleteCap = (catId: string, capId: string) => {
    onChange(
      categories.map((cat) =>
        cat.id === catId
          ? {
              ...cat,
              capabilities: cat.capabilities.filter((cap) => cap.id !== capId),
            }
          : cat
      )
    );
  };

  return (
    <div className="space-y-8">
      {/* Add Category Form */}
      <form
        onSubmit={handleAddCategory}
        className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 shadow-2xs"
      >
        <h3 className="font-display text-base font-bold text-zinc-950 mb-4">
          Add Expertise Category
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="Category title (e.g. Fullstack Web)"
            value={newCatTitle}
            onChange={(e) => setNewCatTitle(e.target.value)}
            required
            className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm text-zinc-900 focus:border-zinc-950 focus:outline-none"
          />
          <input
            type="text"
            placeholder="Short tagline"
            value={newCatTagline}
            onChange={(e) => setNewCatTagline(e.target.value)}
            className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm text-zinc-900 focus:border-zinc-950 focus:outline-none"
          />
          <select
            value={newCatIcon}
            onChange={(e) => setNewCatIcon(e.target.value)}
            className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm text-zinc-900 bg-white focus:border-zinc-950 focus:outline-none"
          >
            {ICON_OPTIONS.map((icon) => (
              <option key={icon} value={icon}>
                Icon: {icon}
              </option>
            ))}
          </select>
          <select
            value={newCatMaturity}
            onChange={(e) =>
              setNewCatMaturity(e.target.value as CategoryMaturity)
            }
            className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm text-zinc-900 bg-white focus:border-zinc-950 focus:outline-none"
          >
            <option value="production">Core Production Craft</option>
            <option value="applied">Applied in Projects</option>
            <option value="learning">Active Learning Track</option>
          </select>
        </div>
        <div className="mt-3 flex flex-col sm:flex-row gap-3">
          <textarea
            rows={2}
            placeholder="Category description..."
            value={newCatDesc}
            onChange={(e) => setNewCatDesc(e.target.value)}
            className="flex-1 rounded-xl border border-zinc-200 px-3.5 py-2 text-sm text-zinc-900 focus:border-zinc-950 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#f1204a] transition-colors cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </div>
      </form>

      {/* Existing Categories */}
      <div className="space-y-5">
        {sorted.map((cat, idx) => {
          const isEditingCat = editingCatId === cat.id;

          return (
            <div
              key={cat.id}
              className={cn(
                "rounded-2xl border bg-white p-5 sm:p-6 transition-opacity",
                cat.published
                  ? "border-zinc-200"
                  : "border-dashed border-zinc-300 opacity-75"
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  {isEditingCat ? (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={cat.title}
                          onChange={(e) =>
                            updateCategory(cat.id, { title: e.target.value })
                          }
                          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-semibold"
                        />
                        <input
                          type="text"
                          value={cat.tagline}
                          onChange={(e) =>
                            updateCategory(cat.id, { tagline: e.target.value })
                          }
                          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <select
                          value={cat.icon}
                          onChange={(e) =>
                            updateCategory(cat.id, { icon: e.target.value })
                          }
                          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm bg-white"
                        >
                          {ICON_OPTIONS.map((ic) => (
                            <option key={ic} value={ic}>
                              Icon: {ic}
                            </option>
                          ))}
                        </select>
                        <select
                          value={cat.maturity}
                          onChange={(e) =>
                            updateCategory(cat.id, {
                              maturity: e.target.value as CategoryMaturity,
                            })
                          }
                          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm bg-white"
                        >
                          <option value="production">Core Production Craft</option>
                          <option value="applied">Applied in Projects</option>
                          <option value="learning">Active Learning Track</option>
                        </select>
                      </div>
                      <textarea
                        rows={2}
                        value={cat.description}
                        onChange={(e) =>
                          updateCategory(cat.id, { description: e.target.value })
                        }
                        className="w-full rounded-lg border border-zinc-300 px-3 py-1.5 text-sm"
                      />
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-display text-lg font-bold text-zinc-950">
                          {cat.title}
                        </h4>
                        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-mono text-zinc-600">
                          {cat.maturity}
                        </span>
                        {!cat.published && (
                          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                            Unpublished
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-medium text-zinc-700 mt-1">
                        {cat.tagline}
                      </p>
                      <p className="text-xs text-zinc-500 mt-1">
                        {cat.description}
                      </p>
                    </>
                  )}
                </div>

                {/* Category Controls */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveCategory(cat.id, -1)}
                    disabled={idx === 0}
                    title="Move category up"
                    className="p-2 rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-50 disabled:opacity-35 cursor-pointer"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveCategory(cat.id, 1)}
                    disabled={idx === sorted.length - 1}
                    title="Move category down"
                    className="p-2 rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-50 disabled:opacity-35 cursor-pointer"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateCategory(cat.id, { published: !cat.published })
                    }
                    title={cat.published ? "Unpublish" : "Publish"}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer",
                      cat.published
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-zinc-200 bg-zinc-50 text-zinc-600"
                    )}
                  >
                    {cat.published ? (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Published</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Draft</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingCatId(isEditingCat ? null : cat.id)
                    }
                    className="p-2 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-50 cursor-pointer"
                    title={isEditingCat ? "Done editing" : "Edit category"}
                  >
                    {isEditingCat ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Pencil className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCategory(cat.id)}
                    className="p-2 rounded-lg border border-zinc-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    title="Delete category"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Capabilities Inside Category */}
              <div className="mt-5 pt-4 border-t border-zinc-100">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Capabilities ({cat.capabilities.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => openAddCap(cat.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-800 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Capability</span>
                  </button>
                </div>

                {/* Add / Edit Capability Form */}
                {(addingCapFor === cat.id || editingCap?.catId === cat.id) && (
                  <div className="mb-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-zinc-800">
                        {editingCap ? "Edit Capability" : "New Capability"}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setAddingCapFor(null);
                          setEditingCap(null);
                        }}
                        className="text-zinc-400 hover:text-zinc-700 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <input
                        type="text"
                        placeholder="Capability title"
                        value={capTitle}
                        onChange={(e) => setCapTitle(e.target.value)}
                        className="sm:col-span-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm"
                      />
                      <select
                        value={capStatus}
                        onChange={(e) =>
                          setCapStatus(e.target.value as CapabilityStatus)
                        }
                        className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm"
                      >
                        <option value="implemented">Implemented</option>
                        <option value="learning">Currently Learning</option>
                      </select>
                    </div>
                    <textarea
                      rows={2}
                      placeholder="Capability description..."
                      value={capDesc}
                      onChange={(e) => setCapDesc(e.target.value)}
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm"
                    />
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        placeholder="Deliverables (comma-separated)"
                        value={capDeliverables}
                        onChange={(e) => setCapDeliverables(e.target.value)}
                        className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => saveCap(cat.id)}
                        className="rounded-lg bg-zinc-950 px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#f1204a] cursor-pointer"
                      >
                        {editingCap ? "Save Capability" : "Add Capability"}
                      </button>
                    </div>
                  </div>
                )}

                <div className="space-y-2.5">
                  {cat.capabilities.map((cap) => (
                    <div
                      key={cap.id}
                      className={cn(
                        "flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border p-3.5",
                        cap.published
                          ? "border-zinc-200/80 bg-zinc-50/60"
                          : "border-dashed border-zinc-300 bg-zinc-50/30 opacity-70"
                      )}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-zinc-900">
                            {cap.title}
                          </span>
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[10px] font-mono font-semibold uppercase",
                              cap.status === "implemented"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-amber-50 text-amber-800 border border-amber-200"
                            )}
                          >
                            {cap.status === "implemented"
                              ? "Implemented"
                              : "Learning"}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-600 mt-1">
                          {cap.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleCapPublish(cat.id, cap.id)}
                          className="p-1.5 rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 cursor-pointer"
                          title={cap.published ? "Unpublish" : "Publish"}
                        >
                          {cap.published ? (
                            <Eye className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditCap(cat.id, cap)}
                          className="p-1.5 rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 cursor-pointer"
                          title="Edit capability"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteCap(cat.id, cap.id)}
                          className="p-1.5 rounded-lg border border-zinc-200 bg-white text-red-600 hover:bg-red-50 cursor-pointer"
                          title="Delete capability"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
