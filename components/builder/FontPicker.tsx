"use client";
import { useMemo, useRef, useState } from "react";
import { useResumeStore } from "@/lib/store";
import { FONT_OPTIONS } from "@/lib/fonts";
import { Check, ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export function FontPicker() {
  const { data, setData } = useResumeStore();
  const selectedOption = FONT_OPTIONS.find((f) => f.value === data.fontFamily);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FONT_OPTIONS;
    return FONT_OPTIONS.filter((f) => f.name.toLowerCase().includes(q));
  }, [query]);

  const select = (value: string | undefined) => {
    setData({ fontFamily: value });
    setQuery("");
    setOpen(false);
  };

  return (
    <div className="relative">
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        <input
          ref={inputRef}
          value={open ? query : selectedOption?.name ?? ""}
          placeholder="Default"
          onFocus={() => {
            setOpen(true);
            setQuery("");
          }}
          onChange={(e) => setQuery(e.target.value)}
          onBlur={() => setOpen(false)}
          className="w-full pl-8 pr-8 py-2 rounded-lg border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-indigo-400 focus:border-indigo-400"
          style={selectedOption && !open ? { fontFamily: selectedOption.value } : undefined}
        />
        <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>

      {open && (
        <div className="absolute z-20 mt-1 w-full max-h-56 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg py-1">
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              select(undefined);
            }}
            className={cn(
              "w-full flex items-center justify-between px-3 py-2 text-sm text-left hover:bg-indigo-50",
              !data.fontFamily ? "text-indigo-700 font-medium" : "text-gray-500"
            )}
          >
            Default
            {!data.fontFamily && <Check size={14} />}
          </button>

          {filtered.length === 0 && (
            <p className="px-3 py-2 text-sm text-gray-400">No fonts match &ldquo;{query}&rdquo;</p>
          )}

          {filtered.map((f) => (
            <button
              key={f.name}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                select(f.value);
              }}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 text-sm text-left hover:bg-indigo-50",
                data.fontFamily === f.value ? "text-indigo-700 font-medium" : "text-gray-700"
              )}
              style={{ fontFamily: f.value }}
            >
              {f.name}
              {data.fontFamily === f.value && <Check size={14} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
