"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, Copy, Check, Download } from "lucide-react";
import {
  PLUGINS_ITEMS,
  RECIPES_ITEMS,
  furnaceImg,
  type AppRoute,
} from "@/lib/cardboard-data";

export function RecipesPage({
  onBackHome,
  onUseRecipe,
}: {
  onBackHome: () => void;
  onUseRecipe: (prompt: string) => void;
}) {
  return (
    <section className="py-14 lg:py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="self-start inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
          <h1 className="font-display text-[36px] leading-[42px] lg:text-[64px] lg:leading-[70px] tracking-[-1px] font-medium text-light-on-surface dark:text-dark-on-surface">
            Recipes
          </h1>
          <p className="font-body text-[18px] leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
            Start from a proven cut, pacing curve, and caption style—then swap
            in your own footage and prompt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RECIPES_ITEMS.map((recipe) => (
            <article
              key={recipe.id}
              className="card-lift rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full h-52 bg-dark-surface-container-lowest">
                  <Image
                    src={recipe.image}
                    alt={recipe.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2">
                  <span className="font-mono text-[11px] leading-[14px] font-medium text-light-primary dark:text-dark-primary tabular-nums">
                    {recipe.meta}
                  </span>
                  <h2 className="font-title text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {recipe.title}
                  </h2>
                  <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {recipe.description}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onUseRecipe(recipe.prompt)}
                  className="w-full py-2 px-4 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface font-label text-[13px] font-semibold hover:border-accent transition-colors cursor-pointer"
                >
                  Open in composer
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MacPage({
  onBackHome,
  onNavigate,
}: {
  onBackHome: () => void;
  onNavigate: (route: AppRoute) => void;
}) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <section className="py-14 lg:py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="self-start inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
          <h1 className="font-display text-[36px] leading-[42px] lg:text-[64px] lg:leading-[70px] tracking-[-1px] font-medium text-light-on-surface dark:text-dark-on-surface">
            Cardboard for Mac
          </h1>
          <p className="font-body text-[18px] leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
            Native Apple Silicon timeline performance with local exports, zero
            upload wait, and direct agent integration.
          </p>
        </div>

        <div className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 relative h-72 rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-dark-surface-container-lowest">
            <Image
              src={furnaceImg}
              alt="Cardboard Mac App preview"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-mono text-[11px] leading-[14px] font-medium text-light-primary dark:text-dark-primary">
              Apple Silicon · macOS 14+
            </span>
            <h2 className="font-headline text-[32px] leading-[38px] tracking-[-0.5px] font-medium text-light-on-surface dark:text-dark-on-surface tabular-nums">
              12× faster than real time
            </h2>
            <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Edit 4K ProRes timelines locally on M-series chips, and connect
              Claude Code or Codex straight to your project folder.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-[14px] font-semibold whitespace-nowrap cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>
                  {downloaded
                    ? "Downloading Cardboard.dmg..."
                    : "Download for Mac"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("pricing")}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high cursor-pointer"
              >
                View plans
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PluginsPage({ onBackHome }: { onBackHome: () => void }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCommand = (id: string, command: string) => {
    setCopiedId(id);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(command).catch(() => {});
    }
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="py-14 lg:py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="self-start inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
          <h1 className="font-display text-[36px] leading-[42px] lg:text-[64px] lg:leading-[70px] tracking-[-1px] font-medium text-light-on-surface dark:text-dark-on-surface">
            Plugins &amp; Agents
          </h1>
          <p className="font-body text-[18px] leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
            Drive Cardboard from your favorite AI coding agent or export
            timelines directly into traditional NLEs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLUGINS_ITEMS.map((plugin) => (
            <article
              key={plugin.id}
              className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] leading-[14px] font-medium text-light-primary dark:text-dark-primary">
                  {plugin.tag}
                </span>
                <h2 className="font-title text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {plugin.title}
                </h2>
                <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {plugin.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleCopyCommand(plugin.id, plugin.command)}
                className="flex items-center justify-between gap-2 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-accent cursor-pointer"
              >
                <span className="truncate">{plugin.command}</span>
                {copiedId === plugin.id ? (
                  <Check className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
