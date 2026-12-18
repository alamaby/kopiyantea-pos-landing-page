import type { Dictionary } from "./types";

// Note: All visible copy intentionally avoids hyphen characters per B1 copy rules.
export const enDictionary: Dictionary = {
  locale: "en",
  htmlLang: "en",
  skipToContent: "Skip to main content",
  brandName: "KopiyanteaPOS",
  brandTag: "Android point of sale for coffee shops",
  switchLanguageLabel: "Switch language to Bahasa Indonesia",
  switchLanguageShort: "ID",
  nav: {
    items: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Plans", href: "#plans" },
      { label: "FAQ", href: "#faq" },
    ],
    ctaLabel: "Download on Google Play",
    menuOpenLabel: "Open navigation menu",
    menuCloseLabel: "Close navigation menu",
    homeLabel: "Home",
  },
  seo: {
    homeTitle: "KopiyanteaPOS | Android coffee shop POS built to work offline",
    homeDescription:
      "Android point of sale for coffee shops. Keep taking orders without internet, print Bluetooth thermal receipts, track recipe inventory, and manage multiple branches.",
    privacyTitle: "Privacy policy | KopiyanteaPOS",
    privacyDescription:
      "How KopiyanteaPOS collects, stores, protects, and deletes account and shop operational data.",
    termsTitle: "Terms of service | KopiyanteaPOS",
    termsDescription:
      "Terms governing the use of the KopiyanteaPOS Android point of sale application and plan limits.",
    deletionTitle: "Account and data deletion | KopiyanteaPOS",
    deletionDescription:
      "Step by step instructions to delete your KopiyanteaPOS account inside the app or by support request.",
    feedbackTitle: "Feedback and support | KopiyanteaPOS",
    feedbackDescription:
      "Send feature requests, report technical issues, or ask questions about KopiyanteaPOS.",
  },
  hero: {
    eyebrow: "Android point of sale for coffee and tea shops",
    headlineLine1: "Coffee shop checkout that keeps running",
    headlineLine2: "when the internet drops",
    subheadline:
      "Take orders, deduct recipe stock automatically, and print 58mm or 80mm Bluetooth receipts from any Android phone or tablet. Data syncs across every branch once signal returns.",
    primaryCta: "Download on Google Play",
    proofLine:
      "Start free for up to 50 products and 100 transactions per month. Includes a 30 day Plus trial with no credit card required.",
    screenshotAlt:
      "KopiyanteaPOS Android cashier screen showing coffee menu items and an active cart summary",
    statusBadge: "Stored locally with automatic sync",
  },
  problem: {
    eyebrow: "Daily friction behind the bar",
    heading: "The morning rush cannot wait for WiFi to recover",
    description:
      "Many cloud registers stall whenever shop connectivity slows down. KopiyanteaPOS writes locally first so baristas keep moving and financial records stay intact.",
    painsTitle: "Where typical registers slow you down",
    pains: [
      "Checkout freezes whenever shop WiFi drops during peak hours",
      "Coffee, milk, and syrup counts drift because stock is reconciled manually at closing",
      "Branch pricing, local tax rules, and bank transfer totals stay scattered across outlets",
    ],
    solutionsTitle: "How KopiyanteaPOS handles it",
    solutions: [
      "Every sale saves to local SQLite first and delivers through a background outbox queue",
      "Products link directly to ingredient recipes so stock updates automatically on every checkout",
      "Branch prices, tax rates, transfer accounts, and sales reports stay organized per business",
    ],
  },
  benefits: {
    eyebrow: "Built for real coffee shop workflows",
    heading: "Four operational wins from the first shift",
    subheadline:
      "Designed for fast counter service, accurate ingredient tracking, and clear daily reporting.",
    items: [
      {
        id: "offline",
        title: "Keep ringing orders without internet",
        description:
          "Cashiers can build carts, apply discounts, and finalize sales even while offline. A durable background queue syncs records to the cloud automatically once connectivity returns.",
        proofBadge: "Local SQLite storage with outbox sync",
        icon: "wifiSlash",
      },
      {
        id: "recipe",
        title: "Deduct ingredients automatically by recipe",
        description:
          "Attach coffee grams, milk volume, or syrup portions to each drink. Every sale appends a clear inventory movement so low stock alerts and audits stay reliable.",
        proofBadge: "Event based stock movement ledger",
        icon: "coffeeBean",
      },
      {
        id: "printer",
        title: "Print thermal receipts and QRIS in one tap",
        description:
          "Connect standard 58mm or 80mm ESC/POS Bluetooth thermal printers. Include your shop logo, drink modifiers, transfer account details, and static branch QRIS on printed receipts.",
        proofBadge: "Supports 58mm and 80mm thermal paper",
        icon: "printer",
      },
      {
        id: "branches",
        title: "Run multiple branches with clear role access",
        description:
          "Configure branch price overrides, inclusive or exclusive tax rates, and owner or cashier roles. Review daily revenue, average ticket size, payment breakdown, and top sellers in one view.",
        proofBadge: "Isolated tenant data per organization",
        icon: "storefront",
      },
    ],
  },
  taglineReveal: {
    eyebrow: "Built for uninterrupted service",
    text: "Peak hours are no time to stare at a loading screen. Let your baristas focus on every cup while inventory and branch reports stay in order.",
  },
  howItWorks: {
    eyebrow: "Three steps to open",
    heading: "Ready for your first receipt in minutes",
    subheadline:
      "No proprietary terminal hardware required. Start with the Android phone or tablet already on your counter.",
    steps: [
      {
        number: "01",
        title: "Create your shop and branch",
        description:
          "Install from Google Play, sign in to your account, and enter your shop name, branch tax settings, and bank transfer accounts.",
      },
      {
        number: "02",
        title: "Add menu items, modifiers, and recipes",
        description:
          "Set up drinks with cup size, sweetness, or topping options, then link ingredients so inventory deducts automatically on every order.",
      },
      {
        number: "03",
        title: "Take orders and print receipts",
        description:
          "Pair a Bluetooth thermal printer when needed, accept cash, QRIS, or bank transfers, and review sales summaries anytime.",
      },
    ],
  },
  proof: {
    eyebrow: "Real app screens",
    heading: "High contrast dark interface built for long shifts",
    subheadline:
      "Designed with readable spacing and color blind safe status indicators that always pair color with icons and text labels.",
    screenshots: [
      {
        id: "cashier",
        src: "/images/screenshots/pos-cashier.png",
        alt: "KopiyanteaPOS cashier screen with coffee menu grid and active cart",
        title: "Fast counter checkout",
        caption: "Quick menu search, category filters, and floating cart summary.",
      },
      {
        id: "receipt",
        src: "/images/screenshots/pos-receipt.png",
        alt: "KopiyanteaPOS payment confirmation screen with thermal print action",
        title: "Instant receipt print",
        caption: "Clear tax calculation, change due, and one tap Bluetooth printing.",
      },
      {
        id: "reports",
        src: "/images/screenshots/pos-reports.png",
        alt: "KopiyanteaPOS daily revenue report and payment method breakdown",
        title: "Clear daily reports",
        caption: "Revenue totals, order count, average ticket, and payment mix.",
      },
      {
        id: "sync",
        src: "/images/screenshots/pos-sync.png",
        alt: "KopiyanteaPOS sync status and outbox queue screen",
        title: "Transparent sync queue",
        caption: "Inspect the latest sync timestamp and pending queue at a glance.",
      },
    ],
    plansEyebrow: "Transparent plans",
    plansHeading: "Start free and upgrade only when your shop grows",
    plansSubheadline:
      "Every new account includes a 30 day free Plus trial. Returning to the Free plan never deletes your historical data.",
    trialNote:
      "Plan tiers are shown for reference. Subscription billing follows official in app channel availability.",
    plans: [
      {
        id: "free",
        name: "Free",
        price: "$0",
        period: "forever",
        summary: "Ideal for solo shop owners and early counter operations.",
        limits: [
          "Up to 50 active products",
          "Up to 100 transactions per month",
          "1 organization and 1 branch",
          "0 additional staff seats",
          "Offline checkout and Bluetooth thermal receipts",
        ],
      },
      {
        id: "plus",
        name: "Plus",
        price: "$1.99",
        period: "per month",
        summary: "Built for active shops with baristas and steady daily volume.",
        highlighted: true,
        badge: "30 day free trial",
        limits: [
          "Up to 500 active products",
          "Up to 1,000 transactions per month",
          "1 organization",
          "Up to 2 staff seats per branch",
          "Recipe inventory deduction, modifiers, and 30 day reports",
        ],
      },
      {
        id: "pro",
        name: "Pro",
        price: "$4.99",
        period: "per month",
        summary: "Built for growing coffee chains across multiple branches.",
        limits: [
          "Unlimited products and transactions",
          "3 branches included with flexible branch expansion",
          "Up to 5 organizations under one account",
          "Up to 10 staff seats per branch",
          "Branch price overrides, per branch taxes, and shared transfer accounts",
        ],
      },
    ],
  },
  faq: {
    eyebrow: "Frequently asked questions",
    heading: "Clear answers before you install",
    subheadline:
      "Operational and technical questions coffee shop owners ask most often.",
    items: [
      {
        question: "Does KopiyanteaPOS keep working when shop internet goes down?",
        answer:
          "Yes. Order entry, tax calculation, recipe stock deduction, and thermal receipt printing all run locally on your device. Once the connection returns, queued records sync automatically to the server.",
      },
      {
        question: "Which Bluetooth thermal receipt printers are supported?",
        answer:
          "KopiyanteaPOS works with standard 58mm and 80mm ESC/POS Bluetooth thermal printers, including shop logos, drink modifiers, transfer bank details, and static branch QRIS printing.",
      },
      {
        question: "Does the Free plan expire after a trial period?",
        answer:
          "No. The Free plan stays free with up to 50 products and 100 transactions per month for 1 organization. Every new account also receives one free 30 day Plus trial.",
      },
      {
        question: "What happens to my records if I downgrade back to Free?",
        answer:
          "All existing transactions, products, customer entries, and stock logs remain intact and readable. Downgrading is strictly non destructive and never removes your business history.",
      },
      {
        question: "Can one account manage multiple coffee shop branches?",
        answer:
          "Yes. The Pro plan includes 3 branches with optional expansion, supporting branch specific pricing, custom tax settings, and staff role assignments.",
      },
      {
        question: "How do drink modifiers like cup size or sweetness level work?",
        answer:
          "Create single choice or multi choice modifier groups with optional price adjustments and bind them to any drink. Selected options appear clearly in the cart, order history, and printed receipt.",
      },
      {
        question: "Does the app adapt to both Android phones and tablets?",
        answer:
          "Yes. The layout adapts automatically from compact phones with a floating cart bar to larger tablets displaying the menu grid and cart panel side by side.",
      },
      {
        question: "How is business data isolated and how can I delete my account?",
        answer:
          "Each organization is isolated at the database level with strict Row Level Security. You can permanently delete your account inside Settings in the app or through the Account Deletion page on this site.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Ready for your counter",
    heading: "Keep every shift faster and every record clear",
    subheadline:
      "Install KopiyanteaPOS on your Android phone or tablet and start your free 30 day Plus trial.",
    primaryCta: "Download on Google Play",
    riskReversal: [
      "Start free with no credit card",
      "30 day Plus trial included",
      "Zero data loss on plan downgrade",
    ],
  },
  footer: {
    description:
      "Offline ready Android point of sale for coffee and tea shops. Fast at the counter, accurate on recipe stock, and clear across branches.",
    productHeading: "Product",
    legalHeading: "Legal and support",
    contactHeading: "Official contact",
    privacyLabel: "Privacy policy",
    termsLabel: "Terms of service",
    deletionLabel: "Account deletion",
    feedbackLabel: "Feedback and support",
    copyright: "All rights reserved.",
    backToHome: "Back to home",
  },
  privacy: {
    eyebrow: "Legal document",
    title: "KopiyanteaPOS privacy policy",
    updatedAt: "Last updated: December 18, 2026",
    intro:
      "This privacy policy explains how KopiyanteaPOS collects, stores, uses, and protects your personal information and shop operational records when you use the KopiyanteaPOS Android application.",
    sections: [
      {
        heading: "1. Information we collect",
        paragraphs: [
          "We collect only the information required to operate your account, synchronize branch data, and power the point of sale features you choose to use.",
        ],
        bullets: [
          "Account details: email address, display name, authentication identifiers, and organization or branch membership roles.",
          "Business operational records: organization profiles, branches, product catalogs, ingredient recipes, stock movements, customer details you record, receipt preferences, bank transfer accounts, and transaction history.",
          "Device preferences: display theme, language selection, and paired Bluetooth thermal printer configuration.",
        ],
      },
      {
        heading: "2. Android device permissions",
        paragraphs: [
          "Permissions are requested only when you actively use the corresponding feature:",
        ],
        bullets: [
          "Bluetooth: used solely to discover, pair, and send ESC/POS print commands to your thermal receipt printer.",
          "Camera and media storage: optional, used only when you choose to attach a product image, receipt logo, or branch QRIS image.",
          "Network access: used for user authentication and background synchronization across devices.",
        ],
      },
      {
        heading: "3. Local storage, security, and data isolation",
        paragraphs: [
          "Transaction records are saved locally on your device first so checkout continues without internet access. Android cloud Auto Backup is disabled to prevent local credentials and shop databases from leaving your device unexpectedly.",
          "During synchronization, data travels over encrypted HTTPS verified with trusted CA certificates to Supabase infrastructure protected by strict Row Level Security so each organization remains fully isolated.",
        ],
      },
      {
        heading: "4. Third parties and zero data selling",
        paragraphs: [
          "We do not sell, rent, or share your personal data or shop sales records with advertisers or data brokers.",
          "Cloud backend services rely on Supabase for authentication, managed PostgreSQL storage, and image media storage that you upload.",
        ],
      },
      {
        heading: "5. Retention and account deletion",
        paragraphs: [
          "You may delete your account at any time directly inside Settings in the KopiyanteaPOS app or submit a request via the Account Deletion page on this website.",
          "Detailed rules covering permanent deletion and transaction record anonymization are listed on the Account Deletion page.",
        ],
      },
      {
        heading: "6. Privacy contact",
        paragraphs: [
          "If you have questions about this policy or wish to exercise your data access or deletion rights, contact the developer at alam.aby.b@gmail.com.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "Legal document",
    title: "KopiyanteaPOS terms of service",
    updatedAt: "Last updated: December 18, 2026",
    intro:
      "By installing, registering for, or using KopiyanteaPOS, you agree to the following terms of service.",
    sections: [
      {
        heading: "1. Scope of service",
        paragraphs: [
          "KopiyanteaPOS is an Android point of sale and recipe inventory application provided by independent developer Alam Aby Bashit.",
          "The app assists with order tracking, stock accounting, sales reporting, and thermal receipt printing. It is not a bank, payment processor, or tax advisory service.",
        ],
      },
      {
        heading: "2. Account and business responsibilities",
        paragraphs: [
          "Organization owners are responsible for safeguarding login credentials, verifying menu prices, local tax percentages, bank transfer account details, and managing invited staff permissions.",
          "You agree not to use the service for unlawful activity, abuse backend interfaces, or attempt unauthorized access to another organization.",
        ],
      },
      {
        heading: "3. Service tiers, trials, and downgrades",
        paragraphs: [
          "KopiyanteaPOS offers Free, Plus, and Pro plans with defined limits on active products, monthly transactions, branches, organizations, and staff seats.",
          "Every new account receives one free 30 day Plus trial. When a trial or subscription ends and an account returns to Free, previously recorded business data is never deleted.",
        ],
      },
      {
        heading: "4. Availability and offline operation",
        paragraphs: [
          "The app is built to keep counter checkout available locally while offline. Multi device synchronization still depends on active internet access and cloud service availability.",
          "We strive to keep cloud services reliable and perform routine maintenance, though uninterrupted cloud availability cannot be guaranteed at all times.",
        ],
      },
      {
        heading: "5. Intellectual property",
        paragraphs: [
          "All source code, interface design, trademarks, and application assets remain the property of the developer. All business data you enter remains solely yours.",
        ],
      },
      {
        heading: "6. Termination and contact",
        paragraphs: [
          "You may stop using the service and delete your account at any time. Questions regarding these terms may be sent to alam.aby.b@gmail.com.",
        ],
      },
    ],
  },
  accountDeletion: {
    eyebrow: "User data rights",
    title: "KopiyanteaPOS account and data deletion",
    updatedAt: "Last updated: December 18, 2026",
    intro:
      "KopiyanteaPOS users have direct control to permanently delete their account and personal data from inside the Android app or by contacting support.",
    inAppHeading: "How to delete your account inside the app",
    inAppSteps: [
      "Open KopiyanteaPOS on your Android device and sign in to the account you want to delete.",
      "Open the More tab and select Settings (or select Delete Account directly from Onboarding if no organization has been created yet).",
      "Scroll to the Account section and tap Delete Account.",
      "Review the deletion summary, type the confirmation keyword shown on screen, and confirm deletion.",
      "The server completes account removal automatically and clears all local session data from your device.",
    ],
    dataHeading: "What happens to your data upon deletion",
    dataDeletedTitle: "Data permanently removed",
    dataDeleted: [
      "Your authentication account and sign in credentials in Supabase Auth.",
      "Personal user profile details including your display name and email address.",
      "Organization memberships, branch access grants, and cached local device session data.",
      "If you are the sole owner of an organization, that organization is closed under the account deletion procedure.",
    ],
    dataRetainedTitle: "Data anonymized for accounting integrity",
    dataRetained: [
      "If your account served as a cashier or shared owner in an active multi owner organization, historical sales ledger rows remain with the business in anonymized form without your name or email.",
      "Remaining co owners retain uninterrupted control of shared business operations.",
    ],
    webRequestHeading: "Cannot access the app right now?",
    webRequestBody:
      "If your device is lost or you cannot sign in, email your deletion request from your registered email address to alam.aby.b@gmail.com. Verified requests are processed within 7 business days.",
    webRequestButton: "Email account deletion request",
    emailSubject: "KopiyanteaPOS Account Deletion Request",
    feedbackLinkLabel: "Or reach us through the Feedback and support page",
  },
  feedback: {
    eyebrow: "Feedback and support",
    title: "Share feedback or report an issue",
    intro:
      "Have a feature suggestion for your coffee shop, a technical issue to report, or a thermal printer setup question? Send it using the form below.",
    emptyNoticeTitle: "Ready for your message",
    emptyNoticeBody:
      "Enter your name, active email, topic category, and short details so we can respond accurately.",
    directFormLabel: "Open directly in Google Form",
    directEmailLabel: "Email alam.aby.b@gmail.com",
    fields: {
      nameLabel: "Full name",
      namePlaceholder: "Example: Raka Pratama",
      emailLabel: "Email address",
      emailPlaceholder: "name@yourcoffeeshop.com",
      categoryLabel: "Category",
      categories: [
        { value: "bug", label: "Technical issue report" },
        { value: "feature", label: "New feature request" },
        { value: "printer", label: "Bluetooth thermal printer help" },
        { value: "account", label: "Account and organization help" },
        { value: "other", label: "Other general inquiry" },
      ],
      messageLabel: "Message details",
      messagePlaceholder:
        "Describe the issue, your Android device model, or the workflow improvement you need.",
      submitButton: "Send feedback",
      submittingButton: "Sending feedback...",
    },
    validation: {
      nameRequired: "Full name is required.",
      emailRequired: "Email address is required.",
      emailInvalid: "Email format is invalid. Please check your address.",
      messageRequired: "Message details are required.",
      messageTooShort: "Please enter at least 12 characters so we have enough context.",
    },
    status: {
      successTitle: "Feedback received",
      successBody:
        "Thank you. Your message has been recorded and we will reply by email when needed.",
      sendAnother: "Send another message",
      errorGeneric:
        "Submission failed. Please try again or email alam.aby.b@gmail.com directly.",
      errorNotConfigured:
        "Automated form forwarding is being finalized. Please email alam.aby.b@gmail.com directly for an immediate response.",
      errorTooFast:
        "Please wait a few seconds before submitting the form again.",
      errorRateLimit:
        "Too many submissions in a short period. Please try again in a few minutes.",
    },
  },
  notFound: {
    code: "404",
    title: "Page not found",
    description:
      "The link you opened may have moved or is no longer available on KopiyanteaPOS.",
    backHome: "Back to home",
    openFeedback: "Report a broken link",
  },
};
