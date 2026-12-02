"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, Check, Download, Play, Film, Loader2 } from "lucide-react";
import type {
  BillingMode,
  DirectorPlan,
  PricingTier,
  ShowcaseItem,
} from "@/lib/cardboard-data";

function ModalShell({
  open,
  onClose,
  title,
  maxWidthClass = "max-w-2xl",
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full ${maxWidthClass} rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface shadow-xl overflow-hidden max-h-[90vh] flex flex-col`}
      >
        <div className="px-6 py-4 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-4">
          <h2 className="font-title text-[17px] font-semibold truncate">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-light-outline-variant/80 dark:border-dark-outline-variant/80 hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

export function VideoPreviewModal({
  item,
  onClose,
  onRemixPrompt,
}: {
  item: ShowcaseItem | null;
  onClose: () => void;
  onRemixPrompt: (prompt: string) => void;
}) {
  return (
    <ModalShell
      open={!!item}
      onClose={onClose}
      title={item?.title ?? "Cut Preview"}
      maxWidthClass="max-w-3xl"
    >
      {item && (
        <div className="flex flex-col gap-5">
          {item.image && (
            <div className="relative w-full h-64 sm:h-80 rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-dark-surface-container-lowest frame-matte">
              <Image
                src={item.image}
                alt={item.imageAlt || item.title}
                fill
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-sm bg-black/75 text-white font-mono text-[11px] tabular-nums">
                {item.meta}
              </div>
            </div>
          )}

          <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {item.description}
          </p>

          <div className="flex flex-col gap-2">
            <span className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Shot list
            </span>
            <div className="divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant/60 border-t border-b border-light-outline-variant dark:border-dark-outline-variant">
              {item.shots.map((shot) => (
                <div
                  key={shot.timecode}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                      {shot.timecode}
                    </span>
                    <span className="font-title text-[14px] font-semibold">
                      {shot.label}
                    </span>
                  </div>
                  <span className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {shot.note}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-[13px] font-semibold cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onRemixPrompt(item.prompt);
                onClose();
              }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-[13px] font-semibold cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open in composer</span>
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

export function DirectorCutModal({
  plan,
  onClose,
  onLoadIntoEditor,
  onOpenExport,
}: {
  plan: DirectorPlan | null;
  onClose: () => void;
  onLoadIntoEditor: (plan: DirectorPlan) => void;
  onOpenExport: (title: string) => void;
}) {
  return (
    <ModalShell
      open={!!plan}
      onClose={onClose}
      title={plan?.title ?? "Rough Cut"}
      maxWidthClass="max-w-2xl"
    >
      {plan && (
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
            <span className="font-mono text-[12px] text-light-primary dark:text-dark-primary tabular-nums">
              {plan.duration} · {plan.aspectRatio}
            </span>
            <span className="font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              First cut ready
            </span>
          </div>

          <p className="font-body text-[15px] leading-[23px] text-light-on-surface dark:text-dark-on-surface">
            {plan.summary}
          </p>

          <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container p-3.5 flex flex-col gap-1.5 font-mono text-[11px]">
            <div className="flex items-center gap-2">
              <span className="w-16 text-light-outline dark:text-dark-outline shrink-0">
                Captions
              </span>
              <span className="truncate">{plan.captionsTrack}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-light-outline dark:text-dark-outline shrink-0">
                Video
              </span>
              <span className="truncate text-accent">{plan.videoTrack}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-light-outline dark:text-dark-outline shrink-0">
                Audio
              </span>
              <span className="truncate">{plan.audioTrack}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label text-[12px] font-semibold">
              Shot sequence
            </span>
            <div className="divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant/60 border-t border-b border-light-outline-variant dark:border-dark-outline-variant">
              {plan.shots.map((shot, idx) => (
                <div key={idx} className="py-3 flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-light-primary dark:text-dark-primary tabular-nums">
                      {shot.timecode}
                    </span>
                    <span className="font-title text-[14px] font-semibold">
                      {shot.label}
                    </span>
                  </div>
                  <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {shot.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onLoadIntoEditor(plan);
                onClose();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-[13px] font-semibold hover:border-accent cursor-pointer"
            >
              <Film className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open on timeline</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenExport(plan.title);
              }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-[13px] font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export</span>
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

const EXPORT_FORMATS = [
  {
    id: "mp4",
    label: "MP4 · H.264 4K",
    spec: "3840×2160 · 24fps · 18.4 MB",
    desc: "Ready for web, YouTube, and social",
  },
  {
    id: "mov",
    label: "MOV · ProRes 422",
    spec: "3840×2160 · 24fps · 142 MB",
    desc: "High-bitrate master with alpha support",
  },
  {
    id: "xml",
    label: "Premiere Pro XML",
    spec: "FCPXML 1.10 · Multi-track",
    desc: "Editable multi-track timeline exchange",
  },
  {
    id: "otio",
    label: "DaVinci Resolve OTIO",
    spec: "OpenTimelineIO 0.16 · Markers",
    desc: "Clean cuts, captions, and markers intact",
  },
];

export function ExportModal({
  projectTitle,
  onClose,
}: {
  projectTitle: string | null;
  onClose: () => void;
}) {
  const [formatId, setFormatId] = useState("mp4");
  const [exportState, setExportState] = useState<"idle" | "rendering" | "done">(
    "idle"
  );

  const selectedFmt =
    EXPORT_FORMATS.find((f) => f.id === formatId) ?? EXPORT_FORMATS[0];
  const fileSlug = (projectTitle || "cardboard-cut")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const handleDownloadTimelineManifest = () => {
    const payload = {
      schema: "OTIO_SCHEMA.Timeline.1",
      name: projectTitle || "Cardboard Cut",
      exportFormat: selectedFmt.label,
      specs: selectedFmt.spec,
      frameRate: 24,
      tracks: ["Captions", "Video", "Score"],
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileSlug}.${formatId === "otio" ? "otio" : "cardboard.json"}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleStartExport = () => {
    setExportState("rendering");
    setTimeout(() => {
      setExportState("done");
    }, 850);
  };

  return (
    <ModalShell
      open={!!projectTitle}
      onClose={onClose}
      title={`Export · ${projectTitle ?? ""}`}
      maxWidthClass="max-w-lg"
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          {EXPORT_FORMATS.map((fmt) => {
            const active = formatId === fmt.id;
            return (
              <button
                key={fmt.id}
                type="button"
                onClick={() => {
                  setFormatId(fmt.id);
                  setExportState("idle");
                }}
                className={`p-3 rounded-md border text-left transition-colors cursor-pointer ${
                  active
                    ? "border-accent bg-accent/8"
                    : "border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-title text-[14px] font-semibold">
                    {fmt.label}
                  </span>
                  <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {fmt.spec}
                  </span>
                </div>
                <div className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                  {fmt.desc}
                </div>
              </button>
            );
          })}
        </div>

        {exportState === "done" && (
          <div className="p-3 rounded-md border border-accent/50 bg-accent/10 flex items-center justify-between gap-3 font-body text-[14px]">
            <div className="flex items-center gap-2 min-w-0">
              <Check className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              <span className="truncate font-mono text-[12px]">
                {fileSlug}.{formatId}
              </span>
            </div>
            <button
              type="button"
              onClick={handleDownloadTimelineManifest}
              className="font-label text-[12px] font-semibold text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Download manifest
            </button>
          </div>
        )}

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-[13px] font-semibold cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleStartExport}
            disabled={exportState === "rendering"}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-[13px] font-semibold cursor-pointer disabled:opacity-60"
          >
            {exportState === "rendering" ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                <span>Rendering 12×...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{exportState === "done" ? "Render again" : "Render & export"}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

export function LoginModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid work or personal email address.");
      return;
    }
    setError(null);
    setSent(true);
  };

  return (
    <ModalShell
      open={open}
      onClose={() => {
        setSent(false);
        setError(null);
        onClose();
      }}
      title="Sign in to Cardboard"
      maxWidthClass="max-w-md"
    >
      {sent ? (
        <div className="flex flex-col gap-4">
          <p className="font-body text-[15px] leading-[23px]">
            We sent a one-time sign-in link to{" "}
            <span className="font-semibold">{email}</span>. Open it on your Mac
            or browser to launch your workspace.
          </p>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              onClose();
            }}
            className="self-end px-5 py-2 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-[13px] font-semibold cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Enter your email to sign in or create a Cardboard studio workspace.
          </p>
          <div>
            <label
              htmlFor="login-email"
              className="block font-label text-[12px] font-semibold mb-1.5"
            >
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => {
                setError(null);
                setEmail(e.target.value);
              }}
              placeholder="you@studio.com"
              className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-transparent px-3 py-2 font-body text-[15px] focus:border-accent focus:outline-none"
            />
            {error && (
              <p className="mt-1.5 font-body text-[13px] text-light-error dark:text-dark-error">
                {error}
              </p>
            )}
          </div>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-[13px] font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-[13px] font-semibold cursor-pointer"
            >
              Continue with email
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

export function CheckoutModal({
  tier,
  billing,
  onClose,
}: {
  tier: PricingTier | null;
  billing: BillingMode;
  onClose: () => void;
}) {
  const [workspaceName, setWorkspaceName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workspaceName.trim()) {
      setError("Please enter a workspace or studio name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setConfirmed(true);
  };

  return (
    <ModalShell
      open={!!tier}
      onClose={onClose}
      title={tier ? `Start ${tier.name} plan` : "Start plan"}
      maxWidthClass="max-w-md"
    >
      {tier &&
        (confirmed ? (
          <div className="flex flex-col gap-4">
            <p className="font-body text-[15px] leading-[23px]">
              Your <span className="font-semibold">{workspaceName}</span>{" "}
              workspace is provisioned on Cardboard{" "}
              <span className="font-semibold">{tier.name}</span>. Check{" "}
              <span className="font-semibold">{email}</span> for your setup
              link.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="self-end px-5 py-2 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-[13px] font-semibold cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="flex flex-col gap-4">
            <div className="p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container flex items-baseline justify-between">
              <span className="font-title text-[15px] font-semibold">
                {tier.name} ({billing})
              </span>
              <span className="font-headline text-[24px] tabular-nums">
                {billing === "annual" ? tier.annualPrice : tier.monthlyPrice}
              </span>
            </div>

            <div>
              <label
                htmlFor="checkout-workspace"
                className="block font-label text-[12px] font-semibold mb-1.5"
              >
                Workspace name
              </label>
              <input
                id="checkout-workspace"
                type="text"
                value={workspaceName}
                onChange={(e) => {
                  setError(null);
                  setWorkspaceName(e.target.value);
                }}
                placeholder="Northwind Studio"
                className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-transparent px-3 py-2 font-body text-[15px] focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="checkout-email"
                className="block font-label text-[12px] font-semibold mb-1.5"
              >
                Work email
              </label>
              <input
                id="checkout-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setError(null);
                  setEmail(e.target.value);
                }}
                placeholder="alex@northwind.studio"
                className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-transparent px-3 py-2 font-body text-[15px] focus:border-accent focus:outline-none"
              />
            </div>

            {error && (
              <p className="font-body text-[13px] text-light-error dark:text-dark-error">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-[13px] font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-[13px] font-semibold cursor-pointer"
              >
                Create workspace
              </button>
            </div>
          </form>
        ))}
    </ModalShell>
  );
}

const INFO_CONTENT: Record<string, string> = {
  Privacy:
    "Your footage, voice clones, and project timelines remain private to your workspace. Nothing is shared or used to train public models without explicit permission.",
  "Terms of Service":
    "Cardboard grants you full commercial ownership of every video, audio track, and timeline you export from our Mac app and web studio.",
  Blog:
    "Engineering notes on 12x Apple Silicon ProRes playback, timeline diffs, and how product teams ship launch videos faster.",
  Careers:
    "We are a small team of graphics, compiler, and film engineers in San Francisco building faster tools for video editing.",
  "Y Combinator":
    "Cardboard is backed by Y Combinator, supporting video creators, product teams, and independent filmmakers.",
  Contact:
    "Reach our team in San Francisco at hello@cardboard.video for team workspaces, press inquiries, or Mac deployment support.",
};

export function InfoModal({
  topic,
  onClose,
}: {
  topic: string | null;
  onClose: () => void;
}) {
  return (
    <ModalShell
      open={!!topic}
      onClose={onClose}
      title={topic ?? "Cardboard"}
      maxWidthClass="max-w-md"
    >
      {topic && (
        <div className="flex flex-col gap-5">
          <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {INFO_CONTENT[topic] ??
              "Learn more about Cardboard Inc. in San Francisco."}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="self-end px-5 py-2 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-[13px] font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>
      )}
    </ModalShell>
  );
}
