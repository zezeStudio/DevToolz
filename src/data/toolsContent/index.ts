import { SupportedLang, ToolContentData, ToolTechnicalGuide } from './types';
import { dataTools as rawDataTools } from './dataTools';
import { securityTools as rawSecurityTools } from './securityTools';
import { utilityTools as rawUtilityTools } from './utilityTools';
import { aiTools as rawAiTools } from './aiTools';
import { dataToolGuides } from './guidesData';
import { securityToolGuides } from './guidesSecurity';
import { utilityToolGuides } from './guidesUtility';
import { aiToolGuidesPart1 } from './guidesAiPart1';
import { aiToolGuidesPart2 } from './guidesAiPart2';

export * from './types';

const allToolGuides: Record<string, Record<SupportedLang, ToolTechnicalGuide>> = {
  ...dataToolGuides,
  ...securityToolGuides,
  ...utilityToolGuides,
  ...aiToolGuidesPart1,
  ...aiToolGuidesPart2
};

function attachGuides(items: ToolContentData[]): ToolContentData[] {
  return items.map((tool) => ({
    ...tool,
    technicalGuide: tool.technicalGuide || allToolGuides[tool.id]
  }));
}

export const dataTools = attachGuides(rawDataTools);
export const securityTools = attachGuides(rawSecurityTools);
export const utilityTools = attachGuides(rawUtilityTools);
export const aiTools = attachGuides(rawAiTools);

export const allToolsContent: ToolContentData[] = [
  ...dataTools,
  ...securityTools,
  ...utilityTools,
  ...aiTools
];

export const toolsContentMap: Record<string, ToolContentData> = allToolsContent.reduce((acc, tool) => {
  acc[tool.id] = tool;
  return acc;
}, {} as Record<string, ToolContentData>);

export function getToolContent(id: string): ToolContentData | undefined {
  return toolsContentMap[id];
}
