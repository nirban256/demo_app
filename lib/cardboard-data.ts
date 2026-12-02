import type { StaticImageData } from "next/image";
import furnaceImg from "@/src/assets/images/video_furnace_1796183610766.jpg";
import collageImg from "@/src/assets/images/video_collage_1796183610528.jpg";
import creatorImg from "@/src/assets/images/video_creator_1796183610980.jpg";
import productImg from "@/src/assets/images/video_product_1796183611358.jpg";

export type AppRoute = "home" | "recipes" | "mac" | "plugins" | "pricing" | "faq";
export type BillingMode = "monthly" | "annual";

export interface ShowcaseItem {
  id: string;
  title: string;
  meta: string;
  aspect: string;
  duration: string;
  colSpanClass: string;
  heightClass: string;
  image?: StaticImageData;
  imageAlt?: string;
  isTypographic?: boolean;
  kicker?: string;
  description: string;
  prompt: string;
  shots: { timecode: string; label: string; note: string }[];
}

export interface CategoryTabItem {
  id: string;
  title: string;
  desc: string;
  image: StaticImageData;
  imageAlt: string;
  duration: string;
  format: string;
}

export interface PricingTier {
  id: string;
  name: string;
  monthlyPrice: string;
  annualPrice: string;
  recommended?: boolean;
  features: string[];
}

export interface LibraryClip {
  id: string;
  name: string;
  duration: string;
  type: "video" | "audio";
  trackSummary: string;
  previewImage: StaticImageData;
}

export interface DirectorPlan {
  title: string;
  summary: string;
  aspectRatio: string;
  duration: string;
  captionsTrack: string;
  videoTrack: string;
  audioTrack: string;
  shots: { timecode: string; label: string; detail: string }[];
}

export const SHOWCASE_VIDEOS: ShowcaseItem[] = [
  {
    id: "makers-doc",
    title: "Makers Documentary",
    meta: "1:05 · 73 shots · 4K",
    aspect: "16:9",
    duration: "1:05",
    colSpanClass: "md:col-span-6",
    heightClass: "h-72",
    image: furnaceImg,
    imageAlt: "Molten steel documentary frame",
    description:
      "A 65-second mini-documentary blending archival industrial footage, 29 generated furnace scenes, and cloned voiceover narration.",
    prompt:
      "Make a 65-second documentary on American metalworkers, cutting archival foundry footage with crisp narration and warm analog film grain.",
    shots: [
      { timecode: "00:00 – 00:14", label: "Crucible Pour", note: "Wide anamorphic establishing shot with ambient sparks" },
      { timecode: "00:14 – 00:38", label: "The Forge Floor", note: "Fast cut montage synced to percussive anvil hits" },
      { timecode: "00:38 – 01:05", label: "Finished Steel", note: "Cloned narrator reflection with subtle low-end score" },
    ],
  },
  {
    id: "paper-collage",
    title: "Paper Collage",
    meta: "0:24 · Keyframed",
    aspect: "4:3",
    duration: "0:24",
    colSpanClass: "md:col-span-3",
    heightClass: "h-72",
    image: collageImg,
    imageAlt: "Paper collage motion graphics frame",
    description:
      "Tactile stop-motion cardstock layers animated directly from a single descriptive prompt with editable keyframes.",
    prompt:
      "Build a 24-second tactile paper-cut collage motion piece celebrating urban architecture at 12fps stop-motion cadence.",
    shots: [
      { timecode: "00:00 – 00:08", label: "Cutout Stack", note: "Cardstock titles slide onto dark studio table" },
      { timecode: "00:08 – 00:16", label: "Halftone City", note: "Layered blue and ochre geometric blocks assemble" },
      { timecode: "00:16 – 00:24", label: "Title Lockup", note: "Editorial serif stamp with crisp paper shadow" },
    ],
  },
  {
    id: "talking-head",
    title: "Talking Head",
    meta: "0:42 · 9:16 Reels",
    aspect: "9:16",
    duration: "0:42",
    colSpanClass: "md:col-span-3",
    heightClass: "h-72",
    image: creatorImg,
    imageAlt: "Studio talking head video frame",
    description:
      "Founder story trimmed cleanly from a 12-minute raw take with automatic silence removal, reframing, and kinetic captions.",
    prompt:
      "Trim pauses and retakes from my studio interview, reframe to 9:16 for Reels, and add clean high-contrast captions.",
    shots: [
      { timecode: "00:00 – 00:10", label: "Opening Hook", note: "Dead air removed; tight 1.15x punch-in on key phrase" },
      { timecode: "00:10 – 00:28", label: "Product Insight", note: "B-roll cutaways overlaid while keeping voice continuous" },
      { timecode: "00:28 – 00:42", label: "Call to Action", note: "Centered kinetic typography lockup" },
    ],
  },
  {
    id: "product-ad",
    title: "Product Ad · Invisible Glass",
    meta: "0:30 · Studio Launch",
    aspect: "16:9",
    duration: "0:30",
    colSpanClass: "md:col-span-7",
    heightClass: "h-64",
    image: productImg,
    imageAlt: "Hardware product commercial frame",
    description:
      "Precision hardware commercial featuring dramatic rim-lit product reveals, synchronized synth swells, and crisp UI overlays.",
    prompt:
      "Turn our hardware product shots into a 30-second commercial with specular close-ups, minimal captions, and an upbeat synth score.",
    shots: [
      { timecode: "00:00 – 00:09", label: "Silhouette Reveal", note: "Slow macro pan across machined aluminum dial" },
      { timecode: "00:09 – 00:21", label: "Tactile Controls", note: "Beat-synced cuts across optical glass meter bars" },
      { timecode: "00:21 – 00:30", label: "Hero Lockup", note: "Full dark slate pedestal shot with release date" },
    ],
  },
  {
    id: "spring-drop",
    title: "Spring Drop",
    meta: "60fps · Transparent Alpha",
    aspect: "16:9",
    duration: "0:18",
    colSpanClass: "md:col-span-5",
    heightClass: "h-auto",
    isTypographic: true,
    kicker: "Keyframed Portal",
    description:
      "Motion graphics generated from a single line, fully editable on your timeline.",
    prompt:
      "Create an 18-second 60fps transparent-alpha Spring Drop title sequence with smooth ease-out typography.",
    shots: [
      { timecode: "00:00 – 00:06", label: "Portal Wipe", note: "Clean vector mask expansion at 60fps" },
      { timecode: "00:06 – 00:12", label: "Editorial Type", note: "Playfair Display headline reveal over alpha channel" },
      { timecode: "00:12 – 00:18", label: "End Slate", note: "Exported with ProRes 4444 alpha transparency" },
    ],
  },
];

export const HERO_PRESETS = [
  {
    label: "Launch Video",
    prompt:
      "Make a 30-second launch video for our new Mac app with crisp UI zooms and upbeat synth.",
  },
  {
    label: "UGC",
    prompt:
      "Create a 9:16 UGC founder story with dynamic captions and B-roll overlays.",
  },
  {
    label: "Explainer",
    prompt:
      "Turn our technical architecture doc into a 60-second animated explainer.",
  },
  {
    label: "Montage",
    prompt:
      "Cut a fast-paced 20-second montage of our team shipping in SF, synced to a warm beat.",
  },
  {
    label: "Product Demo",
    prompt:
      "Trim dead air from demo.mp4 and highlight our three core workflow steps.",
  },
  {
    label: "Podcast Clip",
    prompt:
      "Pull the top 3 insights from our 50-minute podcast and reframe to 9:16 for Reels.",
  },
];

export const DEMO_PROMPTS = [
  "Turn my product demo into a 30-second launch video with kinetic captions...",
  "Make a short documentary on American makers, cut to archival film...",
  "Pull the top 3 moments from our 50-minute podcast and reframe to 9:16...",
];

export const ASPECT_MODES = [
  { id: "auto", label: "Auto", ratio: "16:9" },
  { id: "vertical", label: "Reels · 9:16", ratio: "9:16" },
  { id: "square", label: "Social · 1:1", ratio: "1:1" },
  { id: "cinema", label: "Wide · 21:9", ratio: "21:9" },
];

export const CATEGORY_TABS: CategoryTabItem[] = [
  {
    id: "product-showcases",
    title: "Product Showcases",
    desc: "Highlight crisp UI workflows, hardware close-ups, and automated zoom-ins.",
    image: productImg,
    imageAlt: "Hardware product showcase preview",
    duration: "0:30",
    format: "16:9 · 4K",
  },
  {
    id: "viral-trends",
    title: "Viral Trends",
    desc: "Fast-cut hooks, beat-synced B-roll, and bold kinetic typography.",
    image: collageImg,
    imageAlt: "Paper collage viral motion preview",
    duration: "0:24",
    format: "9:16 · 60fps",
  },
  {
    id: "launch-videos",
    title: "Launch Videos",
    desc: "Turn release notes and screen recordings into a 45-second announcement.",
    image: furnaceImg,
    imageAlt: "Launch video documentary style preview",
    duration: "0:45",
    format: "16:9 · ProRes",
  },
  {
    id: "ugc-ads",
    title: "UGC Ads",
    desc: "Direct-to-camera hooks paired with high-retention captions.",
    image: creatorImg,
    imageAlt: "UGC studio creator preview",
    duration: "0:35",
    format: "9:16 · Reels",
  },
  {
    id: "explainers",
    title: "Explainers",
    desc: "Clear narration, custom diagrams, and paced visual storytelling.",
    image: collageImg,
    imageAlt: "Editorial animated explainer preview",
    duration: "1:00",
    format: "16:9 · Captioned",
  },
  {
    id: "podcast-clips",
    title: "Podcast Clips",
    desc: "Auto-reframed 9:16 speaker tracking with speaker-labeled subtitles.",
    image: creatorImg,
    imageAlt: "Podcast speaker clip preview",
    duration: "0:48",
    format: "9:16 · Multi-cam",
  },
];

export const PRICING_PLANS: PricingTier[] = [
  {
    id: "lite",
    name: "Lite",
    monthlyPrice: "$5",
    annualPrice: "$8",
    features: [
      "Standard usage",
      "Captions included",
      "Full suite of editing tools",
    ],
  },
  {
    id: "starter",
    name: "Starter",
    monthlyPrice: "$9",
    annualPrice: "$29",
    features: [
      "2.5x usage · 400 credits",
      "Unlimited watermark-free exports",
      "AI-generated music & stock",
    ],
  },
  {
    id: "creator",
    name: "Creator",
    monthlyPrice: "$30",
    annualPrice: "$59",
    recommended: true,
    features: [
      "10x usage · 1,500 credits",
      "Voice cloning & web B-roll",
      "4K exports & style matching",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    monthlyPrice: "$89",
    annualPrice: "$175",
    features: [
      "30x usage · 5,000 credits",
      "All premium video models",
      "Priority processing",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    id: "devices",
    question: "Which devices does Cardboard work on?",
    answer:
      "Any computer with Chrome, plus a Mac app for Apple Silicon. Phones and tablets aren't supported yet.",
    showOnSubpage: true,
    defaultOpen: true,
  },
  {
    id: "processing",
    question: "What's the difference between local and cloud processing?",
    answer:
      "The Mac app edits and exports on your Mac; in the browser, that happens in the cloud. AI features like transcription and generation use the cloud either way.",
    showOnSubpage: false,
    defaultOpen: false,
  },
  {
    id: "agents",
    question: "Can I use my own AI agent?",
    answer:
      "Yes. The Mac app works with Claude Code and Codex, and any agent can drive Cardboard through its CLI or MCP server.",
    showOnSubpage: true,
    defaultOpen: false,
  },
  {
    id: "privacy",
    question: "Is my footage private?",
    answer:
      "Yes. Your footage is yours, and nothing is shared until you share a project with your team or create a link.",
    showOnSubpage: false,
    defaultOpen: false,
  },
  {
    id: "export",
    question: "How do I share or export my video?",
    answer:
      "Share a link people can watch and comment on, or export an MP4, MOV and more at up to 4K. You can also send the timeline to Premiere Pro, Final Cut Pro or DaVinci Resolve.",
    showOnSubpage: true,
    defaultOpen: false,
  },
];

export const RECIPES_ITEMS = [
  {
    id: "product-launch-cut",
    meta: "0:30 · Launch",
    title: "Product Launch Cut",
    description: "Crisp UI zooms, synth swell, and kinetic feature callouts.",
    image: productImg,
    imageAlt: "Launch Video Recipe",
    prompt:
      "Make a 30-second product launch cut with crisp UI zooms, synth swell, and kinetic feature callouts.",
  },
  {
    id: "tactile-paper-collage",
    meta: "0:24 · Motion",
    title: "Tactile Paper Collage",
    description:
      "Layered cutouts and keyframed typography for editorial stories.",
    image: collageImg,
    imageAlt: "Paper Collage Recipe",
    prompt:
      "Create a 24-second tactile paper collage story with layered cutouts and keyframed editorial typography.",
  },
  {
    id: "founder-talking-head",
    meta: "0:45 · Reels 9:16",
    title: "Founder Talking Head",
    description: "Auto-trimmed silences, speaker tracking, and bold captions.",
    image: creatorImg,
    imageAlt: "Talking Head Recipe",
    prompt:
      "Edit a 45-second 9:16 founder talking head clip with auto-trimmed silences, speaker tracking, and bold captions.",
  },
];

export const PLUGINS_ITEMS = [
  {
    id: "claude-codex",
    tag: "MCP & CLI",
    title: "Claude Code & Codex",
    description:
      "Generate release videos directly from your git commits and changelogs.",
    command: "npx @cardboard/mcp init --agent claude",
  },
  {
    id: "nle-bridge",
    tag: "NLE Bridge",
    title: "Premiere, FCP & Resolve",
    description:
      "Export clean XML/OTIO timelines with every cut, caption, and audio track intact.",
    command: "cardboard export --format otio --target resolve",
  },
  {
    id: "team-sync",
    tag: "Team Sync",
    title: "Slack & Linear",
    description:
      "Drop review links into channels and route timestamped comments to the Director.",
    command: "cardboard share --channel #launch-review",
  },
];

export const INITIAL_LIBRARY_CLIPS: LibraryClip[] = [
  {
    id: "furnace-wide",
    name: "furnace-wide.mp4",
    duration: "0:04",
    type: "video",
    trackSummary: "22 | forge · 35 | furnace · 69 | cnc",
    previewImage: furnaceImg,
  },
  {
    id: "voiceover-bf8c",
    name: "voiceover-bf8c.mp3",
    duration: "0:03",
    type: "audio",
    trackSummary: "13 narrated lines · Cloned Studio Voice",
    previewImage: creatorImg,
  },
  {
    id: "weld-11",
    name: "weld-11.mp4",
    duration: "0:03",
    type: "video",
    trackSummary: "08 | arc-weld · 14 | sparks · 21 | quench",
    previewImage: collageImg,
  },
  {
    id: "stock-cnc",
    name: "stock-cnc.mp4",
    duration: "0:12",
    type: "video",
    trackSummary: "41 | 5-axis-mill · 55 | inspection · 64 | finish",
    previewImage: productImg,
  },
];

export const VOICE_CLONE_SCRIPTS = [
  {
    step: "1 / 4",
    duration: "0:19",
    line: "Every craft starts long before the first finished piece leaves the shop floor.",
  },
  {
    step: "2 / 4",
    duration: "0:27",
    line: "Here is the thing nobody tells you about starting something new. The first version is supposed to be rough.",
  },
  {
    step: "3 / 4",
    duration: "0:22",
    line: "You shape the tolerances by hand until the tool disappears and only the work remains.",
  },
  {
    step: "4 / 4",
    duration: "0:15",
    line: "Built in small batches, tested under load, and shipped straight from our studio.",
  },
];

export { furnaceImg, collageImg, creatorImg, productImg };
