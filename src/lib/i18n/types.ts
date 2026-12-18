export type Locale = "id" | "en";

export interface NavItem {
  label: string;
  href: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  proofBadge: string;
  icon: "wifiSlash" | "coffeeBean" | "printer" | "storefront";
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface ScreenshotItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface PlanTier {
  id: "free" | "plus" | "pro";
  name: string;
  price: string;
  period: string;
  summary: string;
  highlighted?: boolean;
  badge?: string;
  limits: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Dictionary {
  locale: Locale;
  htmlLang: string;
  skipToContent: string;
  brandName: string;
  brandTag: string;
  switchLanguageLabel: string;
  switchLanguageShort: string;
  nav: {
    items: NavItem[];
    ctaLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    homeLabel: string;
  };
  seo: {
    homeTitle: string;
    homeDescription: string;
    privacyTitle: string;
    privacyDescription: string;
    termsTitle: string;
    termsDescription: string;
    deletionTitle: string;
    deletionDescription: string;
    feedbackTitle: string;
    feedbackDescription: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subheadline: string;
    primaryCta: string;
    proofLine: string;
    screenshotAlt: string;
    statusBadge: string;
  };
  problem: {
    eyebrow: string;
    heading: string;
    description: string;
    painsTitle: string;
    pains: string[];
    solutionsTitle: string;
    solutions: string[];
  };
  benefits: {
    eyebrow: string;
    heading: string;
    subheadline: string;
    items: BenefitItem[];
  };
  taglineReveal: {
    eyebrow: string;
    text: string;
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    subheadline: string;
    steps: StepItem[];
  };
  proof: {
    eyebrow: string;
    heading: string;
    subheadline: string;
    screenshots: ScreenshotItem[];
    plansEyebrow: string;
    plansHeading: string;
    plansSubheadline: string;
    trialNote: string;
    plans: PlanTier[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    subheadline: string;
    items: FaqItem[];
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    subheadline: string;
    primaryCta: string;
    riskReversal: string[];
  };
  footer: {
    description: string;
    productHeading: string;
    legalHeading: string;
    contactHeading: string;
    privacyLabel: string;
    termsLabel: string;
    deletionLabel: string;
    feedbackLabel: string;
    copyright: string;
    backToHome: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    updatedAt: string;
    intro: string;
    sections: LegalSection[];
  };
  terms: {
    eyebrow: string;
    title: string;
    updatedAt: string;
    intro: string;
    sections: LegalSection[];
  };
  accountDeletion: {
    eyebrow: string;
    title: string;
    updatedAt: string;
    intro: string;
    inAppHeading: string;
    inAppSteps: string[];
    dataHeading: string;
    dataDeletedTitle: string;
    dataDeleted: string[];
    dataRetainedTitle: string;
    dataRetained: string[];
    webRequestHeading: string;
    webRequestBody: string;
    webRequestButton: string;
    emailSubject: string;
    feedbackLinkLabel: string;
  };
  feedback: {
    eyebrow: string;
    title: string;
    intro: string;
    emptyNoticeTitle: string;
    emptyNoticeBody: string;
    directFormLabel: string;
    directEmailLabel: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      categoryLabel: string;
      categories: { value: string; label: string }[];
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      submittingButton: string;
    };
    validation: {
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      messageRequired: string;
      messageTooShort: string;
    };
    status: {
      successTitle: string;
      successBody: string;
      sendAnother: string;
      errorGeneric: string;
      errorNotConfigured: string;
      errorTooFast: string;
      errorRateLimit: string;
    };
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHome: string;
    openFeedback: string;
  };
}
