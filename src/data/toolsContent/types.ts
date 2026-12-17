export type SupportedLang = 'en' | 'ko' | 'ja';

export interface UseCaseItem {
  title: string;
  desc: string;
}

export interface StepItem {
  step: number;
  title: string;
  desc: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface RelatedToolItem {
  id: string;
  name: string;
  desc: Record<SupportedLang, string>;
  icon: string;
}

export interface ToolGuideBlock {
  title: string;
  body: string;
  points?: string[];
}

export interface ToolComparisonExample {
  title: string;
  invalidLabel: string;
  invalidCode: string;
  validLabel: string;
  validCode: string;
  explanation: string;
}

export interface ToolTechnicalGuide {
  principles: ToolGuideBlock;
  errorAnalysis: ToolGuideBlock;
  productionCases: ToolGuideBlock;
  comparison: ToolComparisonExample;
  performance: ToolGuideBlock;
  security: ToolGuideBlock;
  devEnvironment: ToolGuideBlock;
  limitations: ToolGuideBlock;
}

export type ToolReviewStatus = 'verified' | 'fixed' | 'limitation';

export interface ToolStandardReference {
  code: string;
  title: string;
  url: string;
}

export interface ToolKnownIssueItem {
  id: string;
  status: ToolReviewStatus;
  foundDate: string;
  resolvedDate?: string;
  title: Record<SupportedLang, string>;
  summary: Record<SupportedLang, string>;
}

export interface ToolRevisionEntry {
  date: string;
  type: 'feature' | 'fix' | 'docs' | 'audit';
  summary: Record<SupportedLang, string>;
}

export interface ToolGovernanceMeta {
  createdAt: string;
  lastModified: string;
  lastReviewed: string;
  testedVersion: string;
  reviewStatus: ToolReviewStatus;
  references: ToolStandardReference[];
  knownIssues: ToolKnownIssueItem[];
  revisionHistory: ToolRevisionEntry[];
}

export interface ToolContentData {
  id: string;
  meta: {
    title: Record<SupportedLang, string>;
    description: Record<SupportedLang, string>;
  };
  overview: Record<SupportedLang, string>;
  whenToUse: Record<SupportedLang, UseCaseItem[]>;
  howToUse: Record<SupportedLang, StepItem[]>;
  example: {
    inputTitle?: Record<SupportedLang, string>;
    input: string;
    outputTitle?: Record<SupportedLang, string>;
    output: string;
  };
  faq: Record<SupportedLang, FaqItem[]>;
  notes: Record<SupportedLang, string[]>;
  relatedTools: RelatedToolItem[];
  technicalGuide?: Record<SupportedLang, ToolTechnicalGuide>;
  governance?: ToolGovernanceMeta;
}

export type GovernedToolContentData = ToolContentData & {
  governance: ToolGovernanceMeta;
};

export interface ToolCapabilityItem {
  title: string;
  desc: string;
}

export interface ToolSectionHeadings {
  capabilitiesTitle: string;
  capabilitiesSub: string;
  howToUseTitle: string;
  exampleTitle: string;
  inputLabel: string;
  outputLabel: string;
  troubleshootingTitle: string;
  troubleshootingSub: string;
  principlesTitle: string;
  principlesSub: string;
  securityTitle: string;
  securitySub: string;
  faqTitle: string;
  resourcesTitle: string;
}

export interface LocalizedToolProfile {
  engineBadge: string;
  capabilities: ToolCapabilityItem[];
  headings: ToolSectionHeadings;
}

export interface ToolProfile {
  id: string;
  relatedArticleIds: string[];
  locale: Record<SupportedLang, LocalizedToolProfile>;
}
