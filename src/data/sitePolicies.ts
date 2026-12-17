export type PolicyLang = 'en' | 'ko' | 'ja';

export interface PolicyLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface PolicySection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  links?: PolicyLink[];
}

export interface PolicyDocument {
  pageTitle: string;
  metaDescription: string;
  heading: string;
  subtitle: string;
  lastUpdatedLabel: string;
  lastUpdatedDate: string;
  operatorLabel: string;
  operatorValue: string;
  intro: string;
  sections: PolicySection[];
}

export interface AboutFeatureCard {
  id: 'mission' | 'privacy' | 'global';
  title: string;
  desc: string;
}

export interface AboutProseSection {
  title: string;
  paragraphs: string[];
}

export interface AboutOperatorDetail {
  label: string;
  value: string;
}

export interface AboutContent {
  pageTitle: string;
  metaDescription: string;
  heading: string;
  subtitle: string;
  operatorBadge: string;
  operatorDetailsTitle: string;
  operatorDetails: AboutOperatorDetail[];
  cards: AboutFeatureCard[];
  sections: AboutProseSection[];
  standardsTitle: string;
  standards: string[];
  reviewSummary: string;
  governanceTitle: string;
  editorialPolicyLink: string;
  methodologyLink: string;
  changelogLink: string;
  privacyLink: string;
  termsLink: string;
  exploreBlog: string;
  contactTeam: string;
}

export interface EditorialPolicyRule {
  id: string;
  index: string;
  title: string;
  summary: string;
  checklist: string[];
}

export interface EditorialCitationTier {
  tier: string;
  source: string;
  scope: string;
}

export interface EditorialPolicyContent {
  pageTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
  lastUpdatedLabel: string;
  lastUpdatedDate: string;
  reviewCadenceLabel: string;
  reviewCadenceValue: string;
  operatorLabel: string;
  operatorValue: string;
  intro: string;
  rulesTitle: string;
  rules: EditorialPolicyRule[];
  citationTitle: string;
  citationIntro: string;
  citations: EditorialCitationTier[];
  independenceTitle: string;
  independenceBody: string;
  linksTitle: string;
  blogLink: string;
  methodologyLink: string;
  changelogLink: string;
  contactLink: string;
}

export interface ContactTopic {
  id: 'bug' | 'idea' | 'shield';
  title: string;
  desc: string;
}

export interface ContactComposerCopy {
  title: string;
  subtitle: string;
  topicLabel: string;
  targetLabel: string;
  generalOption: string;
  summaryLabel: string;
  summaryPlaceholder: string;
  sampleInputLabel: string;
  sampleInputPlaceholder: string;
  expectedLabel: string;
  expectedPlaceholder: string;
  includeEnvLabel: string;
  previewLabel: string;
  copyButtonLabel: string;
  copiedButtonLabel: string;
  emailDraftLabel: string;
  checklistTitle: string;
  checklistItems: string[];
}

export interface ContactContent {
  pageTitle: string;
  metaDescription: string;
  heading: string;
  subtitle: string;
  topicsTitle: string;
  topics: ContactTopic[];
  composer: ContactComposerCopy;
  supportTitle: string;
  supportDesc: string;
  openFormLabel: string;
  emailLabel: string;
  operatorLabel: string;
  operatorName: string;
  responseTime: string;
  quickLinksTitle: string;
  aboutLink: string;
  editorialPolicyLink: string;
  methodologyLink: string;
  privacyLink: string;
  termsLink: string;
}

export interface SitePoliciesBundle {
  about: AboutContent;
  editorialPolicy: EditorialPolicyContent;
  privacy: PolicyDocument;
  terms: PolicyDocument;
  contact: ContactContent;
}

export const SITE_OPERATOR = {
  brand: 'DevToolz',
  operator: 'ZezeLab',
  domain: 'https://www.zezelab.xyz',
  email: 'support@zezelab.xyz',
  googleFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSeTRGpcnf75QdJMVMtp3MQ0TlhKvPFCCVlX9pgolqlYxgVYSw/viewform?usp=publish-editor',
  lastUpdated: '2026-12-13',
} as const;

export const sitePolicies: Record<PolicyLang, SitePoliciesBundle> = {
  en: {
    about: {
      pageTitle: 'About DevToolz | Mission, Operator & Technical Standards',
      metaDescription:
        'Learn about DevToolz, operated by ZezeLab: 28 browser-based developer & AI utilities built on verified client-side processing, open web standards, and transparent technical governance.',
      heading: 'About DevToolz',
      subtitle:
        'A clean, client-side engineering workspace operated by ZezeLab to deliver fast, standard-compliant developer and AI prompt utilities without sending payloads to external servers.',
      operatorBadge: 'Operated by ZezeLab (www.zezelab.xyz) · Last Verified: 2026-12-13',
      operatorDetailsTitle: 'Operator Identity & Governance Scope',
      operatorDetails: [
        { label: 'Operating Entity', value: 'ZezeLab (Independent Engineering Studio)' },
        { label: 'Official Domain', value: 'https://www.zezelab.xyz' },
        { label: 'Editorial & Bug Support', value: 'support@zezelab.xyz' },
        { label: 'Audited Asset Scope', value: '28 Browser Utilities · 18 Trilingual Tech Articles' },
        { label: 'Review & Audit Cadence', value: 'On code release & quarterly full-site audit (Latest: 2026-12-13)' },
      ],
      cards: [
        {
          id: 'mission',
          title: 'Practical Engineering Focus',
          desc: 'Twenty-eight focused utilities covering JSON validation, JWT inspection, cryptography, text diffing, and LLM prompt engineering.',
        },
        {
          id: 'privacy',
          title: 'Verified Client-Side Processing',
          desc: 'All interactive tools execute in local browser RAM using Web Crypto, RegExp, and Canvas APIs—never uploading tool inputs to ZezeLab servers.',
        },
        {
          id: 'global',
          title: 'Trilingual Technical Reference',
          desc: 'Maintained natively in English, Korean, and Japanese alongside 18 engineering articles with code examples and official spec citations.',
        },
      ],
      sections: [
        {
          title: 'Why ZezeLab Built DevToolz',
          paragraphs: [
            'Software engineers regularly juggle dozens of single-purpose websites just to format an API JSON payload, inspect a JWT claim, verify regular expressions, or estimate LLM token budgets. Many ad-heavy utility sites either bury tools in distracting pop-ups or silently proxy user inputs through backend APIs.',
            'ZezeLab built DevToolz to unify 28 everyday developer and AI workflow utilities in one predictable workspace where execution happens inside your browser tab.',
          ],
        },
        {
          title: 'Verified Data Processing Architecture',
          paragraphs: [
            'During our technical codebase audit through December 13, 2026, we verified that none of the 28 tool modules issue fetch, XMLHttpRequest, WebSocket, or form-upload calls for user tool inputs. Formatting, hashing, UUID v4 generation, Base64 conversion, diff comparison, image resizing, and BPE token counting all execute locally in browser memory.',
            'For basic UI continuity—such as dark/light theme preference, pinned favorite tools, local tool-usage counts, and banner acknowledgment—DevToolz stores non-sensitive state only in your browser localStorage.',
          ],
        },
        {
          title: 'Operating Model & Consent-Gated External Services',
          paragraphs: [
            'DevToolz is provided free of charge by ZezeLab without login walls or paywalls. Hosting, domain maintenance, and continuous documentation updates are supported by optional display advertising (Google AdSense and Kakao AdFit) and aggregate site analytics (Google Analytics 4, Microsoft Clarity, Naver Analytics), which remain blocked by default until you click Accept in Cookie Settings.',
          ],
        },
      ],
      standardsTitle: 'Technical Review & Content Update Principles',
      standards: [
        'Specification Compliance: Parsers, UUID generators, JWT decoders, and Base64 utilities are verified against RFC 8259 (JSON), RFC 9562 (UUID), RFC 7519 (JWT), RFC 4648 (Base64), and W3C Web Crypto standards.',
        'Codebase & Network Verification: Tool implementations are periodically audited to verify zero server-side input transmission and strict XSS output escaping (such as escaping raw HTML inside the Markdown preview).',
        'Living Documentation Cadence: Each of the 28 tools and 18 technical articles includes runnable examples, edge-case limitations, and dated revision logs reviewed through December 13, 2026.',
      ],
      reviewSummary:
        'Questions, bug reports, or specification feedback can be sent directly to support@zezelab.xyz or via our Contact page.',
      governanceTitle: 'Explore Full Governance & Verification Documentation',
      editorialPolicyLink: 'Editorial & Review Policy',
      methodologyLink: '28-Tool Verification Methodology',
      changelogLink: 'Release & Issue Changelog',
      privacyLink: 'Privacy Policy',
      termsLink: 'Terms of Service',
      exploreBlog: 'Read Technical Articles',
      contactTeam: 'Contact ZezeLab Team',
    },

    editorialPolicy: {
      pageTitle: 'Editorial Policy & Technical Review Standards | DevToolz',
      metaDescription:
        'How ZezeLab authors, verifies, translates, cites, and updates DevToolz technical articles and 28 developer tool guides—without AI filler or ad influence.',
      eyebrow: 'DevToolz Content Governance',
      heading: 'Editorial & Technical Review Policy',
      subtitle:
        'Published documentation and engineering articles on DevToolz follow verifiable authoring, code execution, specification citation, and correction standards.',
      lastUpdatedLabel: 'Last Policy Review',
      lastUpdatedDate: '2026-12-13',
      reviewCadenceLabel: 'Review Cycle',
      reviewCadenceValue: 'Per feature change + full quarterly audit',
      operatorLabel: 'Publisher',
      operatorValue: 'ZezeLab · support@zezelab.xyz',
      intro:
        'Developer documentation fails engineers when tutorials copy generic summaries, include unexecuted snippets, or omit security caveats. This Editorial Policy defines the mandatory verification standards for all 18 engineering articles and 28 tool guides maintained by ZezeLab.',
      rulesTitle: 'Six Mandatory Publishing & Review Rules',
      rules: [
        {
          id: 'authorship',
          index: '01',
          title: 'Named Author & Technical Reviewer Separation',
          summary:
            'Every engineering article names both its primary author (or domain group) and technical reviewer, along with explicit Published and Last Reviewed dates.',
          checklist: [
            'Articles cannot publish without technical reviewer sign-off on code accuracy and security caveats.',
            'Tool guides record separate Last Functional Check and Last Doc Review dates in the Maintenance Ledger.',
          ],
        },
        {
          id: 'runnable-code',
          index: '02',
          title: 'Executed Code & Verified Output Standard',
          summary:
            'Code samples and Invalid-vs-Valid comparisons must reflect real Node.js or browser API behavior rather than untested pseudocode.',
          checklist: [
            'Snippets using TextEncoder, Web Crypto, RegExp, JSON.parse, and gpt-tokenizer are executed to confirm exact byte counts, token IDs, and error offsets.',
            'Output examples in tool guides match actual outputs emitted by DevToolz client-side modules.',
          ],
        },
        {
          id: 'parity',
          index: '03',
          title: 'Trilingual Parity Without Summary Cuts (EN / KO / JA)',
          summary:
            'English, Korean, and Japanese editions are authored to equivalent technical depth rather than publishing abbreviated translations.',
          checklist: [
            'All 18 technical articles and 28 tool guides preserve matching examples, official standards links, and failure diagnostics across all three locales.',
            'Locale-specific behavior (such as CJK UTF-8 byte expansion and BPE token ratios) is demonstrated directly in each language.',
          ],
        },
        {
          id: 'behavior-match',
          index: '04',
          title: 'Strict Code-to-Documentation Consistency',
          summary:
            'FAQ answers, privacy claims, and limitation notices must match the exact JavaScript implementation shipped in production.',
          checklist: [
            'Known architectural boundaries—such as HS256-only local JWT signature checks or browser CORS restrictions on external QR logo URLs—are disclosed upfront.',
            'Outdated claims found during audits are corrected in both React pages and static crawler HTML simultaneously.',
          ],
        },
        {
          id: 'corrections',
          index: '05',
          title: 'Dated Revisions & Transparent Error Corrections',
          summary:
            'When engineers report a bug, ambiguity, or specification drift, ZezeLab updates the underlying code or guide and logs a dated revision entry.',
          checklist: [
            'Review dates are never bumped automatically without substantive verification.',
            'Confirmed runtime bugs and resolved fixes remain visible in the public Known Issues & Resolution Ledger.',
          ],
        },
        {
          id: 'no-filler',
          index: '06',
          title: 'Practical Density & Zero Filler Rule',
          summary:
            'Every section on a tool page or blog post must deliver actionable syntax rules, real failure modes, IDE workflows, or standard references—never padded word-count repetition.',
          checklist: [
            'Guide structure adapts to tool function (cryptography emphasizes entropy/CSPRNG; parsers emphasize syntax errors and Worker limits).',
            'Direct cross-links connect readers seamlessly between an article explanation and the live tool.',
          ],
        },
      ],
      citationTitle: 'Authoritative Source & Citation Hierarchy',
      citationIntro:
        'When documenting protocols, cryptography, browser APIs, or LLM token formats, ZezeLab prioritizes primary standards in the following order:',
      citations: [
        {
          tier: 'Tier 1 · Primary Standards',
          source: 'IETF RFCs (8259, 4648, 3986, 7519, 9562, 2104), W3C, ECMA-262, Unicode, FIPS 180-4, NIST SP 800-63B',
          scope: 'Syntax grammars, cryptographic bit layouts, encoding rules, and timestamp standards.',
        },
        {
          tier: 'Tier 2 · Runtime & Security Guides',
          source: 'MDN Web Docs, OWASP ASVS / Cheat Sheet Series, WCAG 2.1, JSON Schema Draft 2020-12',
          scope: 'Browser Web Crypto / Canvas API behavior, XSS sanitization, and accessibility contrast thresholds.',
        },
        {
          tier: 'Tier 3 · Official Vendor Specs',
          source: 'OpenAI Tool Calling & Tokenizer docs, Anthropic XML/Tool Use specs, Gemini FunctionDeclaration docs',
          scope: 'Provider-specific BPE encodings, strict schema flags, and pricing disclaimer baselines.',
        },
      ],
      independenceTitle: 'Advertising & Editorial Independence',
      independenceBody:
        'DevToolz is funded by standard display advertisements (Google AdSense and Kakao AdFit) rather than paid tool placements or sponsored tutorials. Advertising networks never review, approve, or alter our technical rankings, security warnings, benchmark results, or tool defaults. External API cost calculators display clearly labeled reference estimates and link users to official vendor pricing.',
      linksTitle: 'Related Governance & Engineering Resources',
      blogLink: 'Browse 18 Reviewed Technical Articles',
      methodologyLink: 'Inspect 28-Tool Verification Methodology',
      changelogLink: 'View Release & Revision Changelog',
      contactLink: 'Report Inaccuracy or Request Review',
    },

    privacy: {
      pageTitle: 'Privacy Policy | DevToolz (ZezeLab)',
      metaDescription:
        'Full disclosure of DevToolz client-side tool input processing, separate consent-gated website analytics/ads (AdSense, Kakao AdFit, GA4, Clarity, Naver), localStorage keys, and opt-in/opt-out controls.',
      heading: 'Privacy Policy',
      subtitle:
        'Clear separation between how DevToolz processes your tool inputs locally and how website visit telemetry or ads operate strictly with your consent.',
      lastUpdatedLabel: 'Last Updated & Audited',
      lastUpdatedDate: '2026-12-17',
      operatorLabel: 'Operator',
      operatorValue: 'ZezeLab (https://www.zezelab.xyz) · support@zezelab.xyz',
      intro:
        'DevToolz (https://www.zezelab.xyz), operated by ZezeLab, separates two completely different data scopes: (A) developer inputs processed inside our 28 browser tools, and (B) page-visit requests or optional analytics and advertising scripts loaded when you browse the website. This Privacy Policy documents both scopes honestly based on actual code and network execution.',
      sections: [
        {
          id: 'local-processing',
          title: '1. Tool Input Data Processing vs. Local UI State (Zero Server Upload)',
          paragraphs: [
            'Based on source code and network inspection across all 28 interactive utilities (including JSON Formatter, JWT Decoder, Password Generator, Hash Generator, Diff Checker, Image Compressor, Regex Tester, Markdown Editor, and LLM Token Counter), DevToolz does not upload, log, or transmit your tool inputs to ZezeLab servers.',
            'All tool computations execute inside browser RAM using standard Web APIs (JavaScript, Web Crypto API window.crypto, HTML5 Canvas, RegExp) and bundled client-side libraries. Generated passwords, tokens, and edited payloads are never written to cookies or localStorage.',
          ],
          bullets: [
            'Scope Boundary — Tool Inputs vs. Site Visits: Zero server transmission applies strictly to the text, files, and payloads entered inside the 28 tool workspaces. Standard page navigation and consented third-party analytics/ad scripts follow the separate website-visit rules in Sections 2–4 below.',
            'User-Initiated QR Logo URL Exception: If you voluntarily paste a remote image URL into the optional Logo URL field of the QR Code Generator, your browser requests that image directly from the external host you specified to render the canvas preview (never proxied through ZezeLab).',
            'Essential Functional localStorage Keys: DevToolz uses localStorage strictly for device-local UI state—theme preference (devtoolz-theme), pinned favorites (devtoolz-favorites), local usage counts (devtoolz-tool-usage), and your cookie consent choice (devtoolz-cookie-consent).',
          ],
        },
        {
          id: 'advertising',
          title: '2. Consent-Gated Advertising Partners (Google AdSense & Kakao AdFit)',
          paragraphs: [
            'To fund hosting and ongoing documentation updates without paywalls, DevToolz integrates third-party display ad networks. Neither Google AdSense nor Kakao AdFit loads on initial visit; both remain unrequested unless you explicitly click "Accept All" in the Cookie Settings banner or below.',
          ],
          bullets: [
            'Google AdSense (Publisher ID: ca-pub-6665469928782647): Loaded dynamically only after consent (devtoolz-cookie-consent = accepted). When enabled, Google may receive standard HTTP visit data (IP address, browser headers, visited URL) and use advertising cookies to deliver relevant ads and cap ad frequency.',
            'Kakao AdFit: Loaded on the home directory only after consent to display advertisements under Kakao privacy and ad policies.',
            'Strict Isolation from Tool Payloads: Even when advertising scripts are enabled, ad partners have no access to text, JSON, JWT claims, passwords, or files entered into DevToolz tool editors.',
          ],
          links: [
            { label: 'Google Ads Settings (Opt out of personalized ads)', href: 'https://www.google.com/settings/ads', external: true },
            { label: 'Digital Advertising Alliance Opt-Out (aboutads.info)', href: 'https://www.aboutads.info', external: true },
          ],
        },
        {
          id: 'analytics',
          title: '3. Consent-Gated Web Analytics & Strictly Necessary Hosting Logs',
          paragraphs: [
            'Non-essential telemetry scripts are disabled by default until you opt in. When you visit pages, distinguish between hosting infrastructure logs (strictly necessary to serve files) and optional analytics scripts (consent-gated):',
          ],
          bullets: [
            'Google Analytics 4 (G-0VN8XRP6LC — Consent-Gated): Loaded only when consent is accepted. Transmits aggregate visit context (page URL, referrer, device/browser type, approximate region) to measure readership.',
            'Microsoft Clarity (w8jq8k3kcn — Consent-Gated): Loaded only when consent is accepted to measure aggregate UI layout stability and navigation flow.',
            'Naver Analytics (17482c5ed82af50 — Consent-Gated): Loaded only when consent is accepted to track aggregate pageviews and search referral diagnostics.',
            'Strictly Necessary Hosting CDN Logs: Even if you select Essential Only, our hosting CDN transiently processes standard HTTP connection metadata (IP address, User-Agent, timestamp, status code) strictly to deliver static assets and defend against DDoS/abuse.',
          ],
          links: [
            { label: 'Google Analytics Opt-Out Browser Add-on', href: 'https://tools.google.com/dlpage/gaoptout', external: true },
          ],
        },
        {
          id: 'cookies-controls',
          title: '4. Prior Cookie Consent, Revocation & Your Rights (GDPR / CCPA)',
          paragraphs: [
            'On your first visit (or whenever consent has not been granted), DevToolz blocks all third-party advertising and analytics scripts until you explicitly click "Accept All". Selecting "Essential Only" (or closing the notice undecided) saves declined state in localStorage and prevents those scripts from loading.',
            'You can inspect, change, or withdraw your consent at any time using the "Cookie Settings" button in the site footer or the live control card at the top of this page. Revoking consent immediately clears known first-party analytics cookies (_ga, _clck, etc.), disables GA4 measurement, and stops loading third-party scripts on subsequent navigation.',
            'Under applicable frameworks such as EEA/UK GDPR and California CCPA/CPRA, you may also request access to or deletion of any support correspondence you directly sent to ZezeLab.',
          ],
        },
        {
          id: 'contact-updates',
          title: '5. Policy Verification, Updates & Contact',
          paragraphs: [
            'ZezeLab verifies this Privacy Policy against live network requests whenever dependencies, analytics scripts, or ad integrations change. Latest verification date: December 17, 2026.',
            'For privacy questions, support correspondence deletion requests, or security disclosures, contact ZezeLab directly at support@zezelab.xyz or via our Contact page.',
          ],
        },
      ],
    },

    terms: {
      pageTitle: 'Terms of Service | DevToolz (ZezeLab)',
      metaDescription:
        'Terms of Service governing access to DevToolz browser utilities, client-side verification responsibilities, technical review standards, and third-party services.',
      heading: 'Terms of Service',
      subtitle:
        'Service rules, client-side accuracy responsibilities, technical review principles, and third-party terms for using DevToolz.',
      lastUpdatedLabel: 'Last Updated & Reviewed',
      lastUpdatedDate: '2026-12-13',
      operatorLabel: 'Operator',
      operatorValue: 'ZezeLab (https://www.zezelab.xyz) · support@zezelab.xyz',
      intro:
        'By accessing or using DevToolz (https://www.zezelab.xyz), operated by ZezeLab, you agree to these Terms of Service. If you do not agree with any section below, please discontinue using the website.',
      sections: [
        {
          id: 'scope',
          title: '1. Service Scope & Free Access',
          paragraphs: [
            'ZezeLab provides DevToolz as a free, browser-based collection of software engineering utilities, AI prompt tools, and technical reference guides for educational and professional development workflows.',
            'We may add, update, or retire tools and documentation without prior individual notice in order to maintain standard compliance and site reliability.',
          ],
        },
        {
          id: 'verification',
          title: '2. Client-Side Execution & User Output Verification',
          paragraphs: [
            'All tool computations execute locally in your browser without server persistence. While ZezeLab validates tools against established specifications (RFC 8259, RFC 9562, RFC 7519, RFC 4648, W3C Web Crypto), you retain full responsibility for inspecting and testing any generated schemas, TypeScript interfaces, regular expressions, cryptographic hashes, passwords, or formatted payloads before deploying them into production systems.',
            'Remember that JWT Decoder only decodes and inspects token claims visually—it never validates cryptographic signatures with private/public keys or grants authorization.',
          ],
        },
        {
          id: 'standards',
          title: '3. Technical Review & Content Governance',
          paragraphs: [
            'DevToolz tool guides and engineering blog articles are reviewed periodically (most recently on December 13, 2026) under our Editorial Policy and Verification Methodology to align instructions with actual browser behavior and modern web specifications. External third-party API pricing figures in AI estimators (such as LLM Token Counter) are provided strictly as approximations and may change according to vendor pricing updates.',
          ],
        },
        {
          id: 'acceptable-use',
          title: '4. Acceptable Use',
          paragraphs: [
            'You agree to use DevToolz lawfully and not to attempt automated scraping abuse, denial-of-service traffic, security exploitation of hosting infrastructure, or unauthorized interference with advertisements and analytics scripts.',
          ],
        },
        {
          id: 'warranty-liability',
          title: '5. Disclaimer of Warranties & Limitation of Liability',
          paragraphs: [
            'All utilities and technical documentation are provided "as is" and "as available" without express or implied warranties of accuracy, uptime, fitness for a particular purpose, or non-infringement.',
            'To the fullest extent permitted by applicable law, ZezeLab and DevToolz contributors shall not be liable for any direct, indirect, incidental, special, or consequential damages (including production outages, data loss, or token billing variances) resulting from use of or inability to use this website.',
          ],
        },
        {
          id: 'ads-contact',
          title: '6. Third-Party Advertising, External Links & Contact',
          paragraphs: [
            'DevToolz displays third-party advertisements via Google AdSense and Kakao AdFit and cites external standards documentation (such as IETF RFCs, MDN Web Docs, and W3C specifications). ZezeLab does not control or endorse external destinations or third-party ad creatives.',
            'Questions about these Terms may be directed to support@zezelab.xyz or submitted via our Contact page.',
          ],
        },
      ],
    },

    contact: {
      pageTitle: 'Contact Us & Bug Reports | DevToolz (ZezeLab)',
      metaDescription:
        'Report reproducible bugs, specification edge cases, new tool requests, or privacy/security disclosures to ZezeLab using our structured report builder or email.',
      heading: 'Contact & Issue Reporting',
      subtitle:
        'Reach the ZezeLab engineering team directly for reproducible bug reports, documentation corrections, privacy inquiries, or new developer tool requests.',
      topicsTitle: 'How Can We Help?',
      topics: [
        {
          id: 'bug',
          title: 'Bug Reports & Spec Feedback',
          desc: 'Found an edge case in our JSON parser, regex highlighter, or timestamp converter? Share sample inputs and expected outputs.',
        },
        {
          id: 'idea',
          title: 'New Utility & Guide Requests',
          desc: 'Suggest developer, security, or AI prompt utilities you would like to run locally in your browser.',
        },
        {
          id: 'shield',
          title: 'Privacy, Security & Policy',
          desc: 'Questions about client-side execution, analytics/ad disclosures, cookie settings, or partnership inquiries.',
        },
      ],
      composer: {
        title: 'Structured Bug & Feature Report Builder',
        subtitle:
          'Generate a clean, reproducible report locally in your browser (nothing is uploaded until you click Email Draft or paste into the Feedback Form).',
        topicLabel: 'Report Category',
        targetLabel: 'Target Tool or Page',
        generalOption: 'General Site / Technical Blog / Policy',
        summaryLabel: 'Short Summary',
        summaryPlaceholder: 'e.g. Trailing CRLF breaks line count in Text Analyzer on Safari',
        sampleInputLabel: 'Minimal Input / Reproduction Steps (avoid pasting real secrets)',
        sampleInputPlaceholder: 'Paste a tiny synthetic sample input or 1-2 reproduction steps...',
        expectedLabel: 'Expected vs. Actual Output',
        expectedPlaceholder: 'Expected RFC output vs what the browser displayed...',
        includeEnvLabel: 'Include browser user-agent & language locale automatically',
        previewLabel: 'Formatted Report Preview',
        copyButtonLabel: 'Copy Report Text',
        copiedButtonLabel: 'Copied to Clipboard',
        emailDraftLabel: 'Open Pre-filled Email Draft',
        checklistTitle: 'Before Sending a Bug Report',
        checklistItems: [
          'Redact API keys, JWT secrets, or proprietary code before pasting sample payloads.',
          'Include a minimal input snippet (5-10 lines) so ZezeLab can add a permanent regression vector.',
          'Confirmed fixes are logged with dates in the Changelog & Known Issues Ledger.',
        ],
      },
      supportTitle: 'Direct Support Channels',
      supportDesc:
        'Submit your report through our Google Feedback Form (ideal for pasting the structured summary above) or email ZezeLab directly at support@zezelab.xyz.',
      openFormLabel: 'Open Google Feedback Form',
      emailLabel: 'Official Support Email',
      operatorLabel: 'Operated by',
      operatorName: 'ZezeLab (DevToolz)',
      responseTime: 'Typical response time: within 2 business days',
      quickLinksTitle: 'Governance & Verification Resources',
      aboutLink: 'About & Operator',
      editorialPolicyLink: 'Editorial Policy',
      methodologyLink: 'Verification Methodology',
      privacyLink: 'Privacy Policy',
      termsLink: 'Terms of Service',
    },
  },

  ko: {
    about: {
      pageTitle: 'DevToolz 소개 | 운영 주체, 기술 아키텍처 및 검수 원칙',
      metaDescription:
        'ZezeLab이 운영하는 DevToolz의 개발 배경, 28개 도구의 브라우저 로컬 실행 검증 원칙, 표준 규격 준수 및 기술 콘텐츠 검수 체계를 안내합니다.',
      heading: 'DevToolz 소개',
      subtitle:
        'ZezeLab이 운영하는 브라우저 기반 개발자 워크스페이스로, 민감한 코드를 외부 서버로 전송하지 않고 28가지 핵심 개발·AI 유틸리티를 즉시 실행할 수 있도록 설계되었습니다.',
      operatorBadge: '운영 주체: ZezeLab (www.zezelab.xyz) · 최종 검수일: 2026-12-13',
      operatorDetailsTitle: '운영 주체 및 거버넌스 관리 범위',
      operatorDetails: [
        { label: '운영 주체', value: 'ZezeLab (독립 웹 엔지니어링 스튜디오)' },
        { label: '공식 도메인', value: 'https://www.zezelab.xyz' },
        { label: '기술 검수·제보 이메일', value: 'support@zezelab.xyz' },
        { label: '검수 대상 자산', value: '브라우저 도구 28종 · 3개국어 기술 아티클 18편' },
        { label: '정기 점검 주기', value: '기능 수정 시 수시 점검 + 분기별 전체 감사 (최신: 2026-12-13)' },
      ],
      cards: [
        {
          id: 'mission',
          title: '실무 문제 해결 중심',
          desc: 'JSON 검증, JWT 분석, 암호화 난수 생성, 코드 비교, LLM 프롬프트 설계까지 28종의 실무 도구를 한곳에 제공합니다.',
        },
        {
          id: 'privacy',
          title: '검증된 클라이언트 로컬 실행',
          desc: '모든 도구는 Web Crypto, RegExp, HTML5 Canvas 등 브라우저 표준 API로 RAM 내부에서 실행되며 입력값을 서버로 업로드하지 않습니다.',
        },
        {
          id: 'global',
          title: '3개 국어 기술 레퍼런스',
          desc: '한국어·영어·일본어로 실무 코드 예제와 공식 표준(RFC·W3C) 근거가 포함된 18편의 기술 블로그와 도구 가이드를 제공합니다.',
        },
      ],
      sections: [
        {
          title: 'DevToolz 개발 배경',
          paragraphs: [
            '개발자는 실무 중 API 응답 JSON을 정리하거나 JWT 클레임을 확인하고 정규식을 테스트하기 위해 수많은 웹 도구를 오갑니다. 하지만 상당수 무료 유틸리티 사이트는 과도한 팝업 광고로 작업 흐름을 끊거나 입력 데이터를 원격 백엔드 서버로 전송하는 보안 위험을 안고 있습니다.',
            'ZezeLab은 불필요한 로그인이나 서버 전송 없이 브라우저 탭 안에서 즉시 검증·변환 작업을 마칠 수 있는 투명한 개발자 워크스페이스를 목표로 DevToolz를 구축했습니다.',
          ],
        },
        {
          title: '실제 코드 검사로 검증된 로컬 처리 구조',
          paragraphs: [
            '2026년 12월 13일 기준 전체 28개 도구 모듈의 네트워크 동작을 점검한 결과, 어떠한 도구도 사용자의 입력 데이터를 ZezeLab 서버나 외부 API로 fetch, XMLHttpRequest, WebSocket 전송하지 않음을 확인했습니다. 파싱, 해싱, UUID v4 생성, Base64 변환, Diff 비교, 이미지 압축, BPE 토큰 계산 모두 브라우저 메모리에서 독립 실행됩니다.',
            '단, 다크/라이트 테마 설정, 즐겨찾기 도구 핀, 기기 내 사용 횟수 집계, 쿠키 안내 확인 여부 등 비민감 환경설정만 브라우저 localStorage에 저장됩니다.',
          ],
        },
        {
          title: '무료 운영 구조 및 동의 기반 외부 서비스 통제',
          paragraphs: [
            'DevToolz는 별도 회원가입이나 유료 결제 없이 무료로 제공됩니다. 서버 호스팅과 지속적인 기술 문서 업데이트를 유지하기 위해 디스플레이 광고(Google 애드센스, 카카오 애드핏) 및 익명 집계 분석 도구(Google 애널리틱스 4, Microsoft Clarity, 네이버 애널리틱스)를 연동하되, 방문자가 쿠키 설정에서 명시적으로 허용하기 전까지는 비필수 스크립트 로드를 차단하고 개인정보 처리방침에 상세 내역을 공개합니다.',
          ],
        },
      ],
      standardsTitle: '기술 검수 및 콘텐츠 업데이트 원칙',
      standards: [
        '공식 표준 규격 준수: 모든 파서·생성기·검사기는 RFC 8259(JSON), RFC 9562(UUID), RFC 7519(JWT), RFC 4648(Base64), W3C Web Crypto 표준 명세를 기준으로 동작을 검증합니다.',
        '코드·설명 일치성 검사: 도구 FAQ나 가이드 문구가 실제 브라우저 구현(예: 마크다운 에디터의 원시 HTML 이스케이프 처리, QR 로고 URL의 브라우저 직접 로딩 등)과 어긋나지 않도록 정기 점검합니다.',
        '최신화 및 변경 이력 관리: 28개 도구 가이드와 18개 기술 아티클은 2026년 12월 13일 기준 최신 실무 환경에 맞춰 검수·보완되었으며, 오류 제보 시 신속히 반영합니다.',
      ],
      reviewSummary:
        '도구 개선 제안이나 표준 규격 오류 제보는 공식 이메일(support@zezelab.xyz) 또는 문의하기 페이지를 통해 언제든 전달하실 수 있습니다.',
      governanceTitle: '운영·검수·보안 정책 문서 바로가기',
      editorialPolicyLink: '편집 및 기술 검수 정책',
      methodologyLink: '28개 도구별 기술 검증 방법론',
      changelogLink: '검수·업데이트·알려진 이슈 이력',
      privacyLink: '개인정보 처리방침',
      termsLink: '서비스 이용약관',
      exploreBlog: '기술 블로그 살펴보기',
      contactTeam: '운영팀(ZezeLab)에 문의하기',
    },

    editorialPolicy: {
      pageTitle: '편집 및 기술 콘텐츠 검수 정책 | DevToolz (ZezeLab)',
      metaDescription:
        'ZezeLab이 DevToolz 기술 블로그 18편과 28개 도구 가이드를 작성·검수·번역·인용·수정하는 구체적인 편집 기준과 광고 독립성 원칙을 공개합니다.',
      eyebrow: 'DevToolz 콘텐츠 품질 거버넌스',
      heading: '편집 및 기술 검수 정책 (Editorial Policy)',
      subtitle:
        'DevToolz에 게시되는 모든 기술 아티클과 도구 가이드는 실제 코드 실행 검증, 1차 표준 규격 인용, 3개국어 동등 품질 및 투명한 수정 이력 관리 원칙을 따릅니다.',
      lastUpdatedLabel: '최종 정책 검토일',
      lastUpdatedDate: '2026-12-13',
      reviewCadenceLabel: '검수 주기',
      reviewCadenceValue: '기능 변경 시 수시 + 분기별 전체 검수',
      operatorLabel: '발행·운영 주체',
      operatorValue: 'ZezeLab · support@zezelab.xyz',
      intro:
        '실행해 보지 않은 의사 코드나 추상적 요약만 나열한 문서는 현업 개발자에게 도움이 되지 않습니다. 본 편집 정책은 ZezeLab이 운영하는 18편의 기술 블로그와 28개 브라우저 도구 기술 가이드를 작성하고 정기 검수할 때 적용하는 필수 품질 기준입니다.',
      rulesTitle: '6대 콘텐츠 작성 및 기술 검수 기준',
      rules: [
        {
          id: 'authorship',
          index: '01',
          title: '작성자·기술 검수자 분리 및 날짜 명시',
          summary:
            '모든 기술 아티클은 작성 주체와 기술 검수자를 구분해 표기하며, 최초 작성일과 최종 검토일을 함께 관리합니다.',
          checklist: [
            '실행 예제와 보안 주의사항에 대한 기술 검수자의 확인 없이 문서를 발행하지 않습니다.',
            '도구별 가이드는 변경 이력(Changelog)에서 기능 최종 검수일과 문서 최종 검토일을 별도로 추적합니다.',
          ],
        },
        {
          id: 'runnable-code',
          index: '02',
          title: '실행 가능한 코드 및 실측 결과 검증 원칙',
          summary:
            '본문과 가이드의 코드 예제 및 잘못된/올바른 입력 비교는 실제 Node.js·브라우저 런타임 실행 결과를 근거로 작성합니다.',
          checklist: [
            'TextEncoder, Web Crypto, RegExp, JSON.parse, gpt-tokenizer 등을 직접 실행해 바이트 길이, 토큰 수, 오류 행·열 위치를 검증합니다.',
            '도구 입출력 예시는 실제 DevToolz 화면에서 생성되는 출력 형식과 100% 일치시킵니다.',
          ],
        },
        {
          id: 'parity',
          index: '03',
          title: '한국어·영어·일본어 동등 깊이 유지 원칙',
          summary:
            '한국어와 일본어 문서를 영어 원문의 요약본으로 축약하지 않고, 세 언어 모두 동일한 기술 깊이와 실무 예제를 제공합니다.',
          checklist: [
            '18개 기술 아티클과 28개 도구 가이드 모두 3개국어에서 동일한 코드 예제, 공식 출처, 장애 해결 가이드를 제공합니다.',
            '한글·일본어 UTF-8 바이트 확장이나 BPE 토큰 증가율 등 다국어 실무 이슈를 직접 다룹니다.',
          ],
        },
        {
          id: 'behavior-match',
          index: '04',
          title: '소스 코드와 가이드 설명의 100% 일치성',
          summary:
            'FAQ, 보안 설명, 제한 사항 안내는 실제 프로덕션 JavaScript 코드가 동작하는 방식과 한 치의 과장 없이 일치해야 합니다.',
          checklist: [
            'JWT 디코더의 로컬 대칭키(HS256) 검증 범위, QR 로고 URL 입력 시 브라우저 직접 요청 등 설계 경계를 숨기지 않고 명시합니다.',
            '코드와 설명 불일치가 발견되면 React 화면과 크롤러용 정적 HTML을 동시에 수정합니다.',
          ],
        },
        {
          id: 'corrections',
          index: '05',
          title: '실질적 검토에 따른 날짜 갱신 및 오류 정정 공개',
          summary:
            '사용자 제보나 표준 변화로 내용을 수정할 때만 검토일을 갱신하며, 수정된 결함과 알려진 한계는 검수 이력에 투명하게 남깁니다.',
          checklist: [
            '실제 내용 검수 없이 날짜만 자동으로 바꾸는 편법을 금지합니다.',
            '제보된 오류의 수정 완료 여부와 해결 일자를 알려진 오류 기록부(Known Issues)에서 확인할 수 있습니다.',
          ],
        },
        {
          id: 'no-filler',
          index: '06',
          title: '분량 부풀리기 금지 및 도구별 맞춤 구조 적용',
          summary:
            '검색 노출이나 글자 수 채우기를 위한 반복 문장을 금지하고, 도구 성격에 맞는 기술 원리·오류 해결·개발 환경 활용법만 다룹니다.',
          checklist: [
            '보안 도구는 CSPRNG·엔트로피·충돌 취약점을, 파서 도구는 문법 오류 위치·Web Worker 메모리 한계를 중심으로 구성합니다.',
            '아티클과 관련 브라우저 도구를 상호 연결해 읽은 개념을 즉시 검증할 수 있게 합니다.',
          ],
        },
      ],
      citationTitle: '공식 기술 참고 자료 인용 우선순위',
      citationIntro:
        'DevToolz 문서에서 프로토콜, 암호학, 브라우저 API, LLM 토큰 사양을 설명할 때는 아래 1차 공식 출처를 우선 참조합니다.',
      citations: [
        {
          tier: '1순위 · 국제 표준 규격',
          source: 'IETF RFC (8259, 4648, 3986, 7519, 9562, 2104), W3C, ECMA-262, Unicode, FIPS 180-4, NIST SP 800-63B',
          scope: '데이터 구문 규격, 암호화 비트 배치, 퍼센트·Base64 인코딩 및 타임스탬프 정의.',
        },
        {
          tier: '2순위 · 웹 런타임 및 보안 표준',
          source: 'MDN Web Docs, OWASP ASVS / 치트시트, WCAG 2.1 명암비 표준, JSON Schema Draft 2020-12',
          scope: 'Web Crypto·Canvas API 브라우저 동작, XSS 이스케이프 방어, 접근성 대비 비율.',
        },
        {
          tier: '3순위 · AI 모델 공급사 공식 명세',
          source: 'OpenAI Tool Calling·Tokenizer 문서, Anthropic XML/Tool Use 가이드, Gemini FunctionDeclaration 문서',
          scope: '모델별 BPE 인코딩 방식, Strict 스키마 옵션 및 참고용 비용 추정 기준.',
        },
      ],
      independenceTitle: '광고 수익과 편집 독립성 원칙',
      independenceBody:
        'DevToolz는 유료 도구 등록이나 협찬 리뷰를 받지 않으며, Google 애드센스 및 카카오 애드핏 디스플레이 광고를 통해 무료 운영 비용을 충당합니다. 광고 네트워크는 도구의 정렬 순서, 기술 추천, 보안 경고, 벤치마크 수치 또는 편집 내용에 어떠한 영향도 미치지 않습니다. LLM 비용 계산기의 단가 표기는 참고용 추정치임을 명확히 고지합니다.',
      linksTitle: '함께 확인하면 좋은 거버넌스 문서',
      blogLink: '검수 완료 기술 블로그(18편) 보기',
      methodologyLink: '28개 도구별 기술 검증 방법론',
      changelogLink: '검수·업데이트·알려진 이슈 이력',
      contactLink: '오류 정정·검수 요청하기',
    },

    privacy: {
      pageTitle: '개인정보 처리방침 | DevToolz (ZezeLab)',
      metaDescription:
        'DevToolz(ZezeLab 운영)의 도구 입력값 로컬 처리 범위와 사이트 방문 시 동의 후 로드되는 광고·분석 서비스(애드센스, 애드핏, GA4, Clarity, 네이버), localStorage 키 및 동의 철회 방법을 안내합니다.',
      heading: '개인정보 처리방침',
      subtitle:
        '28개 도구의 입력 데이터 로컬 처리와 사이트 방문 과정에서 동의에 따라 전달되는 분석·광고 정보를 명확히 구분하여 안내합니다.',
      lastUpdatedLabel: '최종 개정 및 검수일',
      lastUpdatedDate: '2026-12-17',
      operatorLabel: '운영 주체',
      operatorValue: 'ZezeLab (https://www.zezelab.xyz) · support@zezelab.xyz',
      intro:
        'ZezeLab이 운영하는 DevToolz(https://www.zezelab.xyz)는 ① 28개 도구 화면에서 사용자가 입력·처리하는 작업 데이터와 ② 웹사이트 방문 시 페이지 전달 및(동의한 경우에 한한) 외부 분석·광고 서비스로 전달되는 방문 관련 정보를 엄격히 구분하여 처리합니다. 본 방침은 실제 코드와 네트워크 요청 동작을 기준으로 작성되었습니다.',
      sections: [
        {
          id: 'local-processing',
          title: '1. 도구 입력 데이터 로컬 처리 vs. 브라우저 UI 저장소(localStorage)',
          paragraphs: [
            '전체 28개 개발자·AI 도구(JSON 포매터, JWT 디코더, 비밀번호 생성기, 해시 생성기, Diff 비교기, 이미지 압축기, 정규식 테스터, 마크다운 에디터, 토큰 카운터 등)의 소스 코드와 네트워크 요청을 점검한 결과, 사용자가 도구 입력창에 붙여넣거나 업로드한 작업 데이터는 ZezeLab 서버로 전송되거나 저장되지 않습니다.',
            '모든 연산은 브라우저 메모리(RAM) 안에서 Web API(네이티브 JS, Web Crypto API window.crypto, HTML5 Canvas, RegExp)와 내장 라이브러리를 통해 로컬 실행됩니다. 생성된 비밀번호·토큰·입력 데이터는 쿠키나 localStorage에 저장되지 않습니다.',
          ],
          bullets: [
            '적용 범위 구분(도구 입력값 vs 사이트 방문 정보): "서버 미전송" 보장은 28개 도구 편집기 내부에 입력한 코드·텍스트·파일에 적용되는 원칙입니다. 사이트 방문 과정에서 발생하는 CDN 접속 로그 및 동의 시 로드되는 외부 광고·분석 통신은 아래 2~4항 기준을 따릅니다.',
            'QR 코드 로고 URL 입력 시 사용자 주도 외부 요청 예외: QR 코드 생성기에서 사용자가 자발적으로 외부 로고 이미지 URL을 입력한 경우, 캔버스 합성을 위해 사용자의 브라우저가 해당 외부 이미지 호스트로 직접 이미지를 요청합니다(ZezeLab 서버를 경유하지 않음).',
            '기능성 localStorage 저장 키: 화면 테마(devtoolz-theme), 즐겨찾기 목록(devtoolz-favorites), 기기 내 도구 사용 빈도(devtoolz-tool-usage), 쿠키 동의 상태(devtoolz-cookie-consent)만 기기 내에 저장되며 브라우저 설정에서 언제든 삭제할 수 있습니다.',
          ],
        },
        {
          id: 'advertising',
          title: '2. 사전 동의 후 로드되는 광고 서비스 (Google 애드센스 및 카카오 애드핏)',
          paragraphs: [
            '무료 운영 비용 충당을 위해 제3자 디스플레이 광고를 지원하나, 두 광고 스크립트 모두 페이지 초기 로드 시 자동 실행되지 않습니다. 방문자가 쿠키 동의 배너 또는 본 페이지 제어 패널에서 "모두 허용"을 선택한 경우(devtoolz-cookie-consent = accepted)에만 동적으로 로드됩니다.',
          ],
          bullets: [
            'Google 애드센스 (게시자 ID: ca-pub-6665469928782647): 동의 시에만 스크립트가 로드되며, 광고 제공 및 빈도 제한을 위해 접속 IP, 브라우저 헤더, 방문 URL 등 사이트 방문 정보와 광고 쿠키를 처리할 수 있습니다.',
            '카카오 애드핏 (Kakao AdFit): 동의한 사용자에 한해 메인 홈 화면에서 스크립트가 로드되며 카카오의 광고·개인정보 처리 기준에 따라 방문 관련 광고 요청을 수행합니다.',
            '도구 입력 데이터와 완전 격리: 광고 스크립트가 활성화된 상태에서도 광고 사업자는 사용자가 도구 입력창에 작성한 JSON, JWT, 비밀번호, 파일 내용에 접근할 수 없습니다.',
          ],
          links: [
            { label: 'Google 광고 설정 (맞춤 광고 해제)', href: 'https://www.google.com/settings/ads', external: true },
            { label: '제3자 맞춤 광고 쿠키 거부 (aboutads.info)', href: 'https://www.aboutads.info', external: true },
          ],
        },
        {
          id: 'analytics',
          title: '3. 동의 기반 웹 분석 도구 vs. 필수 호스팅 접속 로그',
          paragraphs: [
            '비필수 웹 분석 스크립트는 기본적으로 비활성화되어 있으며 방문자의 명시적 허용 시에만 실행됩니다. 사이트 방문 시 전달되는 정보는 동의 후 실행되는 분석 스크립트와 웹페이지 전송에 필수적인 호스팅 CDN 로그로 구분됩니다.',
          ],
          bullets: [
            'Google 애널리틱스 4 (G-0VN8XRP6LC · 동의 시 실행): 방문자가 허용한 경우에만 로드되어 페이지 경로, 유입 경로, 브라우저·OS, 대략적 지역 등 방문 통계를 수집합니다.',
            'Microsoft Clarity (w8jq8k3kcn · 동의 시 실행): 허용 시에만 로드되어 화면 레이아웃 안정성 및 탐색 흐름 개선을 위한 집계 상호작용 지표를 수집합니다.',
            '네이버 애널리틱스 (17482c5ed82af50 · 동의 시 실행): 허용 시에만 로드되어 검색 유입 및 페이지뷰 통계를 집계합니다.',
            '필수 호스팅 CDN 보안 로그: 비필수 쿠키를 거부하더라도 정적 웹페이지 파일 전송과 DDoS 방어·장애 대응을 위해 호스팅 CDN 인프라 수준에서 표준 HTTP 요청 메타데이터(접속 IP, User-Agent, 요청 시각, 응답 코드)가 단기 처리됩니다.',
          ],
          links: [
            { label: 'Google 애널리틱스 차단 브라우저 부가기능', href: 'https://tools.google.com/dlpage/gaoptout', external: true },
          ],
        },
        {
          id: 'cookies-controls',
          title: '4. 비필수 스크립트 사전 차단, 동의 철회 및 정보주체 권리(GDPR/CCPA)',
          paragraphs: [
            '최초 방문 시 또는 동의 전 상태에서는 Google 애드센스, 카카오 애드핏, GA4, Microsoft Clarity, 네이버 애널리틱스 스크립트가 전혀 로드되지 않습니다. "필수만 허용 (거부)" 또는 닫기(X)를 선택하면 비필수 스크립트는 계속 차단되며 필수 localStorage 키만 사용됩니다.',
            '이미 허용한 경우에도 푸터 하단의 "쿠키 설정" 버튼이나 본 페이지 상단의 실시간 제어 패널에서 언제든 "필수만 허용"으로 전환하여 동의를 철회할 수 있습니다. 철회 즉시 제1자 분석 쿠키(_ga, _clck 등)를 정리하고 GA4 측정을 중지하며 이후 방문에서 외부 스크립트 로드를 중단합니다.',
            '이용자는 GDPR 및 CCPA 등 관련 법령에 따라 이메일이나 문의 양식으로 직접 전달한 문의 내역에 대한 열람·정정·삭제를 요청할 수 있습니다.',
          ],
        },
        {
          id: 'contact-updates',
          title: '5. 네트워크 실사 검수 및 문의처',
          paragraphs: [
            'ZezeLab은 스크립트 구성이나 연동 서비스가 변경될 때마다 실제 브라우저 네트워크 요청과 본 개인정보 처리방침이 일치하는지 검수합니다(최종 검수일: 2026년 12월 17일).',
            '개인정보 보호 문의, 지원 메일 삭제 요청, 보안 취약점 제보는 support@zezelab.xyz 또는 문의하기 페이지로 연락해 주세요.',
          ],
        },
      ],
    },

    terms: {
      pageTitle: '서비스 이용약관 | DevToolz (ZezeLab)',
      metaDescription:
        'ZezeLab이 운영하는 DevToolz 개발자 도구 이용 약관, 로컬 실행 결과의 검증 책임, 콘텐츠 검수 기준 및 제3자 광고·외부 링크 면책 조항을 안내합니다.',
      heading: '서비스 이용약관',
      subtitle:
        'DevToolz 무료 웹 유틸리티 이용 조건, 결과물 검증 책임, 기술 검수 기준 및 법적 면책 조항입니다.',
      lastUpdatedLabel: '최종 개정 및 검수일',
      lastUpdatedDate: '2026-12-13',
      operatorLabel: '운영 주체',
      operatorValue: 'ZezeLab (https://www.zezelab.xyz) · support@zezelab.xyz',
      intro:
        '본 약관은 ZezeLab이 운영하는 DevToolz(https://www.zezelab.xyz) 웹사이트와 브라우저 기반 개발자 도구 및 기술 콘텐츠의 이용 조건을 규정합니다. 사이트를 이용함으로써 본 약관에 동의한 것으로 간주됩니다.',
      sections: [
        {
          id: 'scope',
          title: '1. 서비스 제공 범위 및 무료 이용',
          paragraphs: [
            'ZezeLab은 소프트웨어 개발자와 학습자를 위해 28종의 브라우저 실행 유틸리티와 기술 가이드를 무료로 제공합니다.',
            '운영자는 품질 개선, 보안 패치, 표준 변경 대응을 위해 사전 개별 통지 없이 도구 기능이나 문서를 수정하거나 종료할 수 있습니다.',
          ],
        },
        {
          id: 'verification',
          title: '2. 클라이언트 로컬 실행 및 출력 결과 검증 책임',
          paragraphs: [
            '모든 도구는 사용자 기기의 브라우저에서 로컬로 실행되며 서버에 작업 이력을 보관하지 않습니다. ZezeLab은 RFC 8259, RFC 9562, RFC 7519, RFC 4648, W3C Web Crypto 등 국제 표준을 바탕으로 도구를 구현하나, 생성된 JSON Schema, TypeScript 타입, 정규표현식, 해시, 비밀번호, 변환 결과를 실제 프로덕션 코드에 적용하기 전 최종 검증할 책임은 사용자에게 있습니다.',
            '특히 JWT 디코더는 토큰의 Header·Payload 클레임 구조를 시각적으로 해석할 뿐, 비밀키 기반 서명 진위 검증이나 권한 인가를 수행하지 않습니다.',
          ],
        },
        {
          id: 'standards',
          title: '3. 기술 검수 및 문서 최신성 원칙',
          paragraphs: [
            'DevToolz의 모든 도구 가이드와 기술 블로그 문서는 편집 정책(Editorial Policy) 및 검증 방법론(Methodology)에 따라 실제 브라우저 구현 및 최신 표준에 부합하도록 정기적으로 검수됩니다(최종 검수일: 2026년 12월 13일). 단, LLM 토큰 카운터 등에 표시되는 외부 모델 단가 정보는 비용 추정을 위한 참고치이므로 실제 API 청구 전 각 제공사의 공식 요금표를 확인하시기 바랍니다.',
          ],
        },
        {
          id: 'acceptable-use',
          title: '4. 금지 행위',
          paragraphs: [
            '이용자는 본 서비스를 적법한 목적으로만 사용해야 하며, 호스팅 인프라에 과부하를 유발하는 비정상 자동화 스크래핑, 서비스 거부 공격, 보안 취약점 악용, 광고 시스템 부정 클릭 등을 해서는 안 됩니다.',
          ],
        },
        {
          id: 'warranty-liability',
          title: '5. 보증의 부인 및 책임 제한',
          paragraphs: [
            '본 사이트의 모든 도구와 기술 문서는 어떠한 명시적 또는 묵시적 보증(상업성, 특정 목적 적합성, 무중단·무오류 보장 포함) 없이 "있는 그대로(AS-IS)" 제공됩니다.',
            '관련 법령이 허용하는 최대 범위 내에서 ZezeLab 및 기여자는 본 사이트 이용 또는 이용 불가로 인해 발생한 데이터 손실, 서비스 장애, 비용 차이, 간접적·부수적 손해에 대해 책임을 지지 않습니다.',
          ],
        },
        {
          id: 'ads-contact',
          title: '6. 제3자 광고, 외부 참고 링크 및 문의처',
          paragraphs: [
            'DevToolz는 Google 애드센스 및 카카오 애드핏 광고를 게재하며, 기술 문서 본문에서 IETF RFC·MDN·W3C 등 외부 공식 문서 링크를 인용합니다. ZezeLab은 제3자 광고 내용이나 외부 사이트의 정책·정확성에 대해 책임을 지지 않습니다.',
            '약관 관련 문의는 support@zezelab.xyz 또는 문의하기 페이지를 통해 접수하실 수 있습니다.',
          ],
        },
      ],
    },

    contact: {
      pageTitle: '문의하기 및 오류 제보 | DevToolz (ZezeLab)',
      metaDescription:
        'DevToolz를 운영하는 ZezeLab 팀에 버그 제보 양식 생성, 표준 규격 피드백, 신규 도구 요청, 개인정보 및 제휴 문의를 전달하세요.',
      heading: '문의하기 및 오류 제보',
      subtitle:
        '재현 가능한 버그 제보, 기술 문서 정정 요청, 신규 개발자 도구 제안, 개인정보 및 정책 문의가 있으시면 운영팀(ZezeLab)에 전달해 주세요.',
      topicsTitle: '문의 가능 항목 안내',
      topics: [
        {
          id: 'bug',
          title: '오류 제보 및 표준 규격 피드백',
          desc: 'JSON 파서, 정규표현식 테스터, 타임스탬프 변환 등에서 예외 케이스를 발견하셨다면 입력 예시와 함께 제보해 주세요.',
        },
        {
          id: 'idea',
          title: '신규 도구 및 기술 가이드 요청',
          desc: '브라우저에서 서버 전송 없이 바로 실행하고 싶은 개발·보안·AI 프롬프트 유틸리티 아이디어를 제안해 주세요.',
        },
        {
          id: 'shield',
          title: '개인정보 보호·정책 및 제휴 문의',
          desc: '클라이언트 로컬 처리 검증, 광고·분석 도구 고지, 쿠키 설정 또는 운영 제휴 관련 문의를 접수합니다.',
        },
      ],
      composer: {
        title: '구조화된 오류 제보·기능 요청 작성기',
        subtitle:
          '이메일 초안 열기 버튼을 누르거나 양식에 붙여넣기 전까지는 브라우저 외부로 어떠한 데이터도 전송되지 않습니다.',
        topicLabel: '문의 유형',
        targetLabel: '대상 도구 또는 페이지',
        generalOption: '사이트 전반 / 기술 블로그 / 운영 정책',
        summaryLabel: '요약 제목',
        summaryPlaceholder: '예: Safari에서 CRLF 줄바꿈 포함 시 텍스트 분석기 줄 수 차이 발생',
        sampleInputLabel: '최소 재현 입력값 또는 재현 절차 (실제 비밀키 제외)',
        sampleInputPlaceholder: '5~10줄 이내의 비식별 테스트 입력값이나 재현 단계를 적어주세요...',
        expectedLabel: '기대 결과 vs 실제 동작',
        expectedPlaceholder: 'RFC 표준 기준 기대 결과와 실제 브라우저 출력 차이를 적어주세요...',
        includeEnvLabel: '브라우저 User-Agent 및 언어 설정 자동 포함',
        previewLabel: '작성된 제보 본문 미리보기',
        copyButtonLabel: '제보 본문 복사',
        copiedButtonLabel: '클립보드에 복사됨',
        emailDraftLabel: '이메일 초안 바로 열기',
        checklistTitle: '제보 전 확인 사항',
        checklistItems: [
          '실제 API 키, 운영용 JWT, 사내 소스 코드 등 민감 정보는 반드시 마스킹해 주세요.',
          '재현 가능한 최소 샘플을 포함해 주시면 검증 방법론 테스트 벡터에 반영해 영구 재발 방지 검증을 수행합니다.',
          '확정된 수정 내역은 검수·업데이트 이력(Changelog) 페이지에 날짜와 함께 공개됩니다.',
        ],
      },
      supportTitle: '공식 문의 채널',
      supportDesc:
        '위에서 정리한 제보 본문을 복사해 Google 문의 양식으로 제출하시거나, 이메일 초안 버튼으로 ZezeLab 공식 지원 메일(support@zezelab.xyz)에 바로 보내실 수 있습니다.',
      openFormLabel: 'Google 문의 양식 열기',
      emailLabel: '공식 지원 이메일',
      operatorLabel: '운영 주체',
      operatorName: 'ZezeLab (DevToolz)',
      responseTime: '평균 답변 소요 시간: 영업일 기준 2일 이내',
      quickLinksTitle: '관련 거버넌스·검수 문서',
      aboutLink: 'DevToolz 소개·운영 주체',
      editorialPolicyLink: '편집 및 검수 정책',
      methodologyLink: '도구별 기술 검증 방법',
      privacyLink: '개인정보 처리방침',
      termsLink: '서비스 이용약관',
    },
  },

  ja: {
    about: {
      pageTitle: 'DevToolzについて | 運営主体・技術アーキテクチャ・品質基準',
      metaDescription:
        'ZezeLabが運営するDevToolzの開発理念、28種ツールのローカル実行検証、標準仕様への準拠、技術コンテンツの更新体制をご紹介します。',
      heading: 'DevToolzについて',
      subtitle:
        'ZezeLabが運営するブラウザ完結型の開発者ワークスペースです。入力データを外部サーバーへ送信することなく、28種類の開発・AIユーティリティを安全に実行できます。',
      operatorBadge: '運営主体：ZezeLab (www.zezelab.xyz) · 最終検証日：2026-12-13',
      operatorDetailsTitle: '運営主体情報およびガバナンス対象範囲',
      operatorDetails: [
        { label: '運営主体', value: 'ZezeLab（独立エンジニアリングスタジオ）' },
        { label: '公式ドメイン', value: 'https://www.zezelab.xyz' },
        { label: '不具合・技術窓口', value: 'support@zezelab.xyz' },
        { label: '監査対象アセット', value: 'ブラウザツール28種 · 3言語技術記事18本' },
        { label: '監査・更新サイクル', value: '仕様変更時随時 ＋ 四半期全体監査（最新：2026-12-13）' },
      ],
      cards: [
        {
          id: 'mission',
          title: '実務課題の迅速な解決',
          desc: 'JSON検証、JWT解析、暗号論的パスワード生成、差分比較、LLMプロンプト設計まで28の専用ツールを提供します。',
        },
        {
          id: 'privacy',
          title: '検証済みのローカル処理',
          desc: 'Web Crypto API・RegExp・HTML5 Canvasなど標準Web APIのみで動作し、ツール入力値をZezeLabサーバーへ送信しません。',
        },
        {
          id: 'global',
          title: '3言語での技術リファレンス',
          desc: '日本語・英語・韓国語それぞれで、コード例とRFC・W3C等の公式仕様に基づいた18本の技術記事および詳細ガイドを公開しています。',
        },
      ],
      sections: [
        {
          title: 'DevToolzを開発した理由',
          paragraphs: [
            '開発現場では、JSONの整形やJWTクレームの確認、正規表現の検証、トークン数の見積もりなどを行うためだけに複数のツールサイトを行き来しがちです。しかし、一部のツールサイトでは過剰なポップアップ広告が表示されたり、入力データが外部サーバーへ送信されてしまうリスクがあります。',
            'ZezeLabは、登録や外部通信を必要とせず、単一のクリーンなブラウザ空間で主要な開発・AI設計タスクを完結できる環境を目指してDevToolzを構築しました。',
          ],
        },
        {
          title: 'ソースコード監査に基づくデータ処理の透明性',
          paragraphs: [
            '2026年12月13日時点の全28ツール監査において、ユーザーのツール入力データを対象としたfetch、XMLHttpRequest、WebSocket送信が存在しないことを確認しています。JSONパース、暗号ハッシュ、UUID v4生成、Base64変換、画像圧縮、BPEトークン計算はすべてブラウザのメモリ上で完結します。',
            'テーマ設定、お気に入りピン留め、端末内の利用回数カウント、Cookie通知の確認状態といった非機密な設定情報のみをブラウザのlocalStorageに保存します。',
          ],
        },
        {
          title: '無料提供の継続と同意ベースの外部サービス制御',
          paragraphs: [
            'DevToolzは会員登録や課金なしでどなたでも無料でご利用いただけます。ホスティング維持と継続的な機能改善のため、ディスプレイ広告（Google AdSense・Kakao AdFit）およびアクセス解析（Google Analytics 4・Microsoft Clarity・Naver Analytics）を連携していますが、利用者がCookie設定で明示的に許可するまでこれら非必須スクリプトの読み込みをブロックしています。',
          ],
        },
      ],
      standardsTitle: '技術レビューとコンテンツ更新の原則',
      standards: [
        '標準仕様への準拠：パーサーや生成器はRFC 8259（JSON）、RFC 9562（UUID）、RFC 7519（JWT）、RFC 4648（Base64）、W3C Web Crypto仕様に基づいて検証しています。',
        '実装と説明の一致保証：各ツールのFAQや注意事項（Markdownプレビューでの生HTMLエスケープ処理、QRロゴURL指定時のブラウザ直接読込など）が実際の挙動と完全に一致するよう定期点検しています。',
        '継続的な改訂管理：全28ツールの技術ガイドおよび18本の技術記事は2026年12月13日時点で最新化・レビュー済みです。',
      ],
      reviewSummary:
        '仕様に関するご質問、不具合のご報告、改善要望は support@zezelab.xyz またはお問い合わせページよりお寄せください。',
      governanceTitle: '運営方針・検証基準ドキュメント',
      editorialPolicyLink: '編集・査読ポリシー',
      methodologyLink: '全28ツールの技術検証手法',
      changelogLink: '更新履歴・既知課題台帳',
      privacyLink: 'プライバシーポリシー',
      termsLink: '利用規約',
      exploreBlog: '技術ブログを見る',
      contactTeam: 'ZezeLabチームへ問い合わせる',
    },

    editorialPolicy: {
      pageTitle: '編集・技術査読ポリシー | DevToolz (ZezeLab)',
      metaDescription:
        'ZezeLabがDevToolzの技術記事18本と28種ツールガイドを執筆・検証・多言語展開・引用・改訂する際の編集基準と広告からの独立性を公開しています。',
      eyebrow: 'DevToolz コンテンツガバナンス',
      heading: '編集・技術査読ポリシー (Editorial Policy)',
      subtitle:
        'DevToolzに掲載される技術記事およびツール解説は、実コードでの実行検証、一次標準仕様の引用、3言語同水準の執筆、透明な改訂管理を義務付けています。',
      lastUpdatedLabel: '最終ポリシー見直し日',
      lastUpdatedDate: '2026-12-13',
      reviewCadenceLabel: '査読サイクル',
      reviewCadenceValue: '機能変更時の随時検証 ＋ 四半期定期監査',
      operatorLabel: '発行・運営',
      operatorValue: 'ZezeLab · support@zezelab.xyz',
      intro:
        '未検証の擬似コードや一般論の焼き直しでは実務の障害解決に役立ちません。本ポリシーは、ZezeLabが保守する18本のエンジニアリング記事および28ツールの技術ガイドに適用される厳格な制作・検証ルールを定めています。',
      rulesTitle: '6つの必須執筆・検証ルール',
      rules: [
        {
          id: 'authorship',
          index: '01',
          title: '執筆者と技術査読者の明記および日付管理',
          summary:
            'すべての技術記事に執筆担当と技術査読者を明記し、初版公開日と最終確認日を独立して管理します。',
          checklist: [
            'コードの正確性とセキュリティ境界について技術査読者の確認を経ずに公開することはありません。',
            '各ツールの動作最終確認日とドキュメント最終確認日は更新履歴台帳で個別に追跡します。',
          ],
        },
        {
          id: 'runnable-code',
          index: '02',
          title: '実環境での実行検証済みコードのみ掲載',
          summary:
            '記事内スニペットおよび誤例/正例の比較は、実際のNode.jsやブラウザAPIの実行結果に基づいて作成します。',
          checklist: [
            'TextEncoder、Web Crypto、RegExp、JSON.parse、gpt-tokenizer等を実行し、バイト数やトークン数、エラー位置を検証しています。',
            'ツールページの入出力サンプルは実ツールが出力する結果と厳密に一致させています。',
          ],
        },
        {
          id: 'parity',
          index: '03',
          title: '英語・韓国語・日本語の同等品質維持',
          summary:
            '日本語版や韓国語版を英語版の簡易要約に留めず、3言語すべてで同等の技術深度とコード検証を提供します。',
          checklist: [
            '全18記事・全28ツールガイドにおいて、同一のコード例、一次標準リンク、エラー解析手順を備えています。',
            'マルチバイトUTF-8文字長やCJKトークン分割特性など各言語圏で重要な実務事例を盛り込んでいます。',
          ],
        },
        {
          id: 'behavior-match',
          index: '04',
          title: '実装コードと説明文の完全一致',
          summary:
            'FAQやセキュリティ解説は、本番ビルドに含まれるJavaScript実装の実際の挙動と完全に一致させます。',
          checklist: [
            'JWTの非対称署名未対応やQRロゴURL指定時のCORS制約など、設計上の境界条件を隠さず明記します。',
            '仕様変更や不整合を修正する際は、React画面と静的HTML双方を同時に更新します。',
          ],
        },
        {
          id: 'corrections',
          index: '05',
          title: '実質的レビューに基づく日付更新と修正公開',
          summary:
            '不具合報告や仕様改定に対応した際のみ確認日を更新し、解決した不具合と既知の制約を台帳に記録します。',
          checklist: [
            '中身の見直しを行わずに確認日だけを自動更新する運用は行いません。',
            '修正完了した不具合および技術的制約は「更新履歴・既知課題台帳」で誰でも確認できます。',
          ],
        },
        {
          id: 'no-filler',
          index: '06',
          title: '冗長な水増し表現の排除とツール別最適化',
          summary:
            '文字数稼ぎのための反復説明を禁じ、各ツールの機能に応じた仕様・失敗例・IDE連携のみを記載します。',
          checklist: [
            'セキュリティツールではCSPRNGやエントロピーを、パーサー系では構文エラーとWorker上限を重点解説します。',
            '記事解説から該当ブラウザツールへ即座に遷移し、学んだ挙動を手元で試せる構成としています。',
          ],
        },
      ],
      citationTitle: '公式技術資料の引用優先順位',
      citationIntro:
        'プロトコル、暗号仕様、Web API、LLMトークナイザ仕様の解説では、以下の一次情報源を優先して参照します。',
      citations: [
        {
          tier: '第1優先 · 国際標準仕様',
          source: 'IETF RFC (8259, 4648, 3986, 7519, 9562, 2104), W3C, ECMA-262, Unicode, FIPS 180-4, NIST SP 800-63B',
          scope: '構文定義、暗号ビットレイアウト、文字エンコーディング、時刻表記標準。',
        },
        {
          tier: '第2優先 · ランタイム・セキュリティ規範',
          source: 'MDN Web Docs, OWASP ASVS / チートシート, WCAG 2.1, JSON Schema Draft 2020-12',
          scope: 'ブラウザAPI挙動、XSSサニタイズ基準、コントラスト比計算式。',
        },
        {
          tier: '第3優先 · 主要AIプロバイダー公式仕様',
          source: 'OpenAI Tool Calling / Tokenizer仕様, Anthropic XML/Tool Useドキュメント, Gemini FunctionDeclaration仕様',
          scope: 'BPE辞書仕様、Strictスキーマ定義、および参考コスト試算の前提条件。',
        },
      ],
      independenceTitle: '広告運用と編集独立性の分離',
      independenceBody:
        'DevToolzは有料掲載や記事広告を受け付けず、Google AdSenseおよびKakao AdFitのディスプレイ広告によって無料運営を維持しています。広告事業者がツールの並び順、技術推奨、セキュリティ警告、検証結果を左右することは一切ありません。AIコスト計算機の単価表示は参考概算値として明示しています。',
      linksTitle: '関連ガバナンス・技術資料',
      blogLink: '査読済み技術ブログ（全18本）',
      methodologyLink: '全28ツールの技術検証手法',
      changelogLink: '更新履歴・既知課題台帳',
      contactLink: '記述の誤り報告・再査読リクエスト',
    },

    privacy: {
      pageTitle: 'プライバシーポリシー | DevToolz (ZezeLab)',
      metaDescription:
        'ZezeLab運営のDevToolzにおけるツール入力のローカル処理と、同意後にのみ読み込まれる広告・解析（AdSense・Kakao AdFit・GA4・Clarity・Naver）および拒否・撤回方法を案内します。',
      heading: 'プライバシーポリシー',
      subtitle:
        '28種ツールの入力データ処理と、サイト閲覧時にご同意に基づき送信されるアクセス解析・広告情報を明確に区別して開示します。',
      lastUpdatedLabel: '最終改定・検証日',
      lastUpdatedDate: '2026-12-17',
      operatorLabel: '運営主体',
      operatorValue: 'ZezeLab (https://www.zezelab.xyz) · support@zezelab.xyz',
      intro:
        'ZezeLabが運営するDevToolz（https://www.zezelab.xyz）は、①28ツール内に入力されるユーザーデータと、②Webサイト閲覧に伴うCDN配信ログおよび（ご同意いただいた場合のみの）外部解析・広告通信の2つを明確に分けて扱います。本ポリシーは実際のコードと通信挙動に基づいて記述されています。',
      sections: [
        {
          id: 'local-processing',
          title: '1. ツール入力データのローカル処理 vs. ブラウザUI保存（localStorage）',
          paragraphs: [
            '全28種類のツール（JSON整形、JWTデコーダー、パスワード生成、ハッシュ計算、差分比較、画像圧縮、正規表現テスター、Markdownエディター、トークン計算機など）のコードとネットワーク挙動を監査した結果、入力欄に入力されたテキスト・コード・ファイルがZezeLabサーバーへアップロードまたは保存されることは一切ありません。',
            'すべての演算はブラウザのメモリ（RAM）内でWeb API（JavaScript、Web Crypto API window.crypto、HTML5 Canvas、RegExp）および内蔵ライブラリによって実行されます。生成されたパスワードやトークンがCookieやlocalStorageに書き込まれることはありません。',
          ],
          bullets: [
            '適用範囲の区別（ツール入力 vs サイト閲覧情報）：サーバー非送信の保証は28ツール内に入力する処理対象データに適用されます。Webページ閲覧時のインフラ通信および同意時に有効化される外部広告・解析通信については第2〜4項をご参照ください。',
            'QRコード生成のロゴURL入力時の例外：オプションの「ロゴURL」欄に外部画像URLを手動入力した場合、プレビュー描画のためご利用のブラウザが指定された外部ホストへ直接画像をリクエストします（ZezeLabサーバーは経由しません）。',
            '必須機能用localStorageキー：UIテーマ（devtoolz-theme）、お気に入り（devtoolz-favorites）、端末内利用回数（devtoolz-tool-usage）、Cookie同意状態（devtoolz-cookie-consent）のみを保持し、ブラウザ設定からいつでも削除できます。',
          ],
        },
        {
          id: 'advertising',
          title: '2. 事前同意後に読み込まれる第三者広告（Google AdSense・Kakao AdFit）',
          paragraphs: [
            '全ツール・技術記事を無料で維持するため広告連携を備えていますが、Google AdSense・Kakao AdFitともに初期読み込み時には自動実行されません。Cookieバナーまたは本ページの管理画面で「すべて同意」が選択された場合（devtoolz-cookie-consent = accepted）にのみ動的に読み込まれます。',
          ],
          bullets: [
            'Google AdSense（ca-pub-6665469928782647・同意時のみ）：許可された場合に限り読み込まれ、広告配信・頻度制御のために閲覧URLやIP/端末情報、広告Cookieを使用する場合があります。',
            'Kakao AdFit（同意時のみ）：許可された場合に限りトップページ枠に広告スクリプトを読み込み、Kakaoのプライバシー基準に従い動作します。',
            'ツール入力データとの完全分離：広告が有効な状態でも、広告事業者がツール入力欄のJSON・JWT・パスワード等を参照することはできません。',
          ],
          links: [
            { label: 'Google 広告設定（パーソナライズ広告の無効化）', href: 'https://www.google.com/settings/ads', external: true },
            { label: '第三者広告Cookieオプトアウト (aboutads.info)', href: 'https://www.aboutads.info', external: true },
          ],
        },
        {
          id: 'analytics',
          title: '3. 同意ベースのアクセス解析 vs. 必須ホスティングCDNログ',
          paragraphs: [
            '必須でないアクセス解析スクリプトは初期状態で無効化されており、利用者の同意後にのみ読み込まれます。閲覧関連データは以下の通り整理されます。',
          ],
          bullets: [
            'Google Analytics 4（G-0VN8XRP6LC・同意時のみ）：許可された場合に限り閲覧URL、参照元、ブラウザ種別、地域などの集計データを計測します。',
            'Microsoft Clarity（w8jq8k3kcn・同意時のみ）：許可された場合に限りレイアウト安定性や操作改善のための集計UI統計を計測します。',
            'Naver Analytics（17482c5ed82af50・同意時のみ）：許可された場合に限り検索流入やページビューの集計を行います。',
            '必須ホスティングCDNログ：「必須のみ許可」を選択された場合でも、静的ファイルの配信およびDDoS・不正アクセス防御のため、ホスティングCDN基盤にて標準HTTP接続情報（IPアドレス、User-Agent、アクセス日時、ステータスコード）が短期間処理されます。',
          ],
          links: [
            { label: 'Google Analytics オプトアウトアドオン', href: 'https://tools.google.com/dlpage/gaoptout', external: true },
          ],
        },
        {
          id: 'cookies-controls',
          title: '4. 事前Cookieブロック、同意の撤回および利用者の権利（GDPR/CCPA）',
          paragraphs: [
            '初回訪問時および未同意の状態では、広告・アクセス解析スクリプトは一切読み込まれません。「必須のみ許可」または閉じる（×）を選択するとブロック状態が維持されます。',
            '許可後であっても、サイト下部の「Cookie設定」ボタンまたは本ページ上部の管理カードからいつでも「必須のみ許可」へ切り替えて同意を撤回できます。撤回時には第1者解析Cookie（_ga、_clck等）を削除し、GA4計測停止および以降のページ遷移でのスクリプト遮断を実行します。',
            'EEA/UKのGDPRおよびカリフォルニア州CCPA等の適用法令に基づき、メールやフォームで直接送信されたお問い合わせ情報の開示・削除を請求できます。',
          ],
        },
        {
          id: 'contact-updates',
          title: '5. ネットワーク実装監査・改定とお問い合わせ',
          paragraphs: [
            'ZezeLabは外部スクリプトや依存構成を変更するたびに、実際の通信挙動と本ポリシーの記述が一致することを検証しています（最新検証日：2026年12月17日）。',
            'プライバシーに関するお問い合わせ、サポートメール削除のご要望、脆弱性のご報告は support@zezelab.xyz またはお問い合わせページよりご連絡ください。',
          ],
        },
      ],
    },

    terms: {
      pageTitle: '利用規約 | DevToolz (ZezeLab)',
      metaDescription:
        'ZezeLab運営のDevToolz利用規約。無料ユーティリティの利用範囲、ローカル演算結果の確認責任、技術レビュー方針、免責事項を定めています。',
      heading: '利用規約',
      subtitle:
        'DevToolzが提供する開発者ツールおよび技術ドキュメントの利用条件・確認責任・免責事項です。',
      lastUpdatedLabel: '最終改定・確認日',
      lastUpdatedDate: '2026-12-13',
      operatorLabel: '運営主体',
      operatorValue: 'ZezeLab (https://www.zezelab.xyz) · support@zezelab.xyz',
      intro:
        '本利用規約は、ZezeLabが運営するDevToolz（https://www.zezelab.xyz）のウェブサイトおよび各ユーティリティのご利用条件を定めるものです。本サイトをご利用いただくことで、本規約に同意されたものとみなします。',
      sections: [
        {
          id: 'scope',
          title: '1. サービス範囲と無料提供',
          paragraphs: [
            'ZezeLabは、ソフトウェアエンジニアおよび学習者の開発・検証業務を支援するため、28種類のブラウザ実行型ユーティリティと技術記事を無料で提供しています。',
            '品質向上や標準仕様の改定に伴い、事前の個別通知なくツールの仕様変更や公開終了を行う場合があります。',
          ],
        },
        {
          id: 'verification',
          title: '2. ローカル実行結果に対する利用者の確認責任',
          paragraphs: [
            'すべてのツールはご利用端末のブラウザ上でローカル実行され、入力・出力履歴をサーバーへ保存しません。ZezeLabはRFC 8259、RFC 9562、RFC 7519、RFC 4648、W3C Web Crypto等の標準規格に基づき実装・検証していますが、生成されたJSON Schema、TypeScript型定義、正規表現、ハッシュ、パスワード、変換結果を本番システムへ適用する前の最終確認は利用者ご自身の責任で行ってください。',
            'なお、JWTデコーダーはトークンのヘッダーおよびペイロード構造を視覚的に解析するものであり、秘密鍵・公開鍵を用いた署名検証や認証認可を行うものではありません。',
          ],
        },
        {
          id: 'standards',
          title: '3. 技術レビューと記載情報の最新性',
          paragraphs: [
            'ツールガイドおよび技術ブログ記事は、編集ポリシーおよび技術検証手法に従って実際のブラウザ挙動と最新仕様に整合するよう定期的にレビューされています（最終確認日：2026年12月13日）。AIトークン計算機等に表示されるAPIコスト目安は概算値であり、実際の課金額は各AIプロバイダーの最新料金表をご確認ください。',
          ],
        },
        {
          id: 'acceptable-use',
          title: '4. 禁止事項',
          paragraphs: [
            '利用者は法令を遵守して本サービスを利用するものとし、サーバー負荷を引き起こす過剰な自動スクレイピング、DoS攻撃、インフラへの不正アクセス、広告・解析計測への不正な干渉を行ってはなりません。',
          ],
        },
        {
          id: 'warranty-liability',
          title: '5. 保証の否認および免責事項',
          paragraphs: [
            '本サイトのすべてのツールおよび技術情報は、商品性、特定目的適合性、無中断・無誤謬性を含め、明示・黙示を問わずいかなる保証もない「現状有姿（AS-IS）」で提供されます。',
            '適用法令が許容する最大限の範囲において、ZezeLabおよび開発者は本サイトの利用または利用不能から生じる損害（本番障害、データ損失、コスト差異等の直接・間接損害を含む）について責任を負いません。',
          ],
        },
        {
          id: 'ads-contact',
          title: '6. 第三者広告・外部リンクおよびお問い合わせ',
          paragraphs: [
            'DevToolzはGoogle AdSenseおよびKakao AdFitによる広告を掲載し、技術解説の中でIETF RFC・MDN・W3Cなどの外部公式ドキュメントへリンクしています。第三者広告の内容や外部リンク先サイトの安全性・正確性についてZezeLabは責任を負いません。',
            '本規約に関するお問い合わせは support@zezelab.xyz またはお問い合わせページまでご連絡ください。',
          ],
        },
      ],
    },

    contact: {
      pageTitle: 'お問い合わせ・不具合報告 | DevToolz (ZezeLab)',
      metaDescription:
        'DevToolzを運営するZezeLabへの不具合報告フォーム生成、仕様フィードバック、新規ツール要望、プライバシーに関するお問い合わせ窓口です。',
      heading: 'お問い合わせ・不具合報告',
      subtitle:
        '再現可能な不具合報告、ドキュメントの修正依頼、新規開発者ツールのリクエスト、プライバシーに関するご質問はZezeLabチームまでお寄せください。',
      topicsTitle: 'お問い合わせ内容の例',
      topics: [
        {
          id: 'bug',
          title: '不具合報告・仕様フィードバック',
          desc: 'JSONパーサーや正規表現テスター、タイムスタンプ変換などで問題が見つかった場合は、再現入力とあわせてお知らせください。',
        },
        {
          id: 'idea',
          title: '新規ツール・記事のリクエスト',
          desc: 'ブラウザ内で安全に実行したい開発・セキュリティ・AIプロンプト関連ツールのアイデアをお待ちしています。',
        },
        {
          id: 'shield',
          title: 'プライバシー・ポリシー・提携のご相談',
          desc: 'ローカル処理の仕組み、解析・広告開示、Cookie設定、その他運営に関するお問い合わせを受け付けています。',
        },
      ],
      composer: {
        title: '構造化バグ・改善レポート作成ツール',
        subtitle:
          '生成されたレポートはブラウザ内に留まり、メール作成ボタンを押すかフォームへ貼り付けるまで外部へ送信されません。',
        topicLabel: '報告カテゴリ',
        targetLabel: '対象ツールまたはページ',
        generalOption: 'サイト全体 / 技術ブログ / 運営ポリシー',
        summaryLabel: '概要タイトル',
        summaryPlaceholder: '例：SafariでCRLF改行を含むとテキスト解析の行数がずれる',
        sampleInputLabel: '最小再現入力・手順（実際の秘密鍵は記載しないでください）',
        sampleInputPlaceholder: '5〜10行程度のテスト入力や1〜2行の再現手順を入力...',
        expectedLabel: '期待する結果 vs 実際の表示',
        expectedPlaceholder: 'RFC仕様上の期待出力と実際のブラウザ出力の違い...',
        includeEnvLabel: 'ブラウザUser-Agentと言語設定を自動追記する',
        previewLabel: '整形済みレポートプレビュー',
        copyButtonLabel: 'レポート本文をコピー',
        copiedButtonLabel: 'コピーしました',
        emailDraftLabel: 'メール下書きを開く',
        checklistTitle: '送信前チェックリスト',
        checklistItems: [
          '本番APIキー、秘密鍵、社外秘コードなどの機密値は必ずマスクしてください。',
          '再現可能な最小サンプルを添えていただくと、技術検証手法のテストベクターに追加できます。',
          '修正が確認された内容は変更履歴（Changelog）へ日付付きで記録されます。',
        ],
      },
      supportTitle: '公式サポート窓口',
      supportDesc:
        '上記で作成したレポート本文をコピーしてGoogleフォームから送信いただくか、メールボタンからZezeLab公式窓口（support@zezelab.xyz）へ直接お送りください。',
      openFormLabel: 'Googleお問い合わせフォームを開く',
      emailLabel: '公式サポートメール',
      operatorLabel: '運営主体',
      operatorName: 'ZezeLab (DevToolz)',
      responseTime: '通常のご返信目安：2営業日以内',
      quickLinksTitle: '関連ガバナンス・検証ページ',
      aboutLink: 'DevToolzについて・運営主体',
      editorialPolicyLink: '編集・査読ポリシー',
      methodologyLink: 'ツール別の技術検証手法',
      privacyLink: 'プライバシーポリシー',
      termsLink: '利用規約',
    },
  },
};
