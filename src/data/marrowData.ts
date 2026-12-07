export type MarqueeCategory =
  | 'Launch video'
  | 'Explainer'
  | 'Social post'
  | 'Tutorial'
  | 'Product demo'
  | 'Product ad'
  | 'App demo'
  | 'Promo'
  | 'Walkthrough'
  | 'Feature reel';

export const MARQUEE_ROW_1: MarqueeCategory[] = [
  'Launch video',
  'Explainer',
  'Social post',
  'Tutorial',
  'Product demo',
];

export const MARQUEE_ROW_2: MarqueeCategory[] = [
  'Product ad',
  'App demo',
  'Promo',
  'Walkthrough',
  'Feature reel',
];

export interface SampleTab {
  id: string;
  label: string;
  lead: string;
  beforeCaption: string;
  beforeVideo?: string;
  afterVideo?: string;
}

export const SAMPLE_TABS: SampleTab[] = [
  {
    id: 'clipping',
    label: 'Clipping',
    lead: 'A long recording, cut into a vertical short.',
    beforeCaption: 'The source footage',
    beforeVideo: '/media/sample-clipping-before.mp4',
    afterVideo: '/media/cap-shorts.mp4',
  },
  {
    id: 'talking-head',
    label: 'Talking head',
    lead: 'A raw talking-head take, tightened and captioned.',
    beforeCaption: 'The raw take',
  },
  {
    id: 'podcast',
    label: 'Podcast',
    lead: 'A two-person podcast with speaker layouts.',
    beforeCaption: 'The full recording',
  },
  {
    id: 'split-screen',
    label: 'Split screen',
    lead: 'Two speakers, one stacked frame.',
    beforeCaption: 'Two separate camera feeds',
  },
  {
    id: 'interview',
    label: 'Interview',
    lead: 'An interview cut down to its strongest answers.',
    beforeCaption: 'The full interview',
  },
  {
    id: 'explainer',
    label: 'Explainer',
    lead: 'Screen capture and voiceover, paced and titled.',
    beforeCaption: 'The raw capture',
  },
  {
    id: 'product-demo',
    label: 'Product demo',
    lead: 'A rough screen recording turned into a clean demo.',
    beforeCaption: 'The raw recording',
  },
  {
    id: 'product-launch',
    label: 'Product launch',
    lead: 'Launch footage shaped into a short announcement.',
    beforeCaption: 'The source footage',
  },
  {
    id: 'animation',
    label: 'Animation',
    lead: 'Motion graphics timed to a voiceover.',
    beforeCaption: 'The storyboard and assets',
  },
];

export interface WorkflowStep {
  id: 'import' | 'describe' | 'review' | 'export';
  title: string;
  description: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'import',
    title: 'Import',
    description: 'Drop in clips. Marrow transcribes and indexes them on your computer.',
  },
  {
    id: 'describe',
    title: 'Describe',
    description: 'Brief it in plain words, the way you would brief a human editor.',
  },
  {
    id: 'review',
    title: 'Review',
    description: 'Marrow watches the cut and flags weak pacing, jumps and dead air.',
  },
  {
    id: 'export',
    title: 'Export',
    description: 'Send it out in any size, or finish it in your usual editor.',
  },
];

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  videoSrc: string;
  objectFit: 'cover' | 'contain';
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'moving-captions',
    title: 'Moving captions',
    description: 'Word by word, timed to the voice, kept clear of faces.',
    videoSrc: '/media/cap-moving-captions.mp4',
    objectFit: 'contain',
  },
  {
    id: 'punch-zoom',
    title: 'Punch-in zooms',
    description: 'A quick push on the line that matters.',
    videoSrc: '/media/cap-punch-zoom.mp4',
    objectFit: 'cover',
  },
  {
    id: 'vertical-reframe',
    title: 'Vertical reframe',
    description: 'Landscape in, 9:16 out, framed on whoever is speaking.',
    videoSrc: '/media/cap-reframe.mp4',
    objectFit: 'contain',
  },
  {
    id: 'speaker-layouts',
    title: 'Speaker layouts',
    description: 'Stacked, side by side, picture in picture or a face circle.',
    videoSrc: '/media/cap-speaker-layouts.mp4',
    objectFit: 'contain',
  },
  {
    id: 'transitions',
    title: 'Transitions with sound',
    description: 'Whip pans, burns and zooms, each with its own audio hit.',
    videoSrc: '/media/cap-transitions.mp4',
    objectFit: 'cover',
  },
  {
    id: 'film-looks',
    title: 'Film looks',
    description: 'Film, VHS, noir, or bring your own LUT.',
    videoSrc: '/media/cap-film-looks.mp4',
    objectFit: 'cover',
  },
  {
    id: 'motion-titles',
    title: 'Motion titles',
    description: 'Rise, pop and typewriter, with real easing.',
    videoSrc: '/media/cap-motion-titles.mp4',
    objectFit: 'cover',
  },
  {
    id: 'text-behind',
    title: 'Text behind the subject',
    description: 'The background is cut out so titles sit behind the speaker.',
    videoSrc: '/media/cap-text-behind.mp4',
    objectFit: 'cover',
  },
  {
    id: 'shorts',
    title: 'Shorts from long episodes',
    description: 'Finds the best moments and cuts each into a vertical clip.',
    videoSrc: '/media/cap-shorts.mp4',
    objectFit: 'contain',
  },
];

export const INTEGRATIONS = [
  {
    heading: 'Runs on the agent you already use',
    items: ['Your own AI coding agent', 'Signed in under your account'],
  },
  {
    heading: 'Bring footage from',
    items: ['Your computer', 'Cloud drive', 'Photo library', 'Video and social links'],
  },
  {
    heading: 'Finish it in',
    items: ['Premiere Pro', 'Final Cut Pro', 'DaVinci Resolve', 'SRT and VTT captions'],
  },
];

export const STATEMENT_PILLS = [
  'No AI credits to buy',
  'Same edits with any agent',
  'Runs under your own account',
];

export const REVIEWS = [
  {
    quote:
      '“I describe the edit, make coffee, and come back to a clean cut with captions already on. It replaced three tools for me.”',
    cite: 'Jane Doe · Podcast host · Sample review',
  },
  {
    quote:
      '“The timeline is a real one, so when the agent gets something wrong I just drag the clip. That’s why I trust it.”',
    cite: 'John Smith · Freelance editor · Sample review',
  },
  {
    quote:
      '“I turned a 40 minute webinar into five vertical shorts in one sitting. Paying once instead of monthly sealed it.”',
    cite: 'Alex Placeholder · Course creator · Sample review',
  },
  {
    quote:
      '“My footage staying on my machine mattered for client work. Marrow was the first AI editor I could actually use.”',
    cite: 'Sam Example · Agency founder · Sample review',
  },
];

export const PRICING_FEATURES = [
  'Unlimited edits and exports, no watermark',
  'Every feature, export up to 4K',
  'Lifetime license, updates included',
  'Footage stays on your computer',
  '30 day refund',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What is Marrow?',
    answer:
      'Marrow is an AI video editor for your desktop. You add footage, describe the edit in plain words, and your agent builds it on a normal timeline you can still adjust by hand.',
  },
  {
    question: 'How does Marrow work?',
    answer:
      'Marrow prepares your clips locally, then your agent reads the transcript and project and edits the timeline while you watch. Drag, trim or ask for changes any time. When it looks right, export or hand off to another editor.',
  },
  {
    question: 'How do I buy Marrow?',
    answer: 'Click Buy to open checkout. After payment, you’ll receive a download link by email.',
  },
  {
    question: 'Which computers does Marrow run on?',
    answer:
      'Any Mac on macOS 13 or later, Apple silicon or Intel. Windows 10 or 11 (64-bit) is in beta and included in the same purchase.',
  },
  {
    question: 'Do I need my own AI agent?',
    answer: 'Yes. Marrow doesn’t sell AI credits; editing runs under your own account.',
  },
  {
    question: 'Does Marrow upload my footage?',
    answer:
      'Your clips, projects and exports stay on your computer, and transcription runs locally. Your agent sees only what it needs to edit: your request, its own steps and the transcript lines it reads. Optional diagnostics can be switched off in Settings.',
  },
  {
    question: 'How much does Marrow cost?',
    answer:
      '$79, paid once and before tax, with updates included. No subscription and no credits to buy.',
  },
  {
    question: 'Can I still edit the timeline by hand?',
    answer:
      'Always. The agent builds a standard timeline of clips, captions and audio, and undo covers its changes too.',
  },
  {
    question: 'What can Marrow export?',
    answer:
      'MP4, MOV (ProRes), WebM and GIF in 1080p or 4K, in 16:9, 9:16, 1:1 or 4:5, plus SRT and WebVTT captions and project files for Premiere Pro, Final Cut Pro and DaVinci Resolve.',
  },
];

export const PROMPT_CHIPS = ['Launch film', 'Podcast to shorts', 'Product demo', 'Reel'];

export const PROMPT_EXAMPLES = [
  'Cut the pauses and add captions',
  'Turn this episode into three vertical shorts',
  'Make a 30 second product demo with a title card',
];

export const TEAMS_FAQS: FaqItem[] = [
  {
    question: 'Can we share one license?',
    answer:
      'No. Each person using Marrow needs their own license, which keeps pricing simple and predictable.',
  },
  {
    question: 'Can we buy as a company?',
    answer: 'Yes. Choose Company on the Buy page and enter your company name with your order.',
  },
  {
    question: 'Do you offer volume pricing?',
    answer: 'Tell us how many seats you need through the contact page and we will get back to you.',
  },
  {
    question: 'Where does our footage go?',
    answer: 'Nowhere. Marrow edits on the computer you install it on.',
  },
];

export const CHANGELOG_RELEASES = [
  {
    label: 'Latest',
    tag: 'Beta',
    title: 'Captions and titles',
    items: [
      'Moving captions that follow the speech',
      'Motion titles for the start of a video and for each part',
      'Text behind the subject',
    ],
  },
  {
    label: 'Earlier',
    tag: 'Beta',
    title: 'Framing and pacing',
    items: [
      'Punch-in zooms for emphasis',
      'Vertical reframe for 9:16 video',
      'Speaker layouts and shorts from long episodes',
    ],
  },
  {
    label: 'Look and sound',
    tag: 'Beta',
    title: 'Style',
    items: ['Film looks across the whole cut', 'Transitions with sound'],
  },
  {
    label: 'First beta',
    tag: 'Beta',
    title: 'The editor',
    items: [
      'Describe the edit and the agent cuts it on a real timeline',
      'Marrow reviews the cut and flags weak pacing, jumps and dead air',
      'Export in any size, up to 4K, for macOS and Windows',
    ],
  },
];

export const COMPARE_ROWS = [
  ['Describe edits in plain words', 'Yes', 'No', 'Yes'],
  ['Real timeline you can adjust', 'Yes', 'Yes', 'Rarely'],
  ['Reviews its own cut', 'Yes', 'No', 'Varies'],
  ['Footage stays on your computer', 'Yes', 'Yes', 'Varies'],
  ['Pricing', '$79 once', 'Varies', 'Varies'],
];

export const CONTACT_TOPICS = [
  'Support',
  'Sales or teams',
  'Refund request',
  'Press',
  'Something else',
];

export const PRIVACY_SECTIONS = [
  {
    num: 1,
    title: 'Who we are',
    body: 'Marrow is a desktop video editor. In this policy, “we” and “us” means the Marrow team.',
  },
  {
    num: 2,
    title: 'Information we collect',
    body: 'When you buy, we collect your name, email address and company name if you buy as a company. When you contact us, we collect what you send.',
  },
  {
    num: 3,
    title: 'How we use it',
    body: 'We use this information to issue your license, send your download link, answer your messages and tell you about updates to your purchase.',
  },
  {
    num: 4,
    title: 'Your footage and projects',
    body: 'Marrow edits on your computer. We do not receive or store your footage or projects.',
  },
  {
    num: 5,
    title: 'AI agent providers',
    body: 'Edits run on your own AI agent account. What you send to that provider is governed by its terms and privacy policy, not ours.',
  },
  {
    num: 6,
    title: 'Payments',
    body: 'Payments are processed by our merchant of record. We do not receive your full payment card details.',
  },
  {
    num: 7,
    title: 'Sharing',
    body: 'We do not sell your information. We share it only with providers who help us run the service, such as payments and email, and where the law requires it.',
  },
  {
    num: 8,
    title: 'Retention',
    body: 'We keep purchase records for as long as we need them to support your license, handle refunds and meet legal obligations.',
  },
  {
    num: 9,
    title: 'Your rights',
    body: 'Depending on where you live, you may have the right to access, correct or delete your information. Contact us to make a request.',
  },
  {
    num: 10,
    title: 'Changes',
    body: 'If we change this policy, we will update the date at the top of this page.',
  },
  {
    num: 11,
    title: 'Contact',
    body: 'Questions about privacy can be sent through the contact page.',
  },
];

export const TERMS_SECTIONS = [
  {
    num: 1,
    title: 'Agreement',
    body: 'By buying or using Marrow, you agree to these terms.',
  },
  {
    num: 2,
    title: 'License',
    body: 'Marrow Lifetime is a one time purchase. It gives you a non-exclusive, non-transferable license to use the software for as long as it is offered, with updates included.',
  },
  {
    num: 3,
    title: 'Seats and company use',
    body: 'Each person who uses Marrow needs their own license. If you buy for a company, the license is for the seats you purchased.',
  },
  {
    num: 4,
    title: 'Beta software',
    body: 'Marrow is in beta. Features may change, and the software may contain bugs. Keep backups of your footage and projects.',
  },
  {
    num: 5,
    title: 'Updates',
    body: 'Updates are included in your license. We may change or remove features as the product develops.',
  },
  {
    num: 6,
    title: 'Acceptable use',
    body: 'Use Marrow only with content you have the right to edit. Do not copy, resell, sublicense or reverse engineer the software.',
  },
  {
    num: 7,
    title: 'Your content',
    body: 'Your footage and projects stay yours. We claim no rights over them.',
  },
  {
    num: 8,
    title: 'Third-party services',
    body: 'Edits run on your own AI agent plan and are subject to that provider’s limits and terms. We are not responsible for third-party services.',
  },
  {
    num: 9,
    title: 'Payments, taxes and refunds',
    body: 'Prices are shown before tax. Local tax is added at checkout. Payments are handled by our merchant of record. Refunds are described in our Refund Policy.',
  },
  {
    num: 10,
    title: 'Disclaimer',
    body: 'Marrow is provided “as is”, without warranties of any kind, to the extent the law allows.',
  },
  {
    num: 11,
    title: 'Limitation of liability',
    body: 'To the extent the law allows, we are not liable for indirect or consequential losses, or for loss of data or footage.',
  },
  {
    num: 12,
    title: 'Termination',
    body: 'We may end your license if you break these terms. You can stop using Marrow at any time.',
  },
  {
    num: 13,
    title: 'Changes',
    body: 'We may update these terms. Continued use after an update means you accept the new terms.',
  },
  {
    num: 14,
    title: 'Contact',
    body: 'Questions about these terms can be sent through the contact page.',
  },
];

export const REFUND_SECTIONS = [
  {
    num: 1,
    title: 'Eligibility',
    body: 'If Marrow isn’t right for you, you can ask for a refund within 30 days of purchase.',
  },
  {
    num: 2,
    title: 'How to request',
    body: 'Send a request through the contact page and choose “Refund request”. Include the email you used to buy.',
  },
  {
    num: 3,
    title: 'Several seats',
    body: 'You can ask for a refund of all seats from one order.',
  },
  {
    num: 4,
    title: 'Taxes',
    body: 'Tax collected at checkout is refunded with the purchase price.',
  },
  {
    num: 5,
    title: 'Timing',
    body: 'Once approved, refunds are issued through our merchant of record. How long it takes to reach your account depends on your bank or card provider.',
  },
  {
    num: 6,
    title: 'Questions',
    body: 'If something isn’t covered here, contact us and we will help.',
  },
];
