export type SubPageId =
  | 'buy'
  | 'teams'
  | 'changelog'
  | 'blog'
  | 'features'
  | 'compare'
  | 'audience'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'refunds';

export type RouteState =
  | { kind: 'page'; pageId: SubPageId; title: string }
  | { kind: 'home'; anchor: string | null };

export const DEFAULT_DOCUMENT_TITLE = 'Marrow: the AI video editor you talk to';

export const SUBPAGE_TITLES: Record<SubPageId, string> = {
  buy: 'Buy Marrow',
  teams: 'Marrow for teams',
  changelog: 'Changelog',
  blog: 'Blog',
  features: 'Features',
  compare: 'Compare editors',
  audience: 'Who it’s for',
  about: 'About Marrow',
  contact: 'Contact',
  privacy: 'Privacy Policy',
  terms: 'Terms of Service',
  refunds: 'Refund Policy',
};

export function parseRoute(hash: string): RouteState {
  const clean = hash.replace(/^#/, '').trim();
  if (clean && clean in SUBPAGE_TITLES) {
    const pageId = clean as SubPageId;
    return {
      kind: 'page',
      pageId,
      title: `${SUBPAGE_TITLES[pageId]} · Marrow`,
    };
  }
  return {
    kind: 'home',
    anchor: clean || null,
  };
}

export const LICENSE_UNIT_PRICE = 79;
export const MIN_LICENSES = 1;
export const MAX_LICENSES = 10;

export function clampLicenses(current: number, delta: number): number {
  const next = current + delta;
  return Math.min(MAX_LICENSES, Math.max(MIN_LICENSES, next));
}

export function calculateOrderTotal(licenses: number, unitPrice = LICENSE_UNIT_PRICE): {
  quantity: number;
  subtotal: number;
  total: number;
  formattedTotal: string;
} {
  const quantity = Math.min(MAX_LICENSES, Math.max(MIN_LICENSES, Math.floor(licenses)));
  const total = quantity * unitPrice;
  return {
    quantity,
    subtotal: total,
    total,
    formattedTotal: `$${total}`,
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export interface CheckoutFormInput {
  buyerType: 'individual' | 'company';
  fullName: string;
  companyName: string;
  email: string;
}

export interface ValidationResult {
  valid: boolean;
  errorField?: 'fullName' | 'companyName' | 'email' | 'message';
  message: string;
}

export function validateCheckoutForm(input: CheckoutFormInput): ValidationResult {
  if (!input.fullName.trim()) {
    return {
      valid: false,
      errorField: 'fullName',
      message: 'Enter your name.',
    };
  }
  if (input.buyerType === 'company' && !input.companyName.trim()) {
    return {
      valid: false,
      errorField: 'companyName',
      message: 'Enter your company name.',
    };
  }
  if (!isValidEmail(input.email)) {
    return {
      valid: false,
      errorField: 'email',
      message: 'Enter a valid email so we know where to send your link.',
    };
  }
  return {
    valid: true,
    message: 'Payment isn’t connected yet. Connect your checkout link to this button.',
  };
}

export interface ContactFormInput {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export function validateContactForm(input: ContactFormInput): ValidationResult {
  if (!input.name.trim()) {
    return {
      valid: false,
      errorField: 'fullName',
      message: 'Enter your name.',
    };
  }
  if (!isValidEmail(input.email)) {
    return {
      valid: false,
      errorField: 'email',
      message: 'Enter a valid email.',
    };
  }
  if (!input.message.trim()) {
    return {
      valid: false,
      errorField: 'message',
      message: 'Write a message.',
    };
  }
  return {
    valid: true,
    message: 'Messages aren’t connected yet. Connect your form service to this button.',
  };
}

export function computeMarqueeHue(label: string): number {
  return (label.charCodeAt(0) * 13 + label.length * 41) % 360;
}

export function shouldShowStickyBar(
  scrollY: number,
  pricingTop: number,
  innerHeight: number
): boolean {
  return scrollY > 700 && pricingTop > innerHeight * 0.8;
}
