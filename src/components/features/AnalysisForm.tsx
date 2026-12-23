import { useState } from "react";
import { Globe, Building2, MapPin, FileText, Zap, Loader2 } from "lucide-react";
import type { AnalysisInput, BusinessCategory } from "@/types";
import { CATEGORY_OPTIONS } from "@/constants";
import { cn } from "@/lib/utils";

interface Props {
  onSubmit: (input: AnalysisInput) => void;
  loading: boolean;
}

const defaultInput: AnalysisInput = {
  businessName: "",
  websiteUrl: "",
  category: "local_business",
  location: "",
  notes: "",
};

export default function AnalysisForm({ onSubmit, loading }: Props) {
  const [input, setInput] = useState<AnalysisInput>(defaultInput);
  const [errors, setErrors] = useState<Partial<Record<keyof AnalysisInput, string>>>({});

  function validate(): boolean {
    const e: typeof errors = {};
    if (!input.businessName.trim()) e.businessName = "Business name is required";
    if (!input.category) e.category = "Please select a category";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) onSubmit(input);
  }

  function field(key: keyof AnalysisInput, value: string) {
    setInput((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3 pb-2 border-b border-surface-600">
        <div className="glow-dot" />
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest mono">
          Business Intel
        </span>
      </div>

      {/* Business Name */}
      <div className="space-y-1.5">
        <label className="flex items-center gap-2 text-xs font-medium text-slate-400 uppercase tracking-wide">
          <Building2 size={12} />
          Business Name <span className="text-accent-red">*</span>
        </label>
        <input
          type="text"
          placeholder="e.g. Mike's Auto Repair"
          className={cn("input-field", errors.businessName && "border-accent-red focus:border-accent-red focus:ring-accent-red")}
          value={input.businessName}
          onChange={(e) => field("businessName", e.target.value)}
          disabled={loading}
        />
        {errors.businessName && (
          <p className="text-xs text-accent-red">{errors.businessName}</p>
        )}
      </div>

      {/* Category */}
      <div className="space-y-1.5">
        <label className="flex items-center gap-2 text-xs font-medium text-slate-400 uppercase tracking-wide">
          <Zap size={12} />
          Business Type <span className="text-accent-red">*</span>
        </label>
        <select
          className={cn("input-field appearance-none cursor-pointer", errors.category && "border-accent-red")}
          value={input.category}
          onChange={(e) => field("category", e.target.value as BusinessCategory)}
          disabled={loading}
        >
          {CATEGORY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-surface-800">
              {opt.label}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="text-xs text-accent-red">{errors.category}</p>
        )}
      </div>

      {/* Website URL */}
      <div className="space-y-1.5">
        <label className="flex items-center gap-2 text-xs font-medium text-slate-400 uppercase tracking-wide">
          <Globe size={12} />
          Website URL
          <span className="ml-auto text-[10px] font-normal text-slate-500 normal-case tracking-normal">
            Leave blank if none
          </span>
        </label>
        <input
          type="text"
          placeholder="e.e.g. https://mikesauto.com (or leave blank)"
          className="input-field"
          value={input.websiteUrl}
          onChange={(e) => field("websiteUrl", e.target.value)}
          disabled={loading}
        />
      </div>

      {/* Location */}
      <div className="space-y-1.5">
        <label className="flex items-center gap-2 text-xs font-medium text-slate-400 uppercase tracking-wide">
          <MapPin size={12} />
          Location
        </label>
        <input
          type="text"
          placeholder="e.g. Austin, TX"
          className="input-field"
          value={input.location}
          onChange={(e) => field("location", e.target.value)}
          disabled={loading}
        />
      </div>

      {/* Notes */}
      <div className="space-y-1.5">
        <label className="flex items-center gap-2 text-xs font-medium text-slate-400 uppercase tracking-wide">
          <FileText size={12} />
          Additional Notes
          <span className="ml-auto text-[10px] font-normal text-slate-500 normal-case tracking-normal">
            Personalize further
          </span>
        </label>
        <textarea
          placeholder="e.g. They're active on Instagram, seem to have 50+ Google reviews, mentioned wanting more online orders..."
          className="input-field resize-none"
          rows={3}
          value={input.notes}
          onChange={(e) => field("notes", e.target.value)}
          disabled={loading}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="brand-btn w-full flex items-center justify-center gap-2 text-sm"
      >
        {loading ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Analyzing business...
          </>
        ) : (
          <>
            <Zap size={16} />
            Run Analysis
          </>
        )}
      </button>
    </form>
  );
}
