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
}
