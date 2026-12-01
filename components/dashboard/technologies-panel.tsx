"use client";

import { useState } from "react";
import {
  Check,
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import type {
  CapabilityStatus,
  TechCategoryItem,
  TechnologyItem,
} from "@/lib/expertise-types";
import { BUILTIN_LOGOS, TechLogoDisplay } from "@/lib/tech-logo-registry";
import { cn } from "@/lib/utils";

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function TechnologiesPanel({
  techCategories,
  technologies,
  onChangeCategories,
  onChangeTechnologies,
}: {
  techCategories: TechCategoryItem[];
  technologies: TechnologyItem[];
  onChangeCategories: (next: TechCategoryItem[]) => void;
  onChangeTechnologies: (next: TechnologyItem[]) => void;
}) {
  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");

  // Add / Edit technology state
  const [editingTechId, setEditingTechId] = useState<string | null>(null);
  const [techName, setTechName] = useState("");
  const [techCategoryId, setTechCategoryId] = useState(
    techCategories[0]?.id ?? ""
  );
  const [techDesc, setTechDesc] = useState("");
  const [techStatus, setTechStatus] = useState<CapabilityStatus>("implemented");
  const [logoType, setLogoType] = useState<"builtin" | "uploaded">("builtin");
  const [logoKey, setLogoKey] = useState("typescript");
  const [logoUrl, setLogoUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const sortedCategories = [...techCategories].sort((a, b) => a.order - b.order);

  const handleAddTechCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const nextOrder =
      sortedCategories.length > 0
        ? Math.max(...sortedCategories.map((c) => c.order)) + 1
        : 1;
    const created: TechCategoryItem = {
      id: createId("tech-cat"),
      name: newCatName.trim(),
      description: newCatDesc.trim(),
      order: nextOrder,
      published: true,
    };
    onChangeCategories([...techCategories, created]);
    if (!techCategoryId) setTechCategoryId(created.id);
    setNewCatName("");
    setNewCatDesc("");
  };

  const toggleCategoryPublish = (id: string) => {
    onChangeCategories(
      techCategories.map((c) =>
        c.id === id ? { ...c, published: !c.published } : c
      )
    );
  };

  const deleteTechCategory = (id: string) => {
    onChangeCategories(techCategories.filter((c) => c.id !== id));
    onChangeTechnologies(technologies.filter((t) => t.categoryId !== id));
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/expertise/upload-logo", {
        method: "POST",
        body: formData,
      });
      const json = (await res.json()) as {
        ok: boolean;
        url?: string;
        error?: string;
      };
      if (!res.ok || !json.ok || !json.url) {
        setUploadError(json.error ?? "Upload failed.");
      } else {
        setLogoType("uploaded");
        setLogoUrl(json.url);
      }
    } catch {
      setUploadError("Network error while uploading logo.");
    } finally {
      setUploading(false);
    }
  };

  const resetTechForm = () => {
    setEditingTechId(null);
    setTechName("");
    setTechDesc("");
    setTechStatus("implemented");
    setLogoType("builtin");
    setLogoKey("typescript");
    setLogoUrl("");
    setUploadError(null);
  };

  const handleSaveTech = (e: React.FormEvent) => {
    e.preventDefault();
    if (!techName.trim() || !techCategoryId) return;

    if (editingTechId) {
      onChangeTechnologies(
        technologies.map((t) =>
          t.id === editingTechId
            ? {
                ...t,
                name: techName.trim(),
                categoryId: techCategoryId,
                description: techDesc.trim(),
                status: techStatus,
                logoType,
                logoKey: logoType === "builtin" ? logoKey : undefined,
                logoUrl: logoType === "uploaded" ? logoUrl : undefined,
              }
            : t
        )
      );
      resetTechForm();
      return;
    }

    const nextOrder =
      technologies.length > 0
        ? Math.max(...technologies.map((t) => t.order)) + 1
        : 1;

    const created: TechnologyItem = {
      id: createId("tech"),
      name: techName.trim(),
      categoryId: techCategoryId,
      description: techDesc.trim(),
      status: techStatus,
      logoType,
      logoKey: logoType === "builtin" ? logoKey : undefined,
      logoUrl: logoType === "uploaded" ? logoUrl : undefined,
      order: nextOrder,
      published: true,
    };

    onChangeTechnologies([...technologies, created]);
    resetTechForm();
  };

  const startEditTech = (tech: TechnologyItem) => {
    setEditingTechId(tech.id);
    setTechName(tech.name);
    setTechCategoryId(tech.categoryId);
    setTechDesc(tech.description);
    setTechStatus(tech.status);
    setLogoType(tech.logoType);
    setLogoKey(tech.logoKey ?? "typescript");
    setLogoUrl(tech.logoUrl ?? "");
    setUploadError(null);
  };

  const toggleTechPublish = (id: string) => {
    onChangeTechnologies(
      technologies.map((t) =>
        t.id === id ? { ...t, published: !t.published } : t
      )
    );
  };

  const deleteTech = (id: string) => {
    onChangeTechnologies(technologies.filter((t) => t.id !== id));
    if (editingTechId === id) resetTechForm();
  };

  return (
    <div className="space-y-8">
      {/* Tech Categories Row */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
        <h3 className="font-display text-base font-bold text-zinc-950 mb-4">
          Technology Categories
        </h3>
        <form
          onSubmit={handleAddTechCategory}
          className="flex flex-col sm:flex-row gap-3 mb-4"
        >
          <input
            type="text"
            placeholder="Category name (e.g. Cloud & Containers)"
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm flex-1"
          />
          <input
            type="text"
            placeholder="Short description"
            value={newCatDesc}
            onChange={(e) => setNewCatDesc(e.target.value)}
            className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm flex-1"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-[#f1204a] cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Tech Group</span>
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          {sortedCategories.map((cat) => (
            <div
              key={cat.id}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs",
                cat.published
                  ? "border-zinc-200 bg-zinc-50 text-zinc-800"
                  : "border-dashed border-zinc-300 text-zinc-400"
              )}
            >
              <span className="font-semibold">{cat.name}</span>
              <button
                type="button"
                onClick={() => toggleCategoryPublish(cat.id)}
                className="text-zinc-500 hover:text-zinc-900 cursor-pointer"
                title={cat.published ? "Unpublish" : "Publish"}
              >
                {cat.published ? (
                  <Eye className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => deleteTechCategory(cat.id)}
                className="text-zinc-400 hover:text-red-600 cursor-pointer"
                title="Delete tech category"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add / Edit Technology + Upload Logo */}
      <form
        onSubmit={handleSaveTech}
        className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-base font-bold text-zinc-950">
            {editingTechId ? "Edit Technology" : "Add Technology & Upload Logo"}
          </h3>
          {editingTechId && (
            <button
              type="button"
              onClick={resetTechForm}
              className="text-xs font-medium text-zinc-500 hover:text-zinc-900 cursor-pointer"
            >
              Cancel edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="Technology name (e.g. Docker)"
            value={techName}
            onChange={(e) => setTechName(e.target.value)}
            required
            className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
          />
          <select
            value={techCategoryId}
            onChange={(e) => setTechCategoryId(e.target.value)}
            className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm bg-white"
          >
            {sortedCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          <select
            value={techStatus}
            onChange={(e) =>
              setTechStatus(e.target.value as CapabilityStatus)
            }
            className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm bg-white"
          >
            <option value="implemented">In Practice (Implemented)</option>
            <option value="learning">Currently Learning</option>
          </select>
        </div>

        <textarea
          rows={2}
          placeholder="How do you use this technology? (Shown when selected on Expertise page)"
          value={techDesc}
          onChange={(e) => setTechDesc(e.target.value)}
          className="mt-3 w-full rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
        />

        {/* Logo Selector / File Upload */}
        <div className="mt-4 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-zinc-200 bg-white p-2 shadow-2xs">
              <TechLogoDisplay
                name={techName || "Preview"}
                logoType={logoType}
                logoKey={logoKey}
                logoUrl={logoUrl}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-800">
                <button
                  type="button"
                  onClick={() => setLogoType("builtin")}
                  className={cn(
                    "px-2.5 py-1 rounded-lg cursor-pointer",
                    logoType === "builtin"
                      ? "bg-zinc-950 text-white"
                      : "bg-white border border-zinc-200 text-zinc-700"
                  )}
                >
                  Built-in SVG
                </button>
                <button
                  type="button"
                  onClick={() => setLogoType("uploaded")}
                  className={cn(
                    "px-2.5 py-1 rounded-lg cursor-pointer",
                    logoType === "uploaded"
                      ? "bg-zinc-950 text-white"
                      : "bg-white border border-zinc-200 text-zinc-700"
                  )}
                >
                  Uploaded Logo
                </button>
              </div>

              {logoType === "builtin" ? (
                <select
                  value={logoKey}
                  onChange={(e) => setLogoKey(e.target.value)}
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs"
                >
                  {BUILTIN_LOGOS.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:border-zinc-900 cursor-pointer">
                    {uploading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    <span>{uploading ? "Uploading..." : "Upload SVG/PNG"}</span>
                    <input
                      type="file"
                      accept=".svg,.png,.webp,.jpg,.jpeg,image/svg+xml,image/png,image/webp,image/jpeg"
                      onChange={handleLogoUpload}
                      className="sr-only"
                    />
                  </label>
                  {logoUrl && (
                    <span className="font-mono text-[11px] text-emerald-700 truncate max-w-[220px]">
                      {logoUrl}
                    </span>
                  )}
                  {uploadError && (
                    <span className="text-xs text-red-600">{uploadError}</span>
                  )}
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#f1204a] transition-colors cursor-pointer shrink-0"
          >
            {editingTechId ? (
              <>
                <Check className="w-4 h-4" />
                <span>Update Technology</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>Add Technology</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Technologies List by Category */}
      <div className="space-y-4">
        {sortedCategories.map((cat) => {
          const items = technologies
            .filter((t) => t.categoryId === cat.id)
            .sort((a, b) => a.order - b.order);

          return (
            <div
              key={cat.id}
              className="rounded-2xl border border-zinc-200 bg-white p-5"
            >
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-zinc-600 mb-3">
                {cat.name} ({items.length})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {items.map((tech) => (
                  <div
                    key={tech.id}
                    className={cn(
                      "flex items-start justify-between gap-3 rounded-xl border p-3.5",
                      tech.published
                        ? "border-zinc-200/80 bg-zinc-50/50"
                        : "border-dashed border-zinc-300 opacity-65"
                    )}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white p-1.5">
                        <TechLogoDisplay
                          name={tech.name}
                          logoType={tech.logoType}
                          logoKey={tech.logoKey}
                          logoUrl={tech.logoUrl}
                          className="w-7 h-7"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-zinc-950">
                            {tech.name}
                          </span>
                          <span className="text-[10px] font-mono uppercase text-zinc-500">
                            {tech.status}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-600 mt-0.5 line-clamp-2">
                          {tech.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleTechPublish(tech.id)}
                        className="p-1.5 rounded-lg border border-zinc-200 bg-white text-zinc-600 cursor-pointer"
                        title={tech.published ? "Unpublish" : "Publish"}
                      >
                        {tech.published ? (
                          <Eye className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => startEditTech(tech)}
                        className="p-1.5 rounded-lg border border-zinc-200 bg-white text-zinc-700 cursor-pointer"
                        title="Edit technology"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteTech(tech.id)}
                        className="p-1.5 rounded-lg border border-zinc-200 bg-white text-red-600 cursor-pointer"
                        title="Delete technology"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
