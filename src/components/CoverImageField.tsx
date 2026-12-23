"use client";

import React, { useState } from "react";
import { ImagePlus, X } from "lucide-react";

interface CoverImageFieldProps {
  imageUrl: string;
  caption: string;
  onImageChange: (url: string) => void;
  onCaptionChange: (caption: string) => void;
  label?: string;
}

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Unsupported image format."));
      img.onload = () => {
        const maxW = 1200;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas unavailable."));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        // Compress to fast-loading mobile JPEG (~50-110 KB)
        const dataUrl = canvas.toDataURL("image/jpeg", 0.78);
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function CoverImageField({
  imageUrl,
  caption,
  onImageChange,
  onCaptionChange,
  label = "Cover Image (Optional)"
}: CoverImageFieldProps) {
  const [compressing, setCompressing] = useState(false);
  const [error, setError] = useState("");

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    if (!file.type.startsWith("image/")) {
      setError("Please select a JPEG, PNG, or WebP image.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Image file must be under 10 MB.");
      return;
    }

    setCompressing(true);
    try {
      const compressed = await compressImageToDataUrl(file);
      onImageChange(compressed);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to process image.");
    } finally {
      setCompressing(false);
      e.target.value = "";
    }
  }

  return (
    <div className="rounded-xl border border-border bg-ivory/60 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-semibold text-ink">{label}</label>
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-strong bg-white px-3 py-1.5 text-xs font-semibold text-emerald-950 hover:border-emerald-900">
          <ImagePlus className="h-3.5 w-3.5 text-emerald-900" />
          <span>{compressing ? "Optimising..." : "Upload Image"}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileSelect}
            disabled={compressing}
            className="sr-only"
          />
        </label>
      </div>

      <input
        type="text"
        value={imageUrl.startsWith("data:") ? "" : imageUrl}
        onChange={(e) => onImageChange(e.target.value)}
        placeholder={
          imageUrl.startsWith("data:")
            ? "Uploaded image attached (or paste an https:// URL to replace)"
            : "Or paste an image URL (https://...)"
        }
        className="w-full rounded-lg border border-border-strong bg-white px-3 py-2 text-xs"
      />

      {error && <p className="text-xs font-semibold text-terracotta-dark">{error}</p>}

      {imageUrl && (
        <div className="space-y-2.5 pt-1">
          <div className="relative overflow-hidden rounded-lg border border-border bg-ivory-warm/60 flex items-center justify-center">
            <img
              src={imageUrl}
              alt={caption || "Attached cover preview"}
              className="w-full h-auto max-h-72 object-contain"
            />
            <button
              type="button"
              onClick={() => {
                onImageChange("");
                onCaptionChange("");
              }}
              aria-label="Remove cover image"
              className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-ink"
            >
              <X className="h-3.5 w-3.5" />
              <span>Remove</span>
            </button>
          </div>

          <input
            type="text"
            value={caption}
            onChange={(e) => onCaptionChange(e.target.value)}
            placeholder="Photo caption / credit (e.g. Community health briefing, Abuja — Photo: AfriHealth Watch)"
            className="w-full rounded-lg border border-border-strong bg-white px-3 py-2 text-xs"
          />
        </div>
      )}
    </div>
  );
}
