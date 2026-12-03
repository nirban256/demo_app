export type RouteView = 'home' | 'showcase' | 'studio' | 'pricing' | 'faq';

export type ShowcaseCategory = 'all' | 'launch' | 'podcast' | 'motion' | 'docu';

export interface ShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  duration: string;
  category: Exclude<ShowcaseCategory, 'all'>;
  categoryLabel: string;
  imageUrl: string;
  imageAlt: string;
  imageFocalClass?: string;
  recipePrompt: string;
  bentoSpan?: string;
  imageHeightClass?: string;
  scenes: {
    index: string;
    label: string;
    duration: string;
    caption: string;
    visualNote: string;
  }[];
  cliCommand: string;
}

export interface WorkflowStage {
  id: string;
  number: string;
  tabTitle: string;
  tabSummary: string;
  badge: string;
  stageTitle: string;
  stageDesc: string;
  statusLabel: string;
  cliCommand: string;
}

export interface RecipeChip {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  prompt: string;
}

export interface PricingTier {
  id: 'solo' | 'studio' | 'team';
  name: string;
  monthlyPrice: string;
  annualPrice: string;
  description: string;
  ctaLabel: string;
  highlighted?: boolean;
  badge?: string;
  features: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface GeneratedCut {
  title: string;
  aspectRatio: string;
  totalDuration: string;
  bpm: number;
  audioCue: string;
  cliCommand: string;
  scenes: {
    index: string;
    label: string;
    duration: string;
    caption: string;
    visualNote: string;
  }[];
}

export const STITCH_IMAGES = {
  furnace: '/images/studio-furnace.jpg',
  product: '/images/acoustics-hardware.jpg',
  collage: '/images/paper-collage.jpg',
  saasUi: '/images/saas-launch.jpg',
  podcast: '/images/founders-podcast.jpg',
  docuSpace: '/images/mission-control.jpg',
  creator: '/images/founders-podcast.jpg',
} as const;

export const HERO_PRESETS = [
  {
    label: 'Launch Film',
    prompt: 'Cut a 30-second product launch film with crisp UI zooms and warm analog synth.',
  },
  {
    label: 'Founder Reel',
    prompt: 'Reframe our founder interview to 9:16 Reels, remove pauses, and add clean subtitles.',
  },
  {
    label: 'Explainer',
    prompt: 'Build a tactile paper-collage explainer for our Q4 architecture release.',
  },
];

export const DEFAULT_DEMO_PROMPTS = [
  'Cut a 30-second product film from demo.mp4 with kinetic titles...',
  'Reframe our founder interview to 9:16 Reels and strip dead air...',
  'Build a tactile paper-collage explainer for our Q4 release...',
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: 'story',
    number: '01',
    tabTitle: 'Prompt to editable timeline',
    tabSummary: 'Start with raw footage, a script, or a single sentence.',
    badge: '01 · STORY ASSEMBLY',
    stageTitle: 'Prompt to editable timeline',
    stageDesc:
      'Describe pacing, tone, and aspect ratio. Cutline generates missing B-roll, syncs music, and places every clip on a non-destructive multi-track timeline.',
    statusLabel: 'Non-destructive',
    cliCommand: 'npx cutline cut ./demo.mp4 --aspect 16:9',
  },
  {
    id: 'cleanup',
    number: '02',
    tabTitle: 'Transcript cleanup & voice',
    tabSummary: 'Cut pauses, fix retakes, and narrate without re-recording.',
    badge: '02 · PRECISION EDIT',
    stageTitle: 'Transcript cleanup & voice cloning',
    stageDesc:
      'Strip filler words and dead air in one click, clone your studio voice for pickups, and auto-reframe 16:9 scenes into vertical 9:16 cuts.',
    statusLabel: 'Frame-accurate',
    cliCommand: 'npx cutline clean ./interview.mov --reframe 9:16 --strip-pauses',
  },
  {
    id: 'local',
    number: '03',
    tabTitle: 'Local Mac & agent workflows',
    tabSummary: 'Collaborate with your team or automate cuts via CLI.',
    badge: '03 · SHIP ANYWHERE',
    stageTitle: 'Apple Silicon & agentic exports',
    stageDesc:
      'Render 4K masters locally at 12× real time on Mac, connect Claude Code or Codex via MCP, or send XML timelines to Premiere and Resolve.',
    statusLabel: 'MCP + XML ready',
    cliCommand: 'npx cutline export ./master.cut --format prores --xml resolve',
  },
];

export const HOME_BENTO_ITEMS: ShowcaseItem[] = [
  {
    id: 'acoustics-spot',
    title: 'Acoustics Hardware Spot',
    subtitle: '0:30 · Studio Product Ad',
    meta: '0:30 · 4K · Studio Lighting',
    duration: '0:30',
    category: 'launch',
    categoryLabel: 'Launch',
    imageUrl: STITCH_IMAGES.product,
    imageAlt: 'Studio hardware spot',
    bentoSpan: 'md:col-span-7',
    imageHeightClass: 'h-64',
    recipePrompt:
      'Cut a 30-second hardware reveal film in 4K with studio lighting macro pans and tight rhythmic percussion.',
    cliCommand: 'npx cutline cut ./acoustics_raw.mov --preset hardware-spot --res 4k',
    scenes: [
      {
        index: '01',
        label: 'Anodized Shell Macro',
        duration: '6.5s',
        caption: 'Precision milled for quiet rooms.',
        visualNote: 'Slow push-in across brushed aluminum chamfer under soft rim light.',
      },
      {
        index: '02',
        label: 'Driver Assembly Cut',
        duration: '8.0s',
        caption: 'Zero resonance. Pure harmonic clarity.',
        visualNote: 'Beat-synced match cuts of internal acoustic baffling.',
      },
      {
        index: '03',
        label: 'Living Space Wide',
        duration: '9.5s',
        caption: 'Crafted by hand, cut to the beat.',
        visualNote: 'Warm afternoon sun sweep across oak desk setup.',
      },
      {
        index: '04',
        label: 'Monogram Endplate',
        duration: '6.0s',
        caption: 'Acoustics Series One — Now shipping.',
        visualNote: 'Clean serif title card over low-pass synth tail.',
      },
    ],
  },
  {
    id: 'paper-cut',
    title: 'Architectural Paper Cut',
    subtitle: '0:24 · Keyframed Collage',
    meta: '0:24 · Keyframed Motion',
    duration: '0:24',
    category: 'motion',
    categoryLabel: 'Motion',
    imageUrl: STITCH_IMAGES.collage,
    imageAlt: 'Tactile paper collage',
    bentoSpan: 'md:col-span-5',
    imageHeightClass: 'h-64',
    recipePrompt:
      'Create a tactile paper-collage explainer with keyframed callouts, 12fps stop-motion jitter, and warm narration.',
    cliCommand: 'npx cutline cut ./script.md --style paper-collage --fps 24',
    scenes: [
      {
        index: '01',
        label: 'Blueprint Fold',
        duration: '5.5s',
        caption: 'Every structure begins as a crease.',
        visualNote: 'Overhead stop-motion cardstock unfolding on warm kraft mat.',
      },
      {
        index: '02',
        label: 'Layer Stack Pop',
        duration: '7.0s',
        caption: 'Three modular layers, zero friction.',
        visualNote: 'Keyframed paper cutouts dropping in sequence on snare hits.',
      },
      {
        index: '03',
        label: 'Margin Callouts',
        duration: '6.5s',
        caption: 'Annotated live with hand-drawn ink.',
        visualNote: 'Red Hat Mono callout labels sliding from left margin.',
      },
      {
        index: '04',
        label: 'Studio Stamp',
        duration: '5.0s',
        caption: 'Architecture Release Q4.',
        visualNote: 'Embossed stamp freeze frame with subtle paper grain.',
      },
    ],
  },
  {
    id: 'saas-launch',
    title: 'SaaS Launch Film',
    subtitle: '0:45 · Isometric UI Zooms',
    meta: '0:45 · UI Zooms',
    duration: '0:45',
    category: 'launch',
    categoryLabel: 'Launch',
    imageUrl: STITCH_IMAGES.saasUi,
    imageAlt: 'SaaS product launch',
    bentoSpan: 'md:col-span-4',
    imageHeightClass: 'h-52',
    recipePrompt:
      'Cut a 45-second SaaS launch film with isometric UI zooms, synth swell, and crisp kinetic captions.',
    cliCommand: 'npx cutline cut ./screen_capture.mp4 --zooms isometric --captions clean',
    scenes: [
      {
        index: '01',
        label: 'Command Bar Entry',
        duration: '9.0s',
        caption: 'Start from a single sentence.',
        visualNote: 'Smooth spring zoom into central command palette.',
      },
      {
        index: '02',
        label: 'Timeline Cascade',
        duration: '14.0s',
        caption: 'Multi-track pacing assembled automatically.',
        visualNote: 'Isometric tilt tracking clips snapping to beat markers.',
      },
      {
        index: '03',
        label: 'Collaborator Cursor',
        duration: '12.0s',
        caption: 'Review notes synced in real time.',
        visualNote: 'Split viewport showing frame-accurate comment pin.',
      },
      {
        index: '04',
        label: '4K Render Finish',
        duration: '10.0s',
        caption: 'Ship your launch film today.',
        visualNote: 'Clean export sheet sliding into full-bleed wordmark.',
      },
    ],
  },
  {
    id: 'founders-podcast',
    title: 'Founders Podcast',
    subtitle: '0:38 · Multi-Speaker Cut',
    meta: '0:38 · 9:16 Auto-Reframe',
    duration: '0:38',
    category: 'podcast',
    categoryLabel: 'Podcast',
    imageUrl: STITCH_IMAGES.podcast,
    imageAlt: 'Founders podcast clip',
    bentoSpan: 'md:col-span-4',
    imageHeightClass: 'h-52',
    recipePrompt:
      'Extract the sharpest 38-second insight from our podcast, reframe 9:16, strip filler pauses, and add speaker labels.',
    cliCommand: 'npx cutline highlight ./ep42.mov --aspect 9:16 --speakers 2',
    scenes: [
      {
        index: '01',
        label: 'Hook Question',
        duration: '8.0s',
        caption: '"Why did you rebuild the engine?"',
        visualNote: 'Tight 9:16 active-speaker crop on host with clean lower-third.',
      },
      {
        index: '02',
        label: 'Founder Thesis',
        duration: '14.0s',
        caption: 'Latency kills creative flow.',
        visualNote: 'Instant J-cut transition to guest camera with bold captions.',
      },
      {
        index: '03',
        label: 'Reaction Two-Shot',
        duration: '9.0s',
        caption: 'From forty minutes to forty seconds.',
        visualNote: 'Balanced split-screen framing as both speakers laugh.',
      },
      {
        index: '04',
        label: 'Episode Card',
        duration: '7.0s',
        caption: 'Episode 42 · Full tape in bio.',
        visualNote: 'Waveform footer pulse over warm studio backdrop.',
      },
    ],
  },
  {
    id: 'mission-control',
    title: 'Mission Control 1969',
    subtitle: '1:12 · Archival Documentary',
    meta: '1:12 · Archival Cut',
    duration: '1:12',
    category: 'docu',
    categoryLabel: 'Documentary',
    imageUrl: STITCH_IMAGES.docuSpace,
    imageAlt: 'Mission control documentary',
    bentoSpan: 'md:col-span-4',
    imageHeightClass: 'h-52',
    recipePrompt:
      'Assemble a 72-second archival documentary cut with 35mm film grain, telemetry radio chatter, and ambient score.',
    cliCommand: 'npx cutline cut ./apollo_vault --grain 35mm --score ambient',
    scenes: [
      {
        index: '01',
        label: 'Console Warmup',
        duration: '16.0s',
        caption: 'Houston, telemetry loop is green.',
        visualNote: '16mm archival push across CRT phosphor monitors.',
      },
      {
        index: '02',
        label: 'CapCom Radio Cut',
        duration: '20.0s',
        caption: 'Thirty seconds to lunar contact.',
        visualNote: 'Alternating medium portraits of flight directors under tungsten lamps.',
      },
      {
        index: '03',
        label: 'Quiet Breath',
        duration: '18.0s',
        caption: 'Every room fell completely silent.',
        visualNote: 'Slow-motion room reaction synced to rising string drone.',
      },
      {
        index: '04',
        label: 'Archival Slate',
        duration: '18.0s',
        caption: 'July 20, 1969 · Restored in 4K.',
        visualNote: 'Typewriter timecode fade over monochrome horizon.',
      },
    ],
  },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    ...HOME_BENTO_ITEMS[0],
    title: 'Acoustics Spot',
    subtitle: '0:30 · Studio Product Ad',
  },
  {
    ...HOME_BENTO_ITEMS[1],
    title: 'Paper Cut',
    subtitle: '0:24 · Keyframed Collage',
  },
  {
    id: 'founder-reel',
    title: 'Founder Reel',
    subtitle: '0:45 · 9:16 Vertical',
    meta: '0:45 · 9:16 Vertical',
    duration: '0:45',
    category: 'podcast',
    categoryLabel: 'Podcast',
    imageUrl: STITCH_IMAGES.creator,
    imageAlt: 'Founder reel',
    imageFocalClass: 'object-cover object-[84%_22%] scale-125',
    recipePrompt:
      'Reframe our founder monologue to 9:16 vertical with studio voice cleanup and editorial subtitles.',
    cliCommand: 'npx cutline reframe ./keynote.mov --aspect 9:16 --voice-clean',
    scenes: [
      {
        index: '01',
        label: 'Studio Cold Open',
        duration: '10.0s',
        caption: 'We threw out the timeline.',
        visualNote: 'Crisp vertical portrait punch-in with clean eye-line lock.',
      },
      {
        index: '02',
        label: 'B-Roll Insert',
        duration: '14.0s',
        caption: 'Watch a cut assemble in ten seconds.',
        visualNote: 'Picture-in-picture workspace capture over shoulder.',
      },
      {
        index: '03',
        label: 'Voice Pickup',
        duration: '12.0s',
        caption: 'Corrected with zero re-recording.',
        visualNote: 'Seamless waveform splice with subtle room tone match.',
      },
      {
        index: '04',
        label: 'Call to Action',
        duration: '9.0s',
        caption: 'Try Cutline Studio on Mac.',
        visualNote: 'Minimalist end frame with subtle drop shadow.',
      },
    ],
  },
  HOME_BENTO_ITEMS[2],
  HOME_BENTO_ITEMS[3],
  HOME_BENTO_ITEMS[4],
];

export const QUICK_START_RECIPES: RecipeChip[] = [
  {
    id: 'recipe-launch',
    badge: 'RECIPE · 0:30',
    title: 'Product Launch',
    subtitle: 'UI zooms + kinetic titles',
    prompt:
      'Cut a 30-second SaaS launch film with isometric UI zooms, synth swell, and crisp captions.',
  },
  {
    id: 'recipe-podcast',
    badge: 'RECIPE · 9:16',
    title: 'Podcast Highlight',
    subtitle: 'Speaker tracking + subtitles',
    prompt:
      'Extract the sharpest 40-second insight from our podcast, reframe 9:16, and add speaker labels.',
  },
  {
    id: 'recipe-paper',
    badge: 'RECIPE · 0:24',
    title: 'Paper Explainer',
    subtitle: 'Cutouts + voice clone',
    prompt: 'Create a tactile paper-collage explainer with keyframed callouts and warm narration.',
  },
  {
    id: 'recipe-docu',
    badge: 'RECIPE · 1:00',
    title: 'Archival Docu-Cut',
    subtitle: 'Web B-roll + beat sync',
    prompt: 'Assemble a 60-second archival documentary cut with 35mm grain and ambient score.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'solo',
    name: 'Solo',
    monthlyPrice: '$12',
    annualPrice: '$8',
    description: 'Local Mac editing, captions, and 400 generative credits.',
    ctaLabel: 'Choose Solo',
    features: [
      'Native Apple Silicon timeline editor',
      'Automated captions & transcript trim',
      '400 generative cut & B-roll credits / mo',
      '1080p & 4K H.264 / HEVC exports',
    ],
  },
  {
    id: 'studio',
    name: 'Studio',
    monthlyPrice: '$39',
    annualPrice: '$24',
    description: '4K exports, voice cloning, web B-roll, and 1,500 credits.',
    ctaLabel: 'Choose Studio',
    highlighted: true,
    badge: 'Popular',
    features: [
      '4K ProRes 422 & lossless audio masters',
      'Studio voice cloning for script pickups',
      '1,500 generative credits + web B-roll',
      'XML export to Premiere, FCP & Resolve',
    ],
  },
  {
    id: 'team',
    name: 'Team',
    monthlyPrice: '$99',
    annualPrice: '$69',
    description: 'Shared workspaces, review links, and 5,000 credits.',
    ctaLabel: 'Choose Team',
    features: [
      'Shared brand kits, LUTs & motion presets',
      'Frame-accurate client review links',
      '5,000 pooled generative credits / mo',
      'Claude Code & Codex MCP server access',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'devices',
    question: 'Which devices does Cutline run on?',
    answer: 'Any desktop browser with Chrome, plus a native Apple Silicon Mac app.',
    defaultOpen: true,
  },
  {
    id: 'agents',
    question: 'Can AI agents drive the editor?',
    answer: 'Yes—connect Claude Code, Codex, or any MCP-compatible agent directly to Cutline.',
    defaultOpen: true,
  },
  {
    id: 'nle-export',
    question: 'Can I move a Cutline timeline into Premiere Pro or DaVinci Resolve?',
    answer:
      'Every cut is stored as a non-destructive multi-track timeline. Export standard FCPXML or Premiere XML alongside your original camera files at any point.',
  },
  {
    id: 'local-privacy',
    question: 'Do raw camera files stay on my Mac?',
    answer:
      'Yes. Cutline Studio renders proxies and 4K ProRes masters locally on Apple Silicon without uploading source footage to cloud buckets.',
  },
];

export const STUDIO_EXPORTS = [
  {
    id: 'prores',
    label: 'Apple ProRes 422 HQ',
    spec: '3840 × 2160 · 24 fps · 12× real-time local render',
    command: 'npx cutline export ./film.cut --codec prores422hq --res 4k',
  },
  {
    id: 'resolve',
    label: 'DaVinci Resolve XML',
    spec: 'Non-destructive multi-track timeline + LUT sidecar',
    command: 'npx cutline export ./film.cut --xml resolve --include-stems',
  },
  {
    id: 'mcp',
    label: 'MCP Agent Bridge',
    spec: 'Connect Claude Code or Codex over local stdio / socket',
    command: 'npx cutline mcp --workspace ./studio-project',
  },
];
